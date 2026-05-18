"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import type { Clause } from "@/lib/api/types";
import { RiskBadge } from "@/components/results/RiskBadge";
import { normalizeRiskLevel } from "@/lib/risk";

export function ClauseCard({
  clause,
  index = 0,
}: {
  clause: Clause;
  index?: number;
}) {
  const [open, setOpen] = useState(false);
  const level = normalizeRiskLevel(clause.risk_level);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.25 }}
      className="overflow-hidden rounded-card border border-line bg-white"
    >
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center gap-3 px-5 py-4 text-left transition-colors hover:bg-surface-secondary"
      >
        <RiskBadge level={level} />
        <div className="min-w-0 flex-1">
          <p className="truncate font-medium text-content-primary">{clause.title}</p>
          <p className="text-xs text-content-muted">
            Section {clause.section} · Page {clause.page}
          </p>
        </div>
        <ChevronDown
          className={cn(
            "h-5 w-5 shrink-0 text-content-muted transition-transform",
            open && "rotate-180"
          )}
        />
      </button>
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="border-t border-line"
          >
            <div className="space-y-4 px-5 py-4">
              <blockquote className="border-l-4 border-accent bg-surface-secondary/80 px-4 py-3 text-sm italic leading-relaxed text-content-secondary">
                {clause.original_text}
              </blockquote>
              <p className="text-sm leading-relaxed text-content-secondary">{clause.explanation}</p>
              <div className="rounded-lg bg-accent-light/80 p-4">
                <p className="label-caps mb-2 text-accent">Recommendation</p>
                <p className="text-sm leading-relaxed text-content-primary">{clause.recommendation}</p>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.article>
  );
}
