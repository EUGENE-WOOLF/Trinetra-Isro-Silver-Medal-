import { create } from "zustand";
import { AnalysisResult } from "@/types/grounding/ApiDataanalysis";

type AnalysisStore = {
  result: AnalysisResult | null;
  loading: boolean;
  error: string | null;

  setResult: (res: AnalysisResult | null) => void;
  setLoading: (val: boolean) => void;
  setError: (msg: string | null) => void;
  reset: () => void;
};

export const useAnalysisStore = create<AnalysisStore>((set) => ({
  result: null,
  loading: false,
  error: null,

  setResult: (res) => set({ result: res }),
  setLoading: (val) => set({ loading: val }),
  setError: (msg) => set({ error: msg }),

  reset: () =>
    set({
      result: null,
      loading: false,
      error: null,
    }),
}));

// ------------- Types (moved to types/grounding/ApiDataanalysis.ts) this is of dev anlysis only-------------

// export type Detection = {
//   id: string;
//   category: string;
//   center: { x: number; y: number };
//   size: { width: number; height: number };
//   angle: number;
//   score: number;
// };

// // The whole API result
// export type AnalysisResult = {
//   answer: string | null;

//   graph: {
//     title: string;
//     subtitle?: string;
//     segments: {
//       label: string;
//       value: number;
//       color?: string;
//     }[];
//   } | null;

//   // dynamic keys: planes, cars, boats, buildings, anything
//   groundingData: Array<Record<string, Detection[]>> | null;
// };
