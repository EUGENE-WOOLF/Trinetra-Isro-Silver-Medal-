"use client";

import { FileText, Ruler, Image } from "lucide-react";
import { usePathname } from "next/navigation";

export default function MetaBar({
  filename,
  imageClass,
  length,
}: {
  filename?: string;
  imageClass?: string;
  length?: number;
}) {
  const pathname = usePathname();
  const isAgri = pathname === "/agrichat";

  // CHIP WIDTH — smaller so they fit in one line
  const CHIP_WIDTH = "w-[180px]";

  // AGRICHAT COLORS
  const agriFile = {
    bg: "bg-[#122a1c]",
    border: "border-green-400/20",
    text: "text-green-200",
    icon: "text-green-300",
  };

  const agriClass = {
    bg: "bg-[#1f3312]",
    border: "border-lime-400/20",
    text: "text-lime-200",
    icon: "text-lime-300",
  };

  const agriLength = {
    bg: "bg-[#3b2d12]",
    border: "border-yellow-400/20",
    text: "text-yellow-200",
    icon: "text-yellow-300",
  };

  // DARK MODE chips
  const normalChip = {
    bg: "bg-[#1f2227]",
    border: "border-[#3a3d42]",
    text: "text-gray-300",
    icon: "text-gray-400",
  };

  return (
    <div
      className={`
        rounded-2xl p-5 border
        ${
          isAgri
            ? "border-green-500/20 bg-[#0d1e14]"
            : "border-[#222426] bg-[#0e0f11]"
        }
      `}
    >
      {/* HEADER */}
      <div className="mb-3 text-left text-[10px] uppercase tracking-widest text-gray-500">
        Metadata
      </div>

      {/* SINGLE LINE — NO WRAP */}
      <div className="flex gap-2 flex-nowrap overflow-hidden">
        {/* FILE NAME */}
        {filename && (
          <div
            className={`
              flex items-center gap-1.5 px-2.5 py-1 rounded-xl border truncate ${CHIP_WIDTH}
              text-[10px] font-medium
              ${
                isAgri
                  ? `${agriFile.bg} ${agriFile.border} ${agriFile.text}`
                  : `${normalChip.bg} ${normalChip.border} ${normalChip.text}`
              }
            `}
          >
            <FileText
              size={20}
              className={isAgri ? agriFile.icon : normalChip.icon}
            />
            <span className="truncate">{filename}</span>
          </div>
        )}

        {/* IMAGE CLASS */}
        {imageClass && (
          <div
            className={`
              flex items-center gap-1.5 px-2.5 py-1 rounded-xl border truncate ${CHIP_WIDTH}
              text-[10px] font-medium
              ${
                isAgri
                  ? `${agriClass.bg} ${agriClass.border} ${agriClass.text}`
                  : `${normalChip.bg} ${normalChip.border} ${normalChip.text}`
              }
            `}
          >
            <Image
              size={11}
              className={isAgri ? agriClass.icon : normalChip.icon}
            />
            <span className="truncate">{imageClass}</span>
          </div>
        )}

        {/* LENGTH */}
        {length !== undefined && (
          <div
            className={`
              flex items-center gap-1.5 px-2.5 py-1 rounded-xl border truncate ${CHIP_WIDTH}
              text-[10px] font-medium
              ${
                isAgri
                  ? `${agriLength.bg} ${agriLength.border} ${agriLength.text}`
                  : `${normalChip.bg} ${normalChip.border} ${normalChip.text}`
              }
            `}
          >
            <Ruler
              size={11}
              className={isAgri ? agriLength.icon : normalChip.icon}
            />
            <span className="truncate">{length} m/px</span>
          </div>
        )}
      </div>
    </div>
  );
}
