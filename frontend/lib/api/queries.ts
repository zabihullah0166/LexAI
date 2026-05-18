import type { QueryClient } from "@tanstack/react-query";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getAnalysisStatus,
  getDocuments,
  getResult,
  postAnalyze,
} from "./client";
import type { AnalysisOptionsPayload, AnalysisResult } from "./types";

export const qk = {
  status: (id: string) => ["analysis-status", id] as const,
  result: (id: string) => ["analysis-result", id] as const,
  documents: (skip: number, limit: number) =>
    ["documents", skip, limit] as const,
};

export function useAnalysisStatus(jobId: string, enabled = true) {
  return useQuery({
    queryKey: qk.status(jobId),
    queryFn: () => getAnalysisStatus(jobId),
    enabled: enabled && Boolean(jobId),
    refetchInterval: (query) => {
      const s = query.state.data?.status;
      if (s === "complete" || s === "failed") return false;
      return 2000;
    },
  });
}

export function useAnalysisResult(jobId: string, enabled: boolean) {
  return useQuery({
    queryKey: qk.result(jobId),
    queryFn: () => getResult(jobId),
    enabled: enabled && Boolean(jobId),
  });
}

export function useDocuments(skip = 0, limit = 50) {
  return useQuery({
    queryKey: qk.documents(skip, limit),
    queryFn: () => getDocuments(skip, limit),
  });
}

export function useStartAnalysis() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      file,
      options,
    }: {
      file: File;
      options: AnalysisOptionsPayload;
    }) => postAnalyze(file, options),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["documents"] });
    },
  });
}

export function prefetchResult(qc: QueryClient, jobId: string) {
  return qc.prefetchQuery({
    queryKey: qk.result(jobId),
    queryFn: () => getResult(jobId),
  });
}

export function cacheResult(qc: QueryClient, jobId: string, data: AnalysisResult) {
  qc.setQueryData(qk.result(jobId), data);
}
