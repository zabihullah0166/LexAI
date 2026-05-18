import { create } from "zustand";

export interface AnalyzeOptionsState {
  clauseExtraction: boolean;
  riskScoring: boolean;
  summary: boolean;
  setClauseExtraction: (v: boolean) => void;
  setRiskScoring: (v: boolean) => void;
  setSummary: (v: boolean) => void;
  reset: () => void;
}

const defaults = {
  clauseExtraction: true,
  riskScoring: true,
  summary: true,
};

export const useAnalyzeOptionsStore = create<AnalyzeOptionsState>((set) => ({
  ...defaults,
  setClauseExtraction: (clauseExtraction) => set({ clauseExtraction }),
  setRiskScoring: (riskScoring) => set({ riskScoring }),
  setSummary: (summary) => set({ summary }),
  reset: () => set(defaults),
}));
