import type {
  AnalysisOptionsPayload,
  AnalysisResult,
  AnalysisStatusResponse,
  AnalyzeResponse,
  DocumentsResponse,
} from "./types";

const DEFAULT_BASE = "http://localhost:8000/api/v1";

export function getApiBase(): string {
  return process.env.NEXT_PUBLIC_API_URL ?? DEFAULT_BASE;
}

async function parseJson<T>(res: Response): Promise<T> {
  if (!res.ok) {
    let detail = res.statusText;
    try {
      const body = await res.json();
      if (body?.detail) detail = String(body.detail);
    } catch {
      /* ignore */
    }
    throw new Error(detail || `Request failed (${res.status})`);
  }
  return res.json() as Promise<T>;
}

export async function postAnalyze(
  file: File,
  options: AnalysisOptionsPayload
): Promise<AnalyzeResponse> {
  const fd = new FormData();
  fd.append("file", file);
  fd.append("options", JSON.stringify(options));
  const res = await fetch(`${getApiBase()}/analyze`, {
    method: "POST",
    body: fd,
  });
  return parseJson<AnalyzeResponse>(res);
}

export async function getAnalysisStatus(
  jobId: string
): Promise<AnalysisStatusResponse> {
  const res = await fetch(`${getApiBase()}/analyze/${jobId}/status`, {
    cache: "no-store",
  });
  return parseJson<AnalysisStatusResponse>(res);
}

export async function getResult(jobId: string): Promise<AnalysisResult> {
  const res = await fetch(`${getApiBase()}/results/${jobId}`, {
    cache: "no-store",
  });
  return parseJson<AnalysisResult>(res);
}

export async function getDocuments(
  skip = 0,
  limit = 50
): Promise<DocumentsResponse> {
  const params = new URLSearchParams({ skip: String(skip), limit: String(limit) });
  const res = await fetch(`${getApiBase()}/documents?${params}`, {
    cache: "no-store",
  });
  return parseJson<DocumentsResponse>(res);
}
