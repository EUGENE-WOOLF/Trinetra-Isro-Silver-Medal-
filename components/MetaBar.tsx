"use client";

import { FileText, Ruler, Image } from "lucide-react";
import { usePathname } from "next/navigation";
import GradientText from "./GradientText";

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

  const bg = isAgri ? "bg-[#0e2518]" : "bg-[#000000]";

  return (
    <div
      className={`
        ${bg}
        rounded-2xl 
        p-5 
        border 
        ${
          isAgri
            ? "border-green-600/30 shadow-[0_0_12px_rgba(0,255,120,0.15)]"
            : "border-white/5"
        }
        bg-gradient-to-br from-[#0b0f18] to-[#0a0d14]
      `}
    >
      {/* TITLE — LEFT ALIGNED */}
      <div className="mb-4 text-left">
        <GradientText
          colors={[
            "#60A5FA", // blue
            "#E879F9", // pink
            "#A78BFA", // purple
            "#E879F9",
            "#60A5FA",
          ]}
          animationSpeed={5}
          showBorder={false}
          className="text-[13px] font-semibold tracking-widest"
        >
          META DATA
        </GradientText>
      </div>

      {/* CHIP ROW */}
      <div className="flex gap-3 flex-wrap">
        {/* FILE NAME */}
        {filename && (
          <span
            className={`
              flex items-center gap-2 px-4 py-2 rounded-2xl text-xs font-medium
              text-blue-200
              bg-gradient-to-br from-[#1f2a3d] to-[#111827]
              border border-blue-400/40
              backdrop-blur-sm shadow-inner

              hover:shadow-lg hover:shadow-blue-500/25
              hover:scale-[1.03] hover:-translate-y-[1px]
              transition-all duration-200
            `}
          >
            <FileText size={15} className="text-blue-300" />
            {filename}
          </span>
        )}

        {/* IMAGE CLASS */}
        {imageClass && (
          <span
            className={`
              flex items-center gap-2 px-4 py-2 rounded-2xl text-xs font-medium
              text-pink-300
              bg-gradient-to-br from-[#2b1a33] to-[#1a0f24]
              border border-pink-400/40
              backdrop-blur-sm shadow-inner

              hover:shadow-lg hover:shadow-pink-500/25
              hover:scale-[1.03] hover:-translate-y-[1px]
              transition-all duration-200
            `}
          >
            <Image size={15} className="text-pink-400" />
            {imageClass}
          </span>
        )}

        {/* LENGTH */}
        {length !== undefined && (
          <span
            className={`
              flex items-center gap-2 px-4 py-2 rounded-2xl text-xs font-medium
              text-purple-300
              bg-gradient-to-br from-[#1e1638] to-[#120f24]
              border border-purple-500/40
              backdrop-blur-sm shadow-inner

              hover:shadow-lg hover:shadow-purple-600/25
              hover:scale-[1.03] hover:-translate-y-[1px]
              transition-all duration-200
            `}
          >
            <Ruler size={15} className="text-purple-400" />
            {length} m/px
          </span>
        )}
      </div>
    </div>
  );
}
