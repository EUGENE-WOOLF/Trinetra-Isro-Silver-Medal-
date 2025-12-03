"use client";

import { useTgComparisonStore } from "@/stores/tgComparison/useTgComparisonStore";

export default function TgComparisonAnalysisSection() {
  const tg = useTgComparisonStore((s) => s.tgComparisonStore);

  const left = tg?.image1_url || null;
  const right = tg?.image2_url || null;

  const showEmpty = !left && !right;

  return (
    <div className="flex-[1.4] bg-[#0f1624] rounded-2xl p-6 flex flex-col gap-6 overflow-hidden">
      {/* Header row like design */}
      <div className="flex items-center justify-between">
        <h2 className="text-gray-200 text-xl font-semibold">
          Terrain Geo Analysis
        </h2>

        <div className="flex items-center gap-3">
          <button className="px-4 py-2 text-sm rounded-xl bg-[#020617] text-gray-200 border border-[#1f2937]">
            Go to Map
          </button>
          <button className="px-4 py-2 text-sm rounded-xl bg-white text-black font-medium">
            Upload New
          </button>
        </div>
      </div>

      {/* IMAGE PANEL CARD */}
      <div className="flex-1 rounded-2xl bg-[#020617] p-4 flex flex-col">
        {showEmpty && (
          <div className="flex-1 grid grid-cols-2 gap-4">
            <DropZonePlaceholder label="Upload Left Image" />
            <DropZonePlaceholder label="Upload Right Image" />
          </div>
        )}

        {!showEmpty && (
          <div className="flex-1 grid grid-cols-2 gap-4">
            {/* LEFT IMAGE */}
            <div className="rounded-2xl bg-[#111827] overflow-hidden flex items-center justify-center">
              {left ? (
                <div className="relative w-full h-full max-h-[360px]">
                  <img
                    src={left}
                    className="w-full h-full object-cover rounded-2xl"
                    alt="Left comparison"
                  />
                </div>
              ) : (
                <div className="text-gray-500 text-sm">Left image missing</div>
              )}
            </div>

            {/* RIGHT IMAGE */}
            <div className="rounded-2xl bg-[#111827] overflow-hidden flex items-center justify-center">
              {right ? (
                <div className="relative w-full h-full max-h-[360px]">
                  <img
                    src={right}
                    className="w-full h-full object-cover rounded-2xl"
                    alt="Right comparison"
                  />
                </div>
              ) : (
                <div className="text-gray-500 text-sm">Right image missing</div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ------------------------------
   Dropzone Placeholder Component
--------------------------------*/
function DropZonePlaceholder({ label }: { label: string }) {
  return (
    <div className="h-[260px] bg-[#0F1F33] border border-[#2A3B51] rounded-2xl flex flex-col items-center justify-center cursor-pointer text-gray-200 hover:border-blue-400 transition">
      <div className="text-3xl mb-2">📁</div>
      <div className="text-lg font-medium">{label}</div>
      <div className="text-sm text-gray-400 mt-1">Drop file or browse</div>
    </div>
  );
}
