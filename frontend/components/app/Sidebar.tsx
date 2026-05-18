"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FileText,
  LayoutDashboard,
  Settings,
  UploadCloud,
  Users,
  ExternalLink,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { DocumentItem } from "@/lib/api/types";
import { RiskBadge } from "@/components/results/RiskBadge";
import { riskFromScore } from "@/lib/risk";
import type { RiskLevel } from "@/lib/api/types";

const nav = [
  { href: "/analyze", label: "Analyze document", icon: UploadCloud },
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard#recent-activity", label: "Documents", icon: FileText },
  { href: "/dashboard", label: "Team", icon: Users, disabled: true },
  { href: "/dashboard", label: "Settings", icon: Settings, disabled: true },
];

function docRisk(doc: DocumentItem): RiskLevel | null {
  if (doc.status !== "complete" || doc.risk_score == null) return null;
  return riskFromScore(doc.risk_score);
}

export function Sidebar({
  recent,
  className,
}: {
  recent: DocumentItem[];
  className?: string;
}) {
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        "flex h-full w-[240px] shrink-0 flex-col border-r border-line bg-white",
        className
      )}
    >
      <div className="p-6">
        <Link href="/" className="font-display text-2xl tracking-tight text-content-primary">
          Lex<span className="text-accent">AI</span>
        </Link>
      </div>
      <nav className="flex flex-1 flex-col gap-1 px-3">
        {nav.map((item) => {
          const active =
            !item.disabled &&
            (item.href.split("#")[0] === pathname ||
              (pathname?.startsWith("/analyze") && item.href === "/analyze"));
          const Icon = item.icon;
          return (
            <Link
              key={item.label}
              href={item.disabled ? "#" : item.href}
              onClick={(e) => item.disabled && e.preventDefault()}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                item.disabled && "cursor-not-allowed opacity-50",
                active
                  ? "bg-accent-light text-accent"
                  : "text-content-secondary hover:bg-surface-secondary hover:text-content-primary"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-6 px-5">
        <p className="label-caps mb-3">Recent documents</p>
        <ul className="space-y-3">
          {recent.length === 0 ? (
            <li className="rounded-lg border border-dashed border-line bg-surface-primary p-4 text-center text-xs text-content-muted">
              No analyses yet.{" "}
              <Link href="/analyze" className="text-accent underline">
                Upload a contract
              </Link>
            </li>
          ) : (
            recent.slice(0, 5).map((d) => (
              <li key={d.job_id}>
                <Link
                  href={
                    d.status === "complete"
                      ? `/results/${d.job_id}`
                      : `/analyze/${d.job_id}`
                  }
                  className="group flex items-start justify-between gap-2 rounded-lg border border-transparent px-1 py-1 transition-colors hover:border-line hover:bg-surface-secondary"
                >
                  <div className="min-w-0">
                    <p className="truncate text-xs font-medium text-content-primary">
                      {d.document_name}
                    </p>
                    <p className="text-[10px] text-content-muted">
                      {d.created_at
                        ? new Date(d.created_at).toLocaleDateString()
                        : "—"}
                    </p>
                  </div>
                  {docRisk(d) ? (
                    <RiskBadge level={docRisk(d)!} />
                  ) : (
                    <span className="rounded-full bg-surface-tertiary px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-content-muted">
                      {d.status === "failed" ? "Fail" : "···"}
                    </span>
                  )}
                </Link>
              </li>
            ))
          )}
        </ul>
      </div>

      <div className="mt-auto space-y-4 border-t border-line p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent-light font-display text-sm text-accent">
            AK
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-content-primary">
              Alex Kim
            </p>
            <span className="mt-0.5 inline-flex rounded-full bg-surface-tertiary px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-content-secondary">
              Pro
            </span>
          </div>
        </div>
        <a
          href="https://smith.langchain.com"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 text-xs font-medium text-accent transition-opacity hover:opacity-80"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          LangSmith traces
        </a>
      </div>
    </aside>
  );
}
