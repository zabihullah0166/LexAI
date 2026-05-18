"use client";

import { useMemo, useState } from "react";
import type { Clause } from "@/lib/api/types";
import { ClauseCard } from "@/components/results/ClauseCard";
import { normalizeRiskLevel } from "@/lib/risk";
import type { RiskLevel } from "@/lib/api/types";
import { cn } from "@/lib/utils";

const filters: { id: "all" | RiskLevel; label: string }[] = [
  { id: "all", label: "All" },
  { id: "high", label: "High" },
  { id: "medium", label: "Medium" },
  { id: "low", label: "Low" },
];

function sortClauses(list: Clause[]) {
  const rank: Record<RiskLevel, number> = { high: 0, medium: 1, low: 2 };
  return [...list].sort(
    (a, b) => rank[normalizeRiskLevel(a.risk_level)] - rank[normalizeRiskLevel(b.risk_level)]
  );
}

export function ClauseList({ clauses }: { clauses: Clause[] }) {
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");

  const sorted = useMemo(() => sortClauses(clauses), [clauses]);

  const visible = useMemo(() => {
    if (filter === "all") return sorted;
    return sorted.filter((c) => normalizeRiskLevel(c.risk_level) === filter);
  }, [sorted, filter]);

  return (
    <div>
      <p className="label-caps mb-4">Flagged clauses</p>
      <div className="mb-6 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            className={cn(
              "rounded-full border px-4 py-1.5 text-xs font-medium transition-colors",
              filter === f.id
                ? "border-accent bg-accent-light text-accent"
                : "border-line bg-white text-content-secondary hover:bg-surface-secondary"
            )}
          >
            {f.label}
          </button>
        ))}
      </div>
      {visible.length === 0 ? (
        <div className="rounded-card border border-dashed border-line bg-surface-secondary/50 p-10 text-center text-sm text-content-muted">
          No clauses match this filter.
        </div>
      ) : (
        <div className="space-y-3">
          {visible.map((c, i) => (
            <ClauseCard key={c.id} clause={c} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
