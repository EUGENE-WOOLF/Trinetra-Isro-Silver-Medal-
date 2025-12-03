"use client";

import { DropZoneReact } from "./dropZone";
import { useTgComparisonStore } from "@/stores/tgComparison/useTgComparisonStore";

export default function TgComparisonAnalysisSection() {
  const tg = useTgComparisonStore((s) => s.tgComparisonStore);
  const setTg = useTgComparisonStore((s) => s.setTgComparisonStore);

  function getBaseObject() {
    return {
      id: crypto.randomUUID(),
      image1_url: null,
      image2_url: null,
      image1_gsd: null,
      image2_gsd: null,
      created_at: new Date().toISOString(),
    };
  }

  function updateLeft(file: File) {
    const url = URL.createObjectURL(file);
    const current = tg ?? getBaseObject();

    setTg({
      ...current,
      image1_url: url,
    });
  }

  function updateRight(file: File) {
    const url = URL.createObjectURL(file);
    const current = tg ?? getBaseObject();

    setTg({
      ...current,
      image2_url: url,
    });
  }

  return (
    <div className="flex-[1.4] bg-[#0f1624] rounded-2xl p-6 flex flex-col gap-6">
      <h2 className="text-gray-200 text-xl font-semibold">
        Terrain Geo Analysis
      </h2>

      <div className="flex-1 grid grid-cols-2 gap-4 items-start">
        {/* LEFT */}
        <div className="w-full">
          <div className="aspect-square rounded-2xl overflow-hidden bg-[#0b1724] flex items-center justify-center">
            {tg?.image1_url ? (
              <img
                src={tg.image1_url}
                alt="Left comparison"
                className="max-w-full max-h-full object-contain object-center"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center p-4">
                <DropZoneReact label="Upload Left Image" onFile={updateLeft} />
              </div>
            )}
          </div>
        </div>

        {/* RIGHT */}
        <div className="w-full">
          <div className="aspect-square rounded-2xl overflow-hidden bg-[#0b1724] flex items-center justify-center">
            {tg?.image2_url ? (
              <img
                src={tg.image2_url}
                alt="Right comparison"
                className="max-w-full max-h-full object-contain object-center"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center p-4">
                <DropZoneReact label="Upload Right Image" onFile={updateRight} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
