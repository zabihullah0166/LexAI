"use client";

import { FileSearch, Gauge, Sparkles } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { useAnalyzeOptionsStore } from "@/stores/analyze-options-store";
import { cn } from "@/lib/utils";

export function AnalysisOptions({ className }: { className?: string }) {
  const clauseExtraction = useAnalyzeOptionsStore((s) => s.clauseExtraction);
  const riskScoring = useAnalyzeOptionsStore((s) => s.riskScoring);
  const summary = useAnalyzeOptionsStore((s) => s.summary);
  const setClauseExtraction = useAnalyzeOptionsStore((s) => s.setClauseExtraction);
  const setRiskScoring = useAnalyzeOptionsStore((s) => s.setRiskScoring);
  const setSummary = useAnalyzeOptionsStore((s) => s.setSummary);

  const items = [
    {
      key: "clause",
      title: "Clause Extraction",
      description:
        "Pull structured clauses for liability, IP, termination, and more.",
      icon: FileSearch,
      on: clauseExtraction,
      set: setClauseExtraction,
    },
    {
      key: "risk",
      title: "Risk Scoring",
      description: "Score each clause 0–100 with rationale and negotiation notes.",
      icon: Gauge,
      on: riskScoring,
      set: setRiskScoring,
    },
    {
      key: "summary",
      title: "Plain-English Summary",
      description: "Executive summary tuned for founders and business teams.",
      icon: Sparkles,
      on: summary,
      set: setSummary,
    },
  ] as const;

  return (
    <div className={cn("grid gap-4 md:grid-cols-3", className)}>
      {items.map((c) => {
        const Icon = c.icon;
        return (
          <div
            key={c.key}
            className="flex flex-col rounded-card border border-line bg-white p-5"
          >
            <div className="mb-4 flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-secondary">
                  <Icon className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <p className="font-medium text-content-primary">{c.title}</p>
                </div>
              </div>
              <Switch checked={c.on} onCheckedChange={c.set} />
            </div>
            <p className="text-sm leading-relaxed text-content-secondary">{c.description}</p>
          </div>
        );
      })}
    </div>
  );
}
