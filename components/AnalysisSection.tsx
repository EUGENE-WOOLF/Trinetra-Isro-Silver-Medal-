"use client";

import { useRef, useState, useEffect } from "react";
import { useImageStore } from "@/stores/imageStore";
import GroundedImage from "@/components/GroundedImage";
import { useDetectionStore } from "@/stores/useDetectionStore";
import { useAnalysisStore } from "@/stores/apiCallAnalysisStore";
import { usePathname } from "next/navigation";
import { getImageMetadata } from "@/lib/getImageMetadata/getImageMetadata";
import { useImageMetadataStore } from "@/lib/imageMetadataStore";
import MetaBar from "@/components/MetaBar";
import GradientText from "@/components/GradientText";
import { Contrast } from "lucide-react";

export default function AnalysisSection() {
  const imageClass = useImageMetadataStore((s) => s.imageClass);
  const setImageClass = useImageMetadataStore((s) => s.setImageClass);
  const clearImageClass = useImageMetadataStore((s) => s.clearImageClass);

  const pathname = usePathname();

  const { imageUrl, filename, heightKm: gsd } = useImageStore();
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

  // Clear detections and class on path change
  useEffect(() => {
    clearDetections();
    clearImageClass();
  }, [pathname, clearDetections, clearImageClass]);

  // Merge grounding results
  useEffect(() => {
    if (!result?.groundingData) return;
    mergeDetections(result.groundingData);
  }, [result, mergeDetections]);

  // Load image metadata
  useEffect(() => {
    if (!imageUrl) return;
    const url = imageUrl;
    async function load() {
      const meta = await getImageMetadata(url);
      if (meta?.image_class) {
        setImageClass(meta.image_class);
      }
    }

    load();
  }, [imageUrl, setImageClass]);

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

  // ------------------------------------------------------------
  // AUTO-SELECT newest category when categories array updates
  // ------------------------------------------------------------
  useEffect(() => {
    if (!categories || categories.length === 0) return;

    const newest = categories[categories.length - 1];

    if (currentCategory !== newest) {
      setCategory(newest);
    }
  }, [categories]); // <- runs every time categories updates

  return (
    <div className="flex-[1.4] bg-[#000000] rounded-2xl p-2 flex flex-col gap-2 overflow-hidden">
      {/* SECTION TITLE */}
      <div className="text-[12px] uppercase tracking-widest text-gray-500">
        Grounding
      </div>

      {/* CATEGORY BAR */}
      <div
        className="
          flex items-center gap-4 overflow-x-auto flex-nowrap px-1 
          scrollbar-thin scrollbar-thumb-[#1e293b] scrollbar-track-transparent
        "
      >
        {/* Default Image Tab */}
        <button
          onClick={() => setCategory(null)}
          className={`
            flex items-center gap-1 pb-[3px] text-[11px] font-medium shrink-0 
            border-b-2 transition-all duration-200
            ${
              currentCategory === null
                ? "border-blue-500 text-gray-200"
                : "border-transparent text-gray-400 hover:text-gray-200"
            }
          `}
        >
          <Contrast size={11} className="opacity-70" />
          Image
        </button>

        {/* CATEGORY TABS */}
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`
              flex items-center gap-1 pb-[3px] text-[11px] font-medium shrink-0 
              border-b-2 transition-all duration-200
              ${
                currentCategory === cat
                  ? "border-blue-500 text-gray-200"
                  : "border-transparent text-gray-400 hover:text-gray-200"
              }
            `}
          >
            <Contrast size={11} className="opacity-70" />
            {cat} ({data[cat].length})
          </button>
        ))}
      </div>

      {/* IMAGE PANEL */}
      <div
        ref={containerRef}
        className="flex-1 rounded-2xl bg-[#000000] overflow-hidden flex items-center justify-center"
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

      {/* METADATA BAR */}
      <div className="w-full">
        <MetaBar
          filename={filename ?? undefined}
          imageClass={imageClass ?? undefined}
          length={gsd ?? undefined}
        />
      </div>
    </div>
  );
}
