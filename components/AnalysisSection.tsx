// src/app/.../AnalysisSection.tsx
"use client";

import { useRef, useState, useEffect } from "react";
import { useImageStore } from "@/stores/imageStore";
import GroundedImage from "@/components/GroundedImage";
import { useDetectionStore } from "@/stores/useDetectionStore";
import { fetchDetectionsForImage } from "@/lib/detectionsApi";

export default function AnalysisSection() {
  const { imageUrl, widthKm, heightKm, filename, parentId } = useImageStore();

  const {
    categories,
    currentCategory,
    setCategory,
    data,
    setAllDetections,
    setLoading,
    loading,
  } = useDetectionStore();

  const containerRef = useRef<HTMLDivElement | null>(null);
  const [containerSize, setContainerSize] = useState({ w: 0, h: 0 });

  // 👉 Load detections from API whenever parentId changes
  useEffect(() => {
    if (!parentId) return; // ensures it is not null

    async function run() {
      try {
        setLoading(true);

        // TS fix: parentId is definitely string inside this block
        const res = await fetchDetectionsForImage(parentId as string);

        setAllDetections(res.detections);
      } catch (err) {
        console.error("Detection fetch failed:", err);
      } finally {
        setLoading(false);
      }
    }

    run();
  }, [parentId, setAllDetections, setLoading]);

  // 👉 Measure container for Konva canvas scaling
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
      {/* CATEGORY TOGGLES */}
      {categories.length > 0 && (
        <div className="flex gap-3 mb-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-xl text-sm transition ${
                currentCategory === cat
                  ? "bg-blue-600 text-white"
                  : "bg-[#1a2333] text-gray-300"
              }`}
            >
              {cat} ({data[cat].length})
            </button>
          ))}
        </div>
      )}

      {/* IMAGE VIEW */}
      <div
        ref={containerRef}
        className="h-[55%] rounded-2xl bg-[#111827] overflow-hidden flex items-center justify-center"
      >
        {!imageUrl && <div className="text-gray-500">No image uploaded</div>}

        {imageUrl && loading && (
          <div className="text-gray-400 text-sm animate-pulse">
            Detecting objects...
          </div>
        )}

        {imageUrl && containerSize.w > 0 && !loading && (
          <GroundedImage
            imageUrl={imageUrl}
            containerWidth={containerSize.w}
            containerHeight={containerSize.h}
          />
        )}
      </div>

      {/* EMPTY RESULTS AREA */}
      <div className="bg-[#111827] rounded-2xl p-4 flex-1" />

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
