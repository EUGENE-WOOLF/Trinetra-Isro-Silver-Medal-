"use client";

import { useAnalysisStore } from "@/stores/useAnalysisStore";
import { Upload } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Map as MTMap, config as maptilerConfig } from "@maptiler/sdk";
import "@maptiler/sdk/dist/maptiler-sdk.css";

// ---------------- UPLOAD MODAL ----------------
function UploadModal({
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

// ------------------------------------------------------------
// -------------------- MAIN MAP COMPONENT --------------------
// ------------------------------------------------------------

export default function MapTilerMap() {
  const mapContainer = useRef<HTMLDivElement | null>(null);
  const [openUpload, setOpenUpload] = useState(false);

  useEffect(() => {
    if (!mapContainer.current) return;

    maptilerConfig.apiKey = process.env.NEXT_PUBLIC_MAPTILER_KEY!;

    const map = new MTMap({
      container: mapContainer.current,
      style: "satellite",
      center: [77.209, 28.6139],
      zoom: 15,
    });

    return () => map.remove();
  }, []);

  function handleUploaded(data: any) {
    console.log("Uploaded:", data);
    // 👉 Save to Zustand/global store here if needed:
    // useUploadStore.getState().setImage(data)
  }

  return (
    <div className="relative w-full h-screen">
      {/* MAP */}
      <div ref={mapContainer} className="w-full h-full" />

      {/* FLOATING UPLOAD BUTTON */}
      <button
        onClick={() => setOpenUpload(true)}
        className="
          absolute bottom-6 left-1/2 -translate-x-1/2 z-50
          flex items-center gap-2
          px-6 py-3
          bg-black text-white
          rounded-full
          shadow-[0_6px_16px_rgba(0,0,0,0.25)]
          hover:bg-neutral-900
          transition
        "
      >
        <Upload size={20} strokeWidth={2} />
        <span className="text-[15px] font-medium">Upload</span>
      </button>

      {/* MODAL */}
      <UploadModal
        open={openUpload}
        onClose={() => setOpenUpload(false)}
        onUploaded={handleUploaded}
      />
    </div>
  );
}
