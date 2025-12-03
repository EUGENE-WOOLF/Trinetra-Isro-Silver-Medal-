"use client";

import { useTgComparisonStore } from "@/stores/tgComparison/useTgComparisonStore";

export default function TgComparisonAnalysisSection() {
  const tg = useTgComparisonStore((s) => s.tgComparisonStore);

  const left = tg?.image1_url || null;
  const right = tg?.image2_url || null;

  const showEmpty = !left && !right;

  return (
    <div className="flex-[1.4] bg-[#0f1624] rounded-2xl p-6 flex flex-col gap-4 overflow-hidden">
      <h2 className="text-gray-200 text-xl font-semibold mb-2">
        Terrain Geo Analysis
      </h2>

      {/* -------------------------
          EMPTY → SHOW DROPZONES
      -------------------------- */}
      {showEmpty && (
        <div className="flex-1 grid grid-cols-2 gap-4">
          <DropZonePlaceholder label="Upload Left Image" />
          <DropZonePlaceholder label="Upload Right Image" />
        </div>
      )}

      {/* -------------------------
          IMAGES EXIST → SHOW THEM
      -------------------------- */}
      {!showEmpty && (
        <div className="flex-1 grid grid-cols-2 gap-4">
          {/* Left */}
          <div className="rounded-2xl bg-[#111827] overflow-hidden flex items-center justify-center">
            {left ? (
              <img
                src={left}
                className="w-full h-full object-contain"
                alt="Left comparison"
              />
            ) : (
              <div className="text-gray-500">Left image missing</div>
            )}
          </div>

          {/* Right */}
          <div className="rounded-2xl bg-[#111827] overflow-hidden flex items-center justify-center">
            {right ? (
              <img
                src={right}
                className="w-full h-full object-contain"
                alt="Right comparison"
              />
            ) : (
              <div className="text-gray-500">Right image missing</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/* ------------------------------
   Dropzone Placeholder Component
--------------------------------*/
function DropZonePlaceholder({ label }: { label: string }) {
  return (
    <div className="h-full min-h-[250px] bg-[#0F1F33] border border-[#2A3B51] rounded-2xl flex flex-col items-center justify-center cursor-pointer text-gray-200 hover:border-blue-400 transition">
      <div className="text-3xl mb-2">📁</div>
      <div className="text-lg font-medium">{label}</div>
      <div className="text-sm text-gray-400 mt-1">Drop file or browse</div>
    </div>
  );
}
