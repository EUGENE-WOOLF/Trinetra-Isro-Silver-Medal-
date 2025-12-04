"use client";

import { FileText, Layers, Ruler } from "lucide-react";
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
  const isAgri = pathname === "/agrichat"; // <-- detect agrichat

  // THEME COLORS
  const bg = isAgri ? "bg-[#0e2518]" : "bg-[#111827]";
  const chipBg = isAgri ? "bg-[#1b3a28]" : "bg-[#1a2333]";
  const fileColor = isAgri ? "text-green-200" : "text-gray-300";
  const classColor = isAgri ? "text-green-300" : "text-blue-300";
  const lengthColor = isAgri ? "text-green-400" : "text-green-300";

  return (
    <div
      className={`${bg} rounded-2xl p-4 border ${
        isAgri ? "border-green-900/40" : "border-[#1f2937]"
      }`}
    >
      <div className="flex gap-3 flex-wrap">
        {/* Filename */}
        {filename && (
          <span
            className={`flex items-center gap-2 ${chipBg} px-4 py-2 rounded-xl ${fileColor} text-xs`}
          >
            <FileText size={14} />
            {filename}
          </span>
        )}

        {/* Image Class */}
        {imageClass && (
          <span
            className={`flex items-center gap-2 ${chipBg} px-4 py-2 rounded-xl ${classColor} text-xs`}
          >
            <Layers size={14} />
            {imageClass}
          </span>
        )}

        {/* Length */}
        {typeof length !== "undefined" && length !== null && (
          <span
            className={`flex items-center gap-2 ${chipBg} px-4 py-2 rounded-xl ${lengthColor} text-xs`}
          >
            <Ruler size={14} />
            {length} km
          </span>
        )}
      </div>
    </div>
  );
}
