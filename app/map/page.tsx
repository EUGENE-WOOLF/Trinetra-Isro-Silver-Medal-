"use client";

import { useState } from "react";
import MapContainer from "@/components/map/MapTilerMap";
import UploadModal from "@/components/upload/UploadModal";
import CaptureButton from "@/components/capture/CaptureButton";
import { Upload } from "lucide-react";

export default function MapPage() {
  const [openUpload, setOpenUpload] = useState(false);
  const [capturedFile, setCapturedFile] = useState<File | null>(null);

  function handleCapture(file: File) {
    setCapturedFile(file);
    setOpenUpload(true);
  }

  function handleOpenEmptyUpload() {
    setCapturedFile(null);
    setOpenUpload(true);
  }

  return (
    <div className="relative w-full h-screen">
      {/* Map viewport */}
      <MapContainer />

      {/* Normal upload button */}
      <button
        onClick={handleOpenEmptyUpload}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-50
                   flex items-center gap-2 px-6 py-3 bg-black text-white 
                   rounded-full shadow-xl hover:bg-neutral-900 transition"
      >
        <Upload size={20} />
        <span className="text-sm font-medium">Upload from device</span>
      </button>

      {/* Manual capture button (screen-shot) */}
      <CaptureButton onCapture={handleCapture} />

      {/* Upload modal (works for both file upload and capture) */}
      <UploadModal
        open={openUpload}
        onClose={() => setOpenUpload(false)}
        initialFile={capturedFile}
      />
    </div>
  );
}
