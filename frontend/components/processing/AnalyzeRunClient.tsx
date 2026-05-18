"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { AgentPipeline, type AgentRow } from "@/components/processing/AgentPipeline";
import { LogStream } from "@/components/processing/LogStream";
import {
  prefetchResult,
  useAnalysisStatus,
} from "@/lib/api/queries";

const AGENTS = [
  { id: "parser", name: "Document Parser" },
  { id: "clause", name: "Clause Extraction Agent" },
  { id: "risk", name: "Risk Scoring Agent" },
  { id: "summary", name: "Summary Writer Agent" },
] as const;

function storageName(jobId: string) {
  if (typeof window === "undefined") return null;
  return sessionStorage.getItem(`lexai:job:${jobId}:name`);
}

export function AnalyzeRunClient({ jobId }: { jobId: string }) {
  const router = useRouter();
  const qc = useQueryClient();
  const { data, error, isError } = useAnalysisStatus(jobId);
  const status = data?.status;

  const [tick, setTick] = useState(0);
  const [logs, setLogs] = useState<string[]>([
    "[WAIT] orchestrator · queued job",
  ]);
  const redirected = useRef(false);

  const filename = storageName(jobId) ?? "Document";

  useEffect(() => {
    if (status === "complete" || status === "failed") return;
    const id = setInterval(() => setTick((t) => t + 1), 2000);
    return () => clearInterval(id);
  }, [status]);

  useEffect(() => {
    if (!status || status === "complete" || status === "failed") return;
    const stamp = new Date().toLocaleTimeString();
    setLogs((prev) => {
      const next = [...prev, `[RUN] tick ${tick} · polling status @ ${stamp}`];
      return next.slice(-40);
    });
  }, [tick, status]);

  useEffect(() => {
    if (status === "complete" && !redirected.current) {
      redirected.current = true;
      setLogs((prev) => [...prev, "[DONE] pipeline complete · loading results"]);
      prefetchResult(qc, jobId).finally(() => {
        router.replace(`/results/${jobId}`);
      });
    }
    if (status === "failed") {
      setLogs((prev) => [...prev, "[DONE] job failed · see error banner"]);
    }
  }, [jobId, qc, router, status]);

  const rows: AgentRow[] = useMemo(() => {
    const s = status ?? "processing";
    const doneAll = s === "complete";
    const failed = s === "failed";
    const phase = doneAll ? AGENTS.length : Math.min(AGENTS.length - 1, tick);

    return AGENTS.map((a, idx) => {
      let state: AgentRow["state"] = "waiting";
      let detail = "Waiting in queue…";
      let durationMs: number | undefined;

      if (doneAll) {
        state = "done";
        detail = "Completed successfully";
        durationMs = 800 + idx * 1200;
      } else if (failed) {
        state = idx === 0 ? "done" : "waiting";
        detail = idx === 0 ? "Parser finished" : "Stopped after failure";
      } else if (idx < phase) {
        state = "done";
        detail = "Completed";
        durationMs = 600 + idx * 900;
      } else if (idx === phase) {
        state = "active";
        detail =
          idx === 0
            ? "Reading document structure"
            : idx === 1
              ? "Extracting clauses with LLM"
              : idx === 2
                ? "Scoring clause-level risk"
                : "Drafting executive summary";
      }

      return {
        id: a.id,
        name: a.name,
        state,
        detail,
        durationMs,
      };
    });
  }, [status, tick]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 md:px-8">
      <div className="fixed left-0 right-0 top-0 z-20 h-[3px] overflow-hidden bg-accent-light">
        <div className="h-full w-1/3 animate-progress-indeterminate bg-accent" />
      </div>

      <header className="mb-8 mt-2">
        <p className="text-sm text-content-muted">{filename}</p>
        <h1 className="font-display text-2xl text-content-primary">Analysis in progress…</h1>
      </header>

      {isError ? (
        <div className="mb-6 rounded-lg border border-risk-high-text/30 bg-risk-high-bg px-4 py-3 text-sm text-risk-high-text">
          {error instanceof Error ? error.message : "Unable to load job status."}
        </div>
      ) : null}

      {status === "failed" ? (
        <div className="mb-6 rounded-lg border border-line bg-surface-secondary px-4 py-3 text-sm text-content-secondary">
          This job failed on the server. Try uploading again or check API logs.
        </div>
      ) : null}

      <div className="space-y-6">
        <AgentPipeline rows={rows} />
        <LogStream lines={logs} />
      </div>

      <div className="mt-8 flex justify-end">
        <Button
          variant="ghost"
          onClick={() => {
            router.push("/dashboard");
          }}
        >
          Cancel
        </Button>
      </div>
    </div>
  );
}
