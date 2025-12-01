export type Detection = {
  id: string;
  category: string;
  center: { x: number; y: number };
  size: { width: number; height: number };
  angle: number;
  score: number;
};

// The whole API result
export type AnalysisResult = {
  answer: string | null;

  graph: {
    title: string;
    subtitle?: string;
    segments: {
      label: string;
      value: number;
      color?: string;
    }[];
  } | null;

  // dynamic keys: planes, cars, boats, buildings, anything
  groundingData: Array<Record<string, Detection[]>> | null;
};
