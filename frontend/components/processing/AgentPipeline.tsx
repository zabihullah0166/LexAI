"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export type AgentRowState = "waiting" | "active" | "done";

export interface AgentRow {
  id: string;
  name: string;
  state: AgentRowState;
  detail: string;
  durationMs?: number;
}

export function AgentPipeline({
  title = "Agent pipeline — powered by LangGraph",
  rows,
}: {
  title?: string;
  rows: AgentRow[];
}) {
  return (
    <div className="rounded-card border border-line bg-white p-6">
      <h2 className="font-display text-lg text-content-primary">{title}</h2>
      <ul className="mt-6 space-y-4">
        {rows.map((r) => (
          <li key={r.id} className="flex items-start gap-4">
            <div className="relative mt-0.5 flex h-3 w-3 shrink-0 items-center justify-center">
              {r.state === "done" ? (
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-risk-low-bg text-risk-low-text">
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
              ) : (
                <span
                  className={cn(
                    "block h-3 w-3 rounded-full",
                    r.state === "waiting" && "bg-surface-tertiary",
                    r.state === "active" && "animate-pulse bg-accent"
                  )}
                />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-medium text-content-primary">{r.name}</p>
                {r.durationMs != null ? (
                  <span className="text-xs tabular-nums text-content-muted">
                    {(r.durationMs / 1000).toFixed(1)}s
                  </span>
                ) : null}
              </div>
              <p className="text-sm text-content-secondary">{r.detail}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
