"use client";

import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, FileText, FileType2, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const MAX_BYTES = 50 * 1024 * 1024;

function formatBytes(n: number) {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / (1024 * 1024)).toFixed(1)} MB`;
}

function iconForName(name: string) {
  const lower = name.toLowerCase();
  if (lower.endsWith(".pdf")) return FileType2;
  return FileText;
}

export function DropZone({
  file,
  onFile,
  compact,
}: {
  file: File | null;
  onFile: (f: File | null) => void;
  compact?: boolean;
}) {
  const onDrop = useCallback(
    (accepted: File[]) => {
      const f = accepted[0];
      if (!f) return;
      if (f.size > MAX_BYTES) {
        onFile(null);
        return;
      }
      onFile(f);
    },
    [onFile]
  );

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    onDrop,
    multiple: false,
    accept: {
      "application/pdf": [".pdf"],
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
        [".docx"],
      "text/plain": [".txt"],
    },
    noClick: true,
  });

  if (file) {
    const Icon = iconForName(file.name);
    return (
      <div
        className={cn(
          "rounded-card border border-line bg-white p-6",
          compact && "p-4"
        )}
      >
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-surface-secondary">
            <Icon className="h-6 w-6 text-content-secondary" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate font-medium text-content-primary">{file.name}</p>
            <p className="text-sm text-content-muted">{formatBytes(file.size)}</p>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="shrink-0"
            onClick={() => onFile(null)}
            aria-label="Remove file"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div
      {...getRootProps()}
      className={cn(
        "cursor-pointer rounded-card border border-dashed border-line bg-surface-secondary/60 px-6 py-12 text-center transition-colors",
        isDragActive && "border-accent bg-accent-light/40",
        compact && "py-8"
      )}
    >
      <input {...getInputProps()} />
      <div className="mx-auto flex max-w-lg flex-col items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-full border border-line bg-white">
          <Upload className="h-6 w-6 text-accent" />
        </div>
        <div>
          <p className="font-medium text-content-primary">
            Drop your contract here or{" "}
            <button
              type="button"
              className="text-accent underline decoration-accent/30 underline-offset-4"
              onClick={(e) => {
                e.stopPropagation();
                open();
              }}
            >
              click to browse
            </button>
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {["PDF", "DOCX", "TXT", "Max 50MB"].map((pill) => (
              <span
                key={pill}
                className="rounded-full border border-line bg-white px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-content-muted"
              >
                {pill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
