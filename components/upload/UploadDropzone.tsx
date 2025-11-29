"use client";

import { useState } from "react";

export default function UploadDropzone({
  onFileSelect,
}: {
  onFileSelect: (file: File) => void;
}) {
  const [dragActive, setDragActive] = useState(false);

  function handleFile(file: File | null) {
    if (!file) return;
    onFileSelect(file); // AUTO NEXT
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    handleFile(e.target.files?.[0] || null);
  }

  function handleDragOver(e: React.DragEvent) {
    e.preventDefault();
    setDragActive(true);
  }

  function handleDragEnter(e: React.DragEvent) {
    e.preventDefault();
    setDragActive(true);
  }

  function handleDragLeave(e: React.DragEvent) {
    e.preventDefault();
    setDragActive(false);
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    handleFile(e.dataTransfer.files?.[0] || null);
  }

  return (
    <div
      onDragOver={handleDragOver}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`
        w-full rounded-2xl py-10 text-center cursor-pointer transition 
        bg-[#0F1F33] border border-[#2A3B51]
        ${dragActive ? "border-blue-400 bg-[#102544]" : ""}
      `}
    >
      <label htmlFor="uploadImage">
        <div className="text-gray-200 flex flex-col gap-1 pointer-events-none">
          📁 Drop files here
          <span className="text-gray-300">
            or{" "}
            <span className="text-blue-400 underline pointer-events-auto">
              browse from device
            </span>
          </span>
        </div>
      </label>

      <input
        id="uploadImage"
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleChange}
      />
    </div>
  );
}
