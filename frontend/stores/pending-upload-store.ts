import { create } from "zustand";

interface PendingUploadState {
  file: File | null;
  setPendingFile: (file: File | null) => void;
  consumePendingFile: () => File | null;
}

export const usePendingUploadStore = create<PendingUploadState>((set, get) => ({
  file: null,
  setPendingFile: (file) => set({ file }),
  consumePendingFile: () => {
    const f = get().file;
    set({ file: null });
    return f;
  },
}));
