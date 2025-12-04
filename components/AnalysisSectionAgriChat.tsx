"use client";

import { useRef, useState, useEffect } from "react";
import { useImageStore } from "@/stores/imageStore";
import GroundedImage from "@/components/GroundedImage";
import { useDetectionStore } from "@/stores/useDetectionStore";
import { useAnalysisStore } from "@/stores/apiCallAnalysisStore";
import { usePathname } from "next/navigation";
import { getImageMetadata } from "@/lib/getImageMetadata/getImageMetadata";
import { useImageMetadataStore } from "@/lib/imageMetadataStore";

export default function AnalysisSectionAgriChat() {
  const pathname = usePathname();
  const imageClass = useImageMetadataStore((s) => s.imageClass);
  const setImageClass = useImageMetadataStore((s) => s.setImageClass);
  const clearImageClass = useImageMetadataStore((s) => s.clearImageClass);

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

  // ⭐ Flush when leaving agrichat or entering it
  useEffect(() => {
    clearDetections();
    clearImageClass();
  }, [pathname, clearDetections, clearImageClass]);

  // Merge detections from model
  useEffect(() => {
    if (!result?.groundingData) return;
    mergeDetections(result.groundingData);
  }, [result, mergeDetections]);

  useEffect(() => {
    if (!imageUrl) return;
    const url = imageUrl; // <-- NOW TS knows it's a guaranteed string

    async function load() {
      const meta = await getImageMetadata(url);
      if (meta?.image_class) {
        setImageClass(meta.image_class);
      }
    }

    load();
  }, [imageUrl, setImageClass]);

  // Measure panel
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
    <div
      className="
      flex-[1.4] bg-[#0e2518] rounded-2xl p-6 
      flex flex-col gap-4 overflow-hidden 
      border border-green-900/40 shadow-lg
    "
    >
      {/* CATEGORY CHIPS */}
      {categories.length > 0 && (
        <div
          className="
            flex gap-3 mb-2 overflow-x-auto whitespace-nowrap pr-2
            scrollbar-thin scrollbar-thumb-green-700
        "
        >
          <button
            onClick={() => setCategory(null)}
            className={`
              px-4 py-2 rounded-xl text-sm 
              ${
                currentCategory === null
                  ? "bg-green-700 text-white"
                  : "bg-[#1b3a28] text-green-200 border border-green-900/40"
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
                px-4 py-2 rounded-xl text-sm transition
                ${
                  currentCategory === cat
                    ? "bg-green-700 text-white"
                    : "bg-[#1b3a28] text-green-200 border border-green-900/40"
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
        className="
          flex-1 rounded-2xl border border-green-900/40 
          bg-[#11271b] overflow-hidden flex items-center justify-center
        "
      >
        {!imageUrl && (
          <div className="text-green-300/60">No image uploaded</div>
        )}

        {imageUrl && containerSize.w > 0 && (
          <GroundedImage
            imageUrl={imageUrl}
            containerWidth={containerSize.w}
            containerHeight={containerSize.h}
          />
        )}
      </div>

      {/* METADATA */}
      {/* METADATA */}
      <div className="bg-[#11271b] border border-green-900/40 rounded-2xl p-4">
        <div className="flex gap-3 flex-wrap">
          {/* Filename */}
          {filename && (
            <span
              className="
          bg-[#1b3a28] px-4 py-2 rounded-xl 
          text-green-200 text-xs border border-green-900/40
        "
            >
              {filename}
            </span>
          )}

          {/* Image Class */}
          {imageClass && (
            <span
              className="
          bg-[#1b3a28] px-4 py-2 rounded-xl 
          text-green-300 text-xs border border-green-900/40
        "
            >
              {imageClass}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
