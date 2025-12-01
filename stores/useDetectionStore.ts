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
  loading: boolean;

  currentCategory: string | null;
  categories: string[];
  data: Record<string, Detection[]>;

  setLoading: (val: boolean) => void;
  setCategory: (cat: string | null) => void; // <-- FIXED
  setDetections: (cat: string, detections: Detection[]) => void;
  setAllDetections: (payload: Record<string, Detection[]>) => void;
}

export const useDetectionStore = create<DetectionState>((set) => ({
  loading: false,
  currentCategory: null,
  categories: [],
  data: {},

  setLoading: (val) => set({ loading: val }),

  setCategory: (cat: string | null) =>
    set({
      currentCategory: cat,
    }),

  setDetections: (cat, detections) =>
    set((state) => ({
      data: { ...state.data, [cat]: detections },
      categories: Array.from(new Set([...state.categories, cat])),
      currentCategory: state.currentCategory ?? cat,
    })),

  setAllDetections: (payload) =>
    set(() => {
      const cats = Object.keys(payload);
      return {
        loading: false,
        data: payload,
        categories: cats,
        currentCategory: cats[0] ?? null,
      };
    }),
}));
