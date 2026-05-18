import { ExternalLink } from "lucide-react";
import type { AnalysisMetadata } from "@/lib/api/types";

export function TracePanel({
  jobId,
  metadata,
  model = "groq / mixtral",
}: {
  jobId: string;
  metadata: AnalysisMetadata | null | undefined;
  model?: string;
}) {
  const latency = metadata?.latency_ms;
  const events = metadata?.agent_events ?? [];
  const tokens = (metadata as { tokens?: number } | undefined)?.tokens;

  return (
    <div className="rounded-card border border-line bg-white p-6">
      <p className="label-caps mb-4">LangSmith trace</p>
      <dl className="space-y-3 text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-content-muted">Run ID</dt>
          <dd className="max-w-[160px] truncate font-mono text-xs text-content-primary">
            {jobId}
          </dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-content-muted">Latency</dt>
          <dd className="text-content-primary">
            {latency != null ? `${(latency / 1000).toFixed(1)}s` : "—"}
          </dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-content-muted">Tokens</dt>
          <dd className="text-content-primary">{tokens ?? "—"}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-content-muted">Agent calls</dt>
          <dd className="text-content-primary">{events.length || "—"}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-content-muted">Model</dt>
          <dd className="text-content-primary">{model}</dd>
        </div>
      </dl>
      <a
        href={`https://smith.langchain.com`}
        target="_blank"
        rel="noreferrer"
        className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
      >
        View full trace
        <ExternalLink className="h-3.5 w-3.5" />
      </a>
    </div>
  );
}
