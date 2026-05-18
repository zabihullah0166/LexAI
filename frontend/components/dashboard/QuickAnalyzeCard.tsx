"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { DropZone } from "@/components/analyze/DropZone";
import { Button } from "@/components/ui/button";
import { usePendingUploadStore } from "@/stores/pending-upload-store";

export function QuickAnalyzeCard() {
  const [file, setFile] = useState<File | null>(null);
  const router = useRouter();
  const setPending = usePendingUploadStore((s) => s.setPendingFile);

  return (
    <div className="rounded-card border border-dashed border-line bg-surface-secondary/40 p-6">
      <div className="mb-4 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h3 className="font-display text-xl text-content-primary">Quick analyze</h3>
          <p className="text-sm text-content-secondary">
            Drop a contract to jump straight into the multi-agent pipeline.
          </p>
        </div>
        <Button variant="ghost" asChild>
          <Link href="/analyze">Open full workflow</Link>
        </Button>
      </div>
      <DropZone file={file} onFile={setFile} compact />
      <div className="mt-4 flex justify-end gap-3">
        <Button
          disabled={!file}
          onClick={() => {
            if (!file) return;
            setPending(file);
            router.push("/analyze");
          }}
        >
          Continue
        </Button>
      </div>
      <p className="mt-2 text-xs text-content-muted">
        Tip: use the full analyze page to configure extraction, scoring, and summary toggles.
      </p>
    </div>
  );
}
