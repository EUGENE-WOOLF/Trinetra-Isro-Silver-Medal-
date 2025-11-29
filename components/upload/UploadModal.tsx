"use client";

import { useState } from "react";

export default function UploadModal({
  open,
  onClose,
  onUploaded,
}: {
  open: boolean;
  onClose: () => void;
  onUploaded: (data: any) => void;
}) {
  const [file, setFile] = useState<File | null>(null);

  if (!open) return null;

  async function handleUpload() {
    if (!file) return;

    const form = new FormData();
    form.append("file", file);

    const res = await fetch("/api/upload", { method: "POST", body: form });
    const data = await res.json();

    onUploaded(data);
    onClose();
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 backdrop-blur-sm">
      <div className="bg-white w-[420px] p-6 rounded-xl shadow-xl animate-fadeIn">
        <h2 className="text-lg font-semibold mb-4">Upload an Image</h2>

        <label
          htmlFor="fileInput"
          className="w-full h-32 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-blue-500 transition"
        >
          <span className="text-gray-500">Drag & Drop</span>
          <span className="text-gray-400 text-sm">or click to select</span>
          <input
            id="fileInput"
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
          />
        </label>

        {file && (
          <p className="text-sm mt-3 text-gray-700 truncate">
            Selected: <strong>{file.name}</strong>
          </p>
        )}

        <div className="flex justify-end gap-3 mt-5">
          <button
            onClick={onClose}
            className="px-3 py-1 rounded-md text-gray-700 hover:bg-gray-100"
          >
            Cancel
          </button>

          <button
            onClick={handleUpload}
            className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition"
          >
            Upload
          </button>
        </div>
      </div>
    </div>
  );
}
