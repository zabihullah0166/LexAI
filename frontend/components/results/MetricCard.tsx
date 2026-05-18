"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

function easeOutCubic(t: number) {
  return 1 - (1 - t) ** 3;
}

export function MetricCard({
  label,
  value,
  suffix,
  trend,
  trendPositive,
  className,
  animate = true,
}: {
  label: string;
  value: number;
  suffix?: string;
  trend?: string;
  trendPositive?: boolean;
  className?: string;
  animate?: boolean;
}) {
  const displayRef = useRef<HTMLSpanElement>(null);
  const raf = useRef<number>();

  useEffect(() => {
    if (!displayRef.current) return;
    if (!animate) {
      displayRef.current.textContent = `${value}${suffix ?? ""}`;
      return;
    }
    const el = displayRef.current;
    const start = performance.now();
    const from = 0;
    const to = value;
    const duration = 900;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = easeOutCubic(t);
      const current = Math.round(from + (to - from) * eased);
      el.textContent = `${current}${suffix ?? ""}`;
      if (t < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [value, suffix, animate]);

  return (
    <div
      className={cn(
        "rounded-card border border-line bg-white p-6",
        className
      )}
    >
      <p className="label-caps mb-3">{label}</p>
      <div className="flex items-end justify-between gap-3">
        <span
          ref={displayRef}
          className="text-2xl font-medium tracking-tight text-content-primary"
        >
          {animate ? `0${suffix ?? ""}` : `${value}${suffix ?? ""}`}
        </span>
        {trend ? (
          <span
            className={cn(
              "text-xs font-medium",
              trendPositive === undefined
                ? "text-content-muted"
                : trendPositive
                  ? "text-risk-low-text"
                  : "text-risk-high-text"
            )}
          >
            {trend}
          </span>
        ) : null}
      </div>
    </div>
  );
}
