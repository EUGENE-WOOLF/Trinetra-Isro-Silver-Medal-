"use client";

import { FileText, Layers, Ruler, Image } from "lucide-react";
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

  const bg = isAgri ? "bg-[#0e2518]" : "bg-[#000000]";
  const chipBg = isAgri ? "bg-[#1b3a28]" : "bg-[#1a2333]";
  const chipHover = isAgri ? "hover:bg-[#234933]" : "hover:bg-[#1f2a3d]";

  const fileColor = isAgri ? "text-green-200" : "text-gray-300";
  const classColor = isAgri ? "text-green-300" : "text-blue-300";
  const lengthColor = isAgri ? "text-green-400" : "text-green-300";

  // 🔥 Shared premium hover animation
  const chipAnim = `
  
    transition-all duration-200
    ${chipHover}
    hover:shadow-md hover:shadow-black/20
    hover:scale-[1.03]
    hover:-translate-y-[1px]
  `;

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
      
    `}
    >
      {/* TITLE */}
      <div className="text-sm font-semibold tracking-wide text-gray-300 mb-3">
        META DATA
      </div>

      {/* CHIP WRAPPER */}
      <div className="flex gap-2 flex-wrap">
        {/* FILE NAME */}
        {filename && (
          <span
            className={`
            flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium 
            bg-white/5 border border-white/10 text-gray-200
            backdrop-blur-sm shadow-inner hover:bg-white/10 transition-all duration-200
            ${chipAnim}
          `}
          >
            <FileText size={14} className="text-blue-300" />
            {filename}
          </span>
        )}

        {/* IMAGE CLASS */}
        {imageClass && (
          <span
            className={`
            flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium
            bg-white/5 border border-white/10 text-blue-300
            backdrop-blur-sm shadow-inner hover:bg-white/10 transition-all duration-200
            ${chipAnim}
          `}
          >
            <Image size={14} className="text-blue-400" />
            {imageClass}
          </span>
        )}

        {/* LENGTH */}
        {length !== undefined && (
          <span
            className={`
            flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium
            bg-white/5 border border-white/10 text-emerald-300
            backdrop-blur-sm shadow-inner hover:bg-white/10 transition-all duration-200
            ${chipAnim}
          `}
          >
            <Ruler size={14} className="text-emerald-400" />
            {length} m/px
          </span>
        )}
      </div>
    </div>
  );
}
