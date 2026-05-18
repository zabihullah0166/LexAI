"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { riskFromScore } from "@/lib/risk";
import type { RiskLevel } from "@/lib/api/types";

function easeOutCubic(t: number) {
  return 1 - (1 - t) ** 3;
}

function headline(level: RiskLevel) {
  if (level === "high") return "High risk · Review before signing";
  if (level === "medium") return "Moderate risk · Negotiate key terms";
  return "Lower risk · Standard diligence";
}

export function RiskScoreCard({
  score,
  counts,
  className,
}: {
  score: number;
  counts: { high: number; medium: number; low: number };
  className?: string;
}) {
  const level = riskFromScore(score);
  const color =
    level === "high"
      ? "text-risk-high-text"
      : level === "medium"
        ? "text-risk-medium-text"
        : "text-risk-low-text";

  const displayRef = useRef<HTMLSpanElement>(null);
  const raf = useRef<number>();

  useEffect(() => {
    const el = displayRef.current;
    if (!el) return;
    const start = performance.now();
    const duration = 1000;
    const from = 0;
    const to = score;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = easeOutCubic(t);
      el.textContent = String(Math.round(from + (to - from) * eased));
      if (t < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [score]);

  const pct = Math.min(100, Math.max(0, score));

  return (
    <div className={cn("rounded-card border border-line bg-white p-6", className)}>
      <p className="label-caps mb-2">Overall risk</p>
      <div className="flex items-end gap-2">
        <span
          ref={displayRef}
          className={cn("font-display text-[52px] leading-none tracking-tight", color)}
        >
          0
        </span>
        <span className="pb-2 text-sm text-content-muted">/ 100</span>
      </div>
      <p className="mt-3 text-sm text-content-secondary">{headline(level)}</p>

      <div className="relative mt-6 h-3 w-full overflow-hidden rounded-full border border-line">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 via-amber-300 to-red-500 opacity-90" />
        <div
          className="absolute top-1/2 h-4 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-float ring-2 ring-content-primary/10"
          style={{ left: `${pct}%` }}
        />
      </div>

      <dl className="mt-6 grid grid-cols-3 gap-3 text-center">
        <div className="rounded-lg border border-line bg-surface-secondary p-3">
          <dt className="text-[11px] font-medium uppercase tracking-wide text-content-muted">
            High
          </dt>
          <dd className="mt-1 text-lg font-medium text-risk-high-text">{counts.high}</dd>
        </div>
        <div className="rounded-lg border border-line bg-surface-secondary p-3">
          <dt className="text-[11px] font-medium uppercase tracking-wide text-content-muted">
            Med
          </dt>
          <dd className="mt-1 text-lg font-medium text-risk-medium-text">{counts.medium}</dd>
        </div>
        <div className="rounded-lg border border-line bg-surface-secondary p-3">
          <dt className="text-[11px] font-medium uppercase tracking-wide text-content-muted">
            Low
          </dt>
          <dd className="mt-1 text-lg font-medium text-risk-low-text">{counts.low}</dd>
        </div>
      </dl>
    </div>
  );
}
