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

  const bg = isAgri ? "bg-[#0e2518]" : "bg-[#111417]";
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
      className={`${bg} rounded-2xl p-4 border ${
        isAgri ? "border-green-900/40" : "border-[#1f2937]"
      }`}
    >
      <div className="flex gap-3 flex-wrap">
        {filename && (
          <span
            className={`flex items-center gap-2 ${chipBg} px-4 py-2 rounded-xl ${fileColor} text-xs ${chipAnim}`}
          >
            <FileText size={14} />
            {filename}
          </span>
        )}

        {imageClass && (
          <span
            className={`flex items-center gap-2 ${chipBg} px-4 py-2 rounded-xl ${classColor} text-xs ${chipAnim}`}
          >
            <Image size={14} />
            {imageClass}
          </span>
        )}

        {length !== undefined && (
          <span
            className={`flex items-center gap-2 ${chipBg} px-4 py-2 rounded-xl ${lengthColor} text-xs ${chipAnim}`}
          >
            <Ruler size={14} />
            {length} km
          </span>
        )}
      </div>
    </div>
  );
}
