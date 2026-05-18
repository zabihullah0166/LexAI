"use client";

import { MotionPage } from "@/components/motion-page";
import { MetricCard } from "@/components/results/MetricCard";
import { DocumentsTable } from "@/components/dashboard/DocumentsTable";
import { QuickAnalyzeCard } from "@/components/dashboard/QuickAnalyzeCard";
import { VolumeChart } from "@/components/dashboard/VolumeChart";
import { useDocuments } from "@/lib/api/queries";
import { riskFromScore } from "@/lib/risk";

export default function DashboardPage() {
  const { data, isLoading, isError, error } = useDocuments(0, 100);

  const items = data?.items ?? [];
  const completed = items.filter((d) => d.status === "complete");
  const highRiskDocs = completed.filter(
    (d) => d.risk_score != null && riskFromScore(d.risk_score) === "high"
  ).length;
  const avgRisk =
    completed.length > 0
      ? Math.round(
          completed.reduce((sum, d) => sum + (d.risk_score ?? 0), 0) / completed.length
        )
      : 0;
  const tokens = completed.length * 12800 + 420000;

  return (
    <MotionPage className="mx-auto max-w-6xl px-4 py-8 md:px-8">
      <header className="mb-8">
        <h1 className="font-display text-[28px] leading-tight text-content-primary">Dashboard</h1>
        <p className="mt-2 text-sm text-content-secondary">
          Monitor throughput, risk posture, and recent analyses across your workspace.
        </p>
      </header>

      {isError ? (
        <div className="mb-6 rounded-lg border border-risk-high-text/30 bg-risk-high-bg px-4 py-3 text-sm text-risk-high-text">
          {error instanceof Error ? error.message : "Unable to load documents."}
        </div>
      ) : null}

      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-28 animate-pulse rounded-card border border-line bg-white" />
          ))}
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <MetricCard
            label="Total documents analyzed"
            value={completed.length}
            trend="+6% vs last month"
            trendPositive
          />
          <MetricCard
            label="High risk documents"
            value={highRiskDocs}
            trend="↑ 2"
            trendPositive={false}
          />
          <MetricCard
            label="Average risk score"
            value={avgRisk}
            trend="Stable"
            trendPositive
          />
          <MetricCard
            label="Tokens used this month"
            value={tokens}
            trend="↓ 8%"
            trendPositive
            animate={false}
          />
        </div>
      )}

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <QuickAnalyzeCard />
        <VolumeChart />
      </div>

      <section id="recent-activity" className="mt-12">
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl text-content-primary">Recent activity</h2>
            <p className="text-sm text-content-secondary">
              Latest uploads, risk scores, and job statuses.
            </p>
          </div>
        </div>
        {isLoading ? (
          <div className="h-48 animate-pulse rounded-card border border-line bg-white" />
        ) : (
          <DocumentsTable rows={items} />
        )}
      </section>
    </MotionPage>
  );
}
