// src/stores/detectionStore.ts
import { create } from "zustand";

export type Detection = {
  id: string;
  category: string;
  center: { x: number; y: number };
  size: { width: number; height: number };
  angle: number;
  score: number;
};

interface DetectionState {
  currentCategory: string | null;
  categories: string[];
  data: Record<string, Detection[]>;

  setCategory: (cat: string) => void;
  setDetections: (cat: string, detections: Detection[]) => void;
}

export const useDetectionStore = create<DetectionState>((set) => ({
  currentCategory: null,
  categories: [],
  data: {},

  setCategory: (cat) => set({ currentCategory: cat }),

  setDetections: (cat, detections) =>
    set((state) => ({
      data: { ...state.data, [cat]: detections },
      categories: Array.from(new Set([...state.categories, cat])),
      currentCategory: state.currentCategory ?? cat,
    })),
}));
