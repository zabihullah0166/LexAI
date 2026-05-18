"use client";

import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function TabGroup<T extends string>({
  tabs,
  value,
  onChange,
  children,
}: {
  tabs: { id: T; label: string }[];
  value: T;
  onChange: (id: T) => void;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div
        role="tablist"
        className="flex flex-wrap gap-2 border-b border-line pb-3"
      >
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={value === t.id}
            onClick={() => onChange(t.id)}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium transition-colors",
              value === t.id
                ? "bg-accent text-white"
                : "text-content-secondary hover:bg-surface-secondary"
            )}
          >
            {t.label}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={value}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.2 }}
          className="mt-6"
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
