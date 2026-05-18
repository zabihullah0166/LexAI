import { cn } from "@/lib/utils";
import type { RiskLevel } from "@/lib/api/types";

const styles: Record<RiskLevel, string> = {
  high: "bg-risk-high-bg text-risk-high-text",
  medium: "bg-risk-medium-bg text-risk-medium-text",
  low: "bg-risk-low-bg text-risk-low-text",
};

const labels: Record<RiskLevel, string> = {
  high: "High",
  medium: "Med",
  low: "Low",
};

export function RiskBadge({
  level,
  className,
}: {
  level: RiskLevel;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-[0.06em]",
        styles[level],
        className
      )}
    >
      {labels[level]}
    </span>
  );
}
