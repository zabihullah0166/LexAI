"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { MotionPage } from "@/components/motion-page";
import { DropZone } from "@/components/analyze/DropZone";
import { AnalysisOptions } from "@/components/analyze/AnalysisOptions";
import { Button } from "@/components/ui/button";
import { useStartAnalysis } from "@/lib/api/queries";
import { useAnalyzeOptionsStore } from "@/stores/analyze-options-store";
import { usePendingUploadStore } from "@/stores/pending-upload-store";

export default function AnalyzePage() {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const mutation = useStartAnalysis();
  const clauseExtraction = useAnalyzeOptionsStore((s) => s.clauseExtraction);
  const riskScoring = useAnalyzeOptionsStore((s) => s.riskScoring);
  const summary = useAnalyzeOptionsStore((s) => s.summary);

  useEffect(() => {
    const pending = usePendingUploadStore.getState().consumePendingFile();
    if (pending) setFile(pending);
  }, []);

  return (
    <MotionPage className="mx-auto max-w-5xl px-4 py-10 md:px-8">
      <header className="mb-10">
        <p className="label-caps mb-2 text-accent">Analyze</p>
        <h1 className="font-display text-3xl text-content-primary">Upload & configure</h1>
        <p className="mt-2 max-w-2xl text-sm text-content-secondary">
          LexAI runs a LangGraph pipeline with dedicated agents for parsing, extraction, scoring, and
          summarization.
        </p>
      </header>

      <section className="space-y-3">
        <p className="label-caps">Step 1 — Upload</p>
        <DropZone file={file} onFile={setFile} />
      </section>

      <section className="mt-12 space-y-4">
        <p className="label-caps">Step 2 — Configure analysis</p>
        <AnalysisOptions />
      </section>

      <section className="mt-12">
        <p className="label-caps mb-4">Step 3 — Run</p>
        {mutation.isError ? (
          <div className="mb-4 rounded-lg border border-risk-high-text/30 bg-risk-high-bg px-4 py-3 text-sm text-risk-high-text">
            {mutation.error instanceof Error
              ? mutation.error.message
              : "Upload failed. Check the API server and file type."}
          </div>
        ) : null}
        <Button
          size="lg"
          className="w-full md:w-auto"
          disabled={!file || mutation.isPending}
          onClick={() => {
            if (!file) return;
            mutation.mutate(
              {
                file,
                options: {
                  clause_extraction: clauseExtraction,
                  risk_scoring: riskScoring,
                  summary,
                },
              },
              {
                onSuccess: (data) => {
                  sessionStorage.setItem(`lexai:job:${data.job_id}:name`, file.name);
                  router.push(`/analyze/${data.job_id}`);
                },
              }
            );
          }}
        >
          {mutation.isPending ? "Starting…" : "Run Multi-Agent Analysis →"}
        </Button>
        <p className="mt-3 text-sm text-content-muted">Estimated time: ~15–30 seconds</p>
      </section>
    </MotionPage>
  );
}
