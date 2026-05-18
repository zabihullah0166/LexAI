export type JobStatus = "queued" | "processing" | "complete" | "failed";

export interface AnalyzeResponse {
  job_id: string;
  status: JobStatus | string;
}

export interface AnalysisStatusResponse {
  job_id: string;
  status: JobStatus | string;
}

export type RiskLevel = "high" | "medium" | "low";

export interface Clause {
  id: string;
  title: string;
  section: string;
  page: number;
  original_text: string;
  risk_level: string;
  risk_score: number;
  explanation: string;
  recommendation: string;
}

export interface AnalysisResult {
  job_id: string;
  status: JobStatus | string;
  document_name: string | null;
  risk_score: number | null;
  clauses: Clause[] | null;
  summary: string | null;
  recommendations: string[] | null;
  metadata: AnalysisMetadata | null;
  error: string | null;
}

export interface AgentEvent {
  agent?: string;
  status?: string;
  meta?: string;
}

export interface AnalysisMetadata {
  latency_ms?: number;
  total_clauses?: number;
  agent_events?: AgentEvent[];
  [key: string]: unknown;
}

export interface DocumentItem {
  job_id: string;
  document_name: string;
  status: string;
  risk_score: number | null;
  created_at: string | null;
}

export interface DocumentsResponse {
  items: DocumentItem[];
  total: number;
  skip: number;
  limit: number;
}

export interface AnalysisOptionsPayload {
  clause_extraction: boolean;
  risk_scoring: boolean;
  summary: boolean;
}
