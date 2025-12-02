"use client";

import { useRef, useState, useEffect } from "react";
import { useImageStore } from "@/stores/imageStore";
import GroundedImage from "@/components/GroundedImage";
import { useDetectionStore } from "@/stores/useDetectionStore";
import { useAnalysisStore } from "@/stores/apiCallAnalysisStore";
import { usePathname } from "next/navigation";

export default function AnalysisSection() {
  const pathname = usePathname();

  const { imageUrl, widthKm, heightKm, filename } = useImageStore();
  const { result } = useAnalysisStore();

  const {
    categories,
    currentCategory,
    setCategory,
    data,
    mergeDetections,
    clearDetections,
  } = useDetectionStore();

  const containerRef = useRef<HTMLDivElement | null>(null);
  const [containerSize, setContainerSize] = useState({ w: 0, h: 0 });

  // ⭐ Flush detections on route change
  useEffect(() => {
    clearDetections();
  }, [pathname, clearDetections]);

  // Merge detections after analysis
  useEffect(() => {
    if (!result?.groundingData) return;
    mergeDetections(result.groundingData);
  }, [result, mergeDetections]);

  // Measure container
  useEffect(() => {
    if (!containerRef.current) return;
    const update = () => {
      const rect = containerRef.current!.getBoundingClientRect();
      setContainerSize({ w: rect.width, h: rect.height });
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return (
    <div className="flex-[1.4] bg-[#0f1624] rounded-2xl p-6 flex flex-col gap-4 overflow-hidden">
      {/* CATEGORY CHIPS */}
      {categories.length > 0 && (
        <div
          className="
            flex gap-3 mb-2 overflow-x-auto flex-nowrap
            scrollbar-thin scrollbar-thumb-gray-700
            whitespace-nowrap pr-2
          "
        >
          <button
            onClick={() => setCategory(null)}
            className={`px-4 py-2 rounded-xl text-sm shrink-0 transition 
              ${
                currentCategory === null
                  ? "bg-blue-600 text-white"
                  : "bg-[#1a2333] text-gray-300"
              }
            `}
          >
            None
          </button>

          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`
                px-4 py-2 rounded-xl text-sm shrink-0 transition
                ${
                  currentCategory === cat
                    ? "bg-blue-600 text-white"
                    : "bg-[#1a2333] text-gray-300"
                }
              `}
            >
              {cat} ({data[cat].length})
            </button>
          ))}
        </div>
      )}

      {/* IMAGE PANEL */}
      <div
        ref={containerRef}
        className="flex-1 rounded-2xl bg-[#111827] overflow-hidden flex items-center justify-center"
      >
        {!imageUrl && <div className="text-gray-500">No image uploaded</div>}

        {imageUrl && containerSize.w > 0 && (
          <GroundedImage
            imageUrl={imageUrl}
            containerWidth={containerSize.w}
            containerHeight={containerSize.h}
          />
        )}
      </div>

      {/* METADATA */}
      <div className="bg-[#111827] rounded-2xl p-4">
        <div className="flex gap-3 flex-wrap">
          {widthKm && heightKm && (
            <span className="bg-[#1a2333] px-4 py-2 rounded-xl text-gray-300 text-xs">
              {widthKm} Km × {heightKm} Km
            </span>
          )}

          {filename && (
            <span className="bg-[#1a2333] px-4 py-2 rounded-xl text-gray-300 text-xs">
              {filename}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
