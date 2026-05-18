import type { RiskLevel } from "@/lib/api/types";

export function normalizeRiskLevel(raw: string | undefined | null): RiskLevel {
  const v = (raw ?? "").toLowerCase();
  if (v === "high" || v === "critical") return "high";
  if (v === "medium" || v === "med" || v === "moderate") return "medium";
  return "low";
}

export function riskFromScore(score: number): RiskLevel {
  if (score >= 70) return "high";
  if (score >= 40) return "medium";
  return "low";
}

export function riskLabel(level: RiskLevel): string {
  if (level === "high") return "High";
  if (level === "medium") return "Medium";
  return "Low";
}
