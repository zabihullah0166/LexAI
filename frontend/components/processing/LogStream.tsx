"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

function colorize(line: string) {
  if (line.includes("DONE")) return "text-emerald-400";
  if (line.includes("RUN")) return "text-indigo-300";
  if (line.includes("WAIT")) return "text-content-muted";
  return "text-content-muted";
}

export function LogStream({ lines }: { lines: string[] }) {
  const ref = useRef<HTMLPreElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    ref.current.scrollTop = ref.current.scrollHeight;
  }, [lines]);

  return (
    <div
      className={cn(
        "rounded-card border border-line bg-accent-dark p-4 font-mono text-[12px] leading-relaxed text-content-muted"
      )}
    >
      <pre
        ref={ref}
        className="max-h-64 overflow-y-auto whitespace-pre-wrap break-words"
      >
        {lines.map((line, i) => (
          <span key={`${i}-${line.slice(0, 24)}`} className={colorize(line)}>
            {line}
            {"\n"}
          </span>
        ))}
        <span className="inline-block w-2 animate-blink bg-content-muted align-middle" />
      </pre>
    </div>
  );
}
