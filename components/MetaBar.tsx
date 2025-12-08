"use client";

import { useEffect, useState } from "react";
import { FileText, Ruler, Image as ImgIcon } from "lucide-react";
import { useImageStore } from "@/stores/imageStore";

export default function MetaBar({
  filename,
  imageClass,
  length,
}: {
  filename?: string;
  imageClass?: string;
  length?: number;
}) {
  const { imageUrl } = useImageStore();

  const [pixels, setPixels] = useState<{ w: number; h: number } | null>(null);

  // Fetch width/height using server API
  useEffect(() => {
    if (!imageUrl) return;
    const url = imageUrl;
    async function fetchSize() {
      try {
        const res = await fetch(
          `/api/image-size?url=${encodeURIComponent(url)}`
        );

        const data = await res.json();

        if (data.width && data.height) {
          setPixels({ w: data.width, h: data.height });
        }
      } catch (err) {
        console.error("Failed to fetch image size:", err);
      }
    }

    fetchSize();
  }, [imageUrl]);

  // Shared chip styling
  const chip = {
    bg: "bg-[#1f2227]",
    border: "border-[#3a3d42]",
    text: "text-gray-300",
    icon: "text-gray-400",
  };

  return (
    <div className="rounded-2xl p-3 border border-[#222426] bg-[#0e0f11]">
      {/* Header */}
      <div className="mb-3 text-left text-[10px] uppercase tracking-widest text-gray-500">
        Metadata
      </div>

      {/* Metadata Chips */}
      <div className="flex gap-2 flex-nowrap overflow-hidden">
        {/* FILE NAME */}
        {filename && (
          <Chip
            icon={<FileText size={11} className={chip.icon} />}
            text={filename}
            chip={chip}
          />
        )}

        {/* IMAGE CLASS */}
        {imageClass && (
          <Chip
            icon={<ImgIcon size={11} className={chip.icon} />}
            text={imageClass}
            chip={chip}
          />
        )}

        {/* SPATIAL RESOLUTION */}
        {length !== undefined && (
          <Chip
            icon={<Ruler size={11} className={chip.icon} />}
            text={`${length} m/px`}
            chip={chip}
          />
        )}

        {/* FINAL: PIXEL SIZE */}
        {pixels && (
          <Chip
            icon={<ImgIcon size={11} className={chip.icon} />}
            text={`${pixels.w} × ${pixels.h} px`}
            chip={chip}
          />
        )}
      </div>
    </div>
  );
}

function Chip({
  icon,
  text,
  chip,
}: {
  icon: React.ReactNode;
  text: string;
  chip: any;
}) {
  return (
    <div
      className={`flex items-center gap-1.5 px-2.5 py-1 rounded-xl border text-[10px] font-medium truncate w-auto max-w-full ${chip.bg} ${chip.border} ${chip.text}`}
    >
      {icon}
      <span className="truncate">{text}</span>
    </div>
  );
}
