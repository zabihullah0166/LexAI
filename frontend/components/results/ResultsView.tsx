"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MotionPage } from "@/components/motion-page";
import { MetricCard } from "@/components/results/MetricCard";
import { RiskScoreCard } from "@/components/results/RiskScoreCard";
import { ClauseList } from "@/components/results/ClauseList";
import { TabGroup } from "@/components/results/TabGroup";
import { ExportMenu } from "@/components/results/ExportMenu";
import { TracePanel } from "@/components/results/TracePanel";
import { useAnalysisResult } from "@/lib/api/queries";
import type { AnalysisResult } from "@/lib/api/types";
import { normalizeRiskLevel } from "@/lib/risk";
import { renderSummaryHtml } from "@/lib/summary-format";

type Tab = "clauses" | "summary" | "recommendations" | "traces";

function countsFromClauses(clauses: NonNullable<AnalysisResult["clauses"]>) {
  return clauses.reduce(
    (acc, c) => {
      const l = normalizeRiskLevel(c.risk_level);
      acc[l] += 1;
      return acc;
    },
    { high: 0, medium: 0, low: 0 }
  );
}

export function ResultsView({ jobId }: { jobId: string }) {
  const { data, isLoading, isError, error, refetch } = useAnalysisResult(jobId, true);
  const [tab, setTab] = useState<Tab>("clauses");
  const [summaryOpen, setSummaryOpen] = useState(false);

  const clauses = useMemo(() => data?.clauses ?? [], [data?.clauses]);
  const counts = useMemo(() => countsFromClauses(clauses), [clauses]);
  const overall = data?.risk_score ?? 0;
  const highClauses = counts.high;
  const flagged = counts.high + counts.medium;
  const safe = counts.low;

  const traces = useMemo(() => {
    const events = data?.metadata?.agent_events ?? [];
    return events.map((e, i) => ({
      id: `${i}`,
      agent: e.agent ?? "agent",
      status: e.status ?? "done",
      tokens: "—",
      latency: "—",
      runId: `${jobId.slice(0, 8)}…`,
    }));
  }, [data?.metadata?.agent_events, jobId]);

  if (isLoading || !data) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-10 md:px-8">
        <div className="h-8 w-48 animate-pulse rounded bg-surface-tertiary" />
        <div className="mt-6 grid gap-4 md:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-28 animate-pulse rounded-card border border-line bg-white" />
          ))}
        </div>
        <div className="mt-8 h-64 animate-pulse rounded-card border border-line bg-white" />
      </div>
    );
  }

  if (isError || data.status !== "complete") {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <p className="font-display text-2xl text-content-primary">Unable to load report</p>
        <p className="mt-3 text-sm text-content-secondary">
          {error instanceof Error ? error.message : "This analysis is not ready yet."}
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Button variant="secondary" onClick={() => refetch()}>
            Retry
          </Button>
          <Button asChild>
            <Link href="/analyze">New analysis</Link>
          </Button>
        </div>
      </div>
    );
  }

  const name = data.document_name ?? "Document";
  const latencySec =
    data.metadata?.latency_ms != null ? (data.metadata.latency_ms / 1000).toFixed(1) : "—";
  const clauseCount = clauses.length;
  const metaLine = `Analysis complete · ${clauseCount} clauses · 3 agents · ${latencySec}s`;

  return (
    <MotionPage className="mx-auto max-w-6xl px-4 py-8 md:px-8">
      <nav className="mb-4 flex flex-wrap items-center gap-2 text-sm text-content-muted">
        <Link href="/dashboard" className="hover:text-content-secondary">
          Documents
        </Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-content-secondary">{name}</span>
      </nav>

      <header className="flex flex-col gap-4 border-b border-line pb-6 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <h1 className="font-display text-[28px] leading-tight tracking-tight text-content-primary">
            {name}
          </h1>
          <p className="mt-2 text-sm text-content-secondary">{metaLine}</p>
          {data.error ? (
            <p className="mt-2 text-sm text-risk-high-text">Warning: {data.error}</p>
          ) : null}
        </div>
        <div className="flex flex-wrap gap-3">
          <ExportMenu
            onExportPdf={() => {
              window.alert("PDF export would run server-side in production.");
            }}
            onCopyLink={() => {
              void navigator.clipboard.writeText(window.location.href);
            }}
          />
          <Button
            onClick={() => {
              void navigator.clipboard.writeText(window.location.href);
            }}
          >
            Share report
          </Button>
        </div>
      </header>

      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Overall risk score"
          value={overall}
          trend="+4 vs last doc"
          trendPositive={false}
          className="md:col-span-1"
        />
        <MetricCard label="High risk clauses" value={highClauses} trend="↑ 1" trendPositive={false} />
        <MetricCard label="Total clauses flagged" value={flagged} trend="Stable" />
        <MetricCard label="Safe clauses" value={safe} trend="↑ 2" trendPositive />
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1.85fr)_minmax(0,1fr)]">
        <div>
          <TabGroup
            tabs={[
              { id: "clauses", label: "Clause Analysis" },
              { id: "summary", label: "Executive Summary" },
              { id: "recommendations", label: "Recommendations" },
              { id: "traces", label: "Agent Traces" },
            ]}
            value={tab}
            onChange={setTab}
          >
            {tab === "clauses" ? <ClauseList clauses={clauses} /> : null}
            {tab === "summary" ? (
              <div>
                <div className="mb-4 flex items-center gap-2 text-sm text-content-secondary">
                  <span className="h-2 w-2 rounded-full bg-risk-low-text" />
                  Summary Agent
                </div>
                <div className="text-[15px] leading-relaxed text-content-secondary">
                  {data.summary ? (
                    renderSummaryHtml(data.summary)
                  ) : (
                    <span>No summary returned for this document.</span>
                  )}
                </div>
              </div>
            ) : null}
            {tab === "recommendations" ? (
              <ol className="space-y-3">
                {(data.recommendations ?? []).map((rec, idx) => (
                  <li
                    key={`${idx}-${rec.slice(0, 12)}`}
                    className="rounded-card border border-line bg-white p-4"
                  >
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="label-caps text-accent">Priority {idx + 1}</span>
                    </div>
                    <p className="text-sm leading-relaxed text-content-primary">{rec}</p>
                  </li>
                ))}
              </ol>
            ) : null}
            {tab === "traces" ? (
              <div className="overflow-hidden rounded-card border border-line bg-white">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[640px] text-left text-sm">
                    <thead className="border-b border-line bg-surface-secondary/60">
                      <tr>
                        <th className="px-4 py-3 font-medium text-content-secondary">Agent</th>
                        <th className="px-4 py-3 font-medium text-content-secondary">Status</th>
                        <th className="px-4 py-3 font-medium text-content-secondary">Tokens</th>
                        <th className="px-4 py-3 font-medium text-content-secondary">Latency</th>
                        <th className="px-4 py-3 font-medium text-content-secondary">LangSmith Run ID</th>
                      </tr>
                    </thead>
                    <tbody>
                      {traces.length === 0 ? (
                        <tr>
                          <td colSpan={5} className="px-4 py-6 text-center text-content-muted">
                            No trace rows recorded for this job.
                          </td>
                        </tr>
                      ) : (
                        traces.map((t) => (
                          <tr key={t.id} className="border-b border-line last:border-0">
                            <td className="px-4 py-3 font-medium text-content-primary">{t.agent}</td>
                            <td className="px-4 py-3 capitalize text-content-secondary">{t.status}</td>
                            <td className="px-4 py-3 text-content-secondary">{t.tokens}</td>
                            <td className="px-4 py-3 text-content-secondary">{t.latency}</td>
                            <td className="px-4 py-3 font-mono text-xs text-content-secondary">
                              {t.runId}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
                <div className="border-t border-line px-4 py-3 text-sm">
                  <a
                    href="https://smith.langchain.com"
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium text-accent hover:underline"
                  >
                    View in LangSmith →
                  </a>
                </div>
              </div>
            ) : null}
          </TabGroup>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <RiskScoreCard score={overall} counts={counts} />
          <div className="rounded-card border border-line bg-white p-6">
            <div className="mb-3 flex items-center gap-2 text-sm text-content-secondary">
              <span className="h-2 w-2 rounded-full bg-risk-low-text" />
              Summary Agent
            </div>
            <div
              className={`text-sm leading-relaxed text-content-secondary ${
                summaryOpen ? "" : "line-clamp-4"
              }`}
            >
              {data.summary ? renderSummaryHtml(data.summary) : "No summary available."}
            </div>
            {data.summary && data.summary.length > 220 ? (
              <button
                type="button"
                className="mt-3 text-sm font-medium text-accent hover:underline"
                onClick={() => setSummaryOpen((v) => !v)}
              >
                {summaryOpen ? "Show less" : "Read more"}
              </button>
            ) : null}
          </div>
          <div className="rounded-card border border-line bg-white p-6">
            <p className="label-caps mb-4">Top recommendations</p>
            <ol className="list-decimal space-y-3 pl-4 text-sm text-content-primary">
              {(data.recommendations ?? []).slice(0, 4).map((r, i) => (
                <li key={i} className="pl-1 leading-relaxed">
                  {r}
                </li>
              ))}
            </ol>
          </div>
          <TracePanel jobId={jobId} metadata={data.metadata} />
        </aside>
      </div>
    </MotionPage>
  );
}
