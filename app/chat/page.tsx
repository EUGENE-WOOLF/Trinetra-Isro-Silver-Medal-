"use client";

import { useImageStore } from "@/stores/imageStore";

export default function ChatModule() {
  const imageUrl = useImageStore((s) => s.imageUrl);

  // If no image is uploaded yet
  if (!imageUrl) {
    return (
      <div className="w-full h-full flex items-center justify-center text-gray-400">
        No image uploaded
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-4 p-6">
      {/* Centered Image */}
      <img
        src={imageUrl}
        className="max-w-[80%] max-h-[60vh] rounded-xl shadow-lg object-contain"
      />

      {/* URL below image */}
      <p className="text-sm text-blue-400 break-all text-center">{imageUrl}</p>
    </div>
  );
}
