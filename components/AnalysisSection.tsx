"use client";

import { useImageStore } from "@/stores/imageStore";

export default function AnalysisSection() {
  const { imageUrl, widthKm, heightKm, filename } = useImageStore((s) => s);

  return (
    <div className="flex-[1.4] bg-[#0f1624] rounded-2xl p-6 flex flex-col gap-4 overflow-hidden">
      {/* IMAGE PREVIEW */}
      <div className="h-[55%] rounded-2xl bg-[#111827] overflow-hidden flex items-center justify-center">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={filename || "Uploaded Image"}
            className="object-cover w-full h-full rounded-2xl"
          />
        ) : (
          <div className="text-gray-500 text-sm">No image uploaded</div>
        )}
      </div>

      {/* RESULTS SECTION */}
      <div className="bg-[#111827] rounded-2xl p-4 flex-1">
        {/* You can fill this later */}
      </div>

      {/* METADATA */}
      <div className="bg-[#111827] rounded-2xl p-4">
        <div className="flex gap-2 flex-wrap">
          {widthKm && heightKm ? (
            <button className="bg-[#1a2333] px-4 py-2 rounded-xl text-gray-300 text-xs">
              {widthKm} Km × {heightKm} Km
            </button>
          ) : (
            <button className="bg-[#1a2333] px-4 py-2 rounded-xl text-gray-500 text-xs">
              Size not set
            </button>
          )}

          {filename ? (
            <button className="bg-[#1a2333] px-4 py-2 rounded-xl text-gray-300 text-xs">
              {filename}
            </button>
          ) : (
            <button className="bg-[#1a2333] px-4 py-2 rounded-xl text-gray-500 text-xs">
              No file name
            </button>
          )}

          <button className="bg-[#1a2333] px-4 py-2 rounded-xl text-gray-300 text-xs">
            Optical Image
          </button>

          <button className="bg-[#1a2333] px-4 py-2 rounded-xl text-gray-300 text-xs">
            Test
          </button>
        </div>
      </div>
    </div>
  );
}
