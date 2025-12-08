"use client";

import { FileText, Ruler, Image } from "lucide-react";

export default function MetaBar({
  filename,
  imageClass,
  length,
}: {
  filename?: string;
  imageClass?: string;
  length?: number;
}) {
  // Dark-theme chip styling
  const chip = {
    bg: "bg-[#1f2227]",
    border: "border-[#3a3d42]",
    text: "text-gray-300",
    icon: "text-gray-400",
  };

  return (
    <div className="rounded-2xl p-3 border border-[#222426] bg-[#0e0f11]">
      {/* HEADER */}
      <div className="mb-3 text-left text-[10px] uppercase tracking-widest text-gray-500">
        Metadata
      </div>

      {/* SINGLE LINE FLEX WRAP WITH AUTO WIDTH */}
      <div className="flex gap-2 flex-nowrap overflow-hidden">
        {/* FILE NAME */}
        {filename && (
          <div
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-xl border 
              text-[10px] font-medium truncate w-auto max-w-full 
              ${chip.bg} ${chip.border} ${chip.text}`}
          >
            <FileText size={11} className={chip.icon} />
            <span className="truncate">{filename}</span>
          </div>
        )}

        {/* IMAGE CLASS */}
        {imageClass && (
          <div
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-xl border 
              text-[10px] font-medium truncate w-auto max-w-full
              ${chip.bg} ${chip.border} ${chip.text}`}
          >
            <Image size={11} className={chip.icon} />
            <span className="truncate">{imageClass}</span>
          </div>
        )}

        {/* LENGTH */}
        {length !== undefined && (
          <div
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-xl border 
              text-[10px] font-medium truncate w-auto max-w-full
              ${chip.bg} ${chip.border} ${chip.text}`}
          >
            <Ruler size={11} className={chip.icon} />
            <span className="truncate">{length} m/px</span>
          </div>
        )}
      </div>
    </div>
  );
}
