"use client";

import Link from "next/link";
import { Download, Eye, Trash2 } from "lucide-react";
import type { DocumentItem } from "@/lib/api/types";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { riskFromScore } from "@/lib/risk";

function ext(name: string) {
  const i = name.lastIndexOf(".");
  return i >= 0 ? name.slice(i + 1).toUpperCase() : "—";
}

function riskColor(score: number | null) {
  if (score == null) return "text-content-muted";
  const l = riskFromScore(score);
  if (l === "high") return "text-risk-high-text";
  if (l === "medium") return "text-risk-medium-text";
  return "text-risk-low-text";
}

export function DocumentsTable({ rows }: { rows: DocumentItem[] }) {
  if (rows.length === 0) {
    return (
      <div className="rounded-card border border-dashed border-line bg-surface-secondary/40 p-12 text-center">
        <p className="font-display text-lg text-content-primary">No documents yet</p>
        <p className="mt-2 text-sm text-content-secondary">
          Run your first analysis to populate this table.
        </p>
        <Button className="mt-6" asChild>
          <Link href="/analyze">Analyze a document</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-card border border-line bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] border-collapse text-left text-sm">
          <thead className="border-b border-line bg-surface-secondary/60">
            <tr>
              <th className="px-4 py-3 font-medium text-content-secondary">Document name</th>
              <th className="px-4 py-3 font-medium text-content-secondary">Type</th>
              <th className="px-4 py-3 font-medium text-content-secondary">Risk score</th>
              <th className="px-4 py-3 font-medium text-content-secondary">Status</th>
              <th className="px-4 py-3 font-medium text-content-secondary">Date</th>
              <th className="px-4 py-3 text-right font-medium text-content-secondary">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((d) => {
              const score = d.risk_score;
              const pct = score == null ? 0 : Math.min(100, Math.max(0, score));
              return (
                <tr
                  key={d.job_id}
                  className="border-b border-line transition-colors last:border-0 hover:bg-surface-secondary/40"
                >
                  <td className="px-4 py-3 font-medium text-content-primary">{d.document_name}</td>
                  <td className="px-4 py-3 text-content-secondary">{ext(d.document_name)}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <span className={cn("w-10 text-right text-sm font-semibold", riskColor(score))}>
                        {score ?? "—"}
                      </span>
                      <div className="h-1.5 flex-1 max-w-[120px] overflow-hidden rounded-full bg-surface-tertiary">
                        <div
                          className="h-full rounded-full bg-accent"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 capitalize text-content-secondary">{d.status}</td>
                  <td className="px-4 py-3 text-content-muted">
                    {d.created_at ? new Date(d.created_at).toLocaleString() : "—"}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon" asChild aria-label="View">
                        <Link
                          href={
                            d.status === "complete"
                              ? `/results/${d.job_id}`
                              : `/analyze/${d.job_id}`
                          }
                        >
                          <Eye className="h-4 w-4" />
                        </Link>
                      </Button>
                      <Button variant="ghost" size="icon" aria-label="Export" disabled>
                        <Download className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" aria-label="Delete" disabled>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
