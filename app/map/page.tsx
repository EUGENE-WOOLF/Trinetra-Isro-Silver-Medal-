"use client";

import { useRef, useState } from "react";
import MapContainer from "@/components/map/MapTilerMap";
import UploadModal from "@/components/upload/UploadModal";
import CaptureButton, {
  CaptureButtonHandle,
} from "@/components/capture/CaptureButton";
import { Upload, Crop } from "lucide-react";

export default function MapPage() {
  const [openUpload, setOpenUpload] = useState(false);
  const [capturedFile, setCapturedFile] = useState<File | null>(null);

  const captureRef = useRef<CaptureButtonHandle | null>(null);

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
      <MapContainer />

      {/* Floating combined button bar */}
      <div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-50
                   flex items-center justify-center gap-4 
                   px-6 py-3 bg-white shadow-lg rounded-2xl
                   border border-black/10"
      >
        {/* Capture Button */}
        <button
          onClick={() => captureRef.current?.triggerCapture()}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-700"
        >
          <Crop size={18} />
          <span className="text-sm font-medium">Capture</span>
        </button>

        <div className="w-px h-5 bg-black/10"></div>

        {/* Upload Button */}
        <button
          onClick={handleOpenEmptyUpload}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-700"
        >
          <Upload size={18} />
          <span className="text-sm font-medium">Upload</span>
        </button>
      </div>

      {/* Hidden capture logic component */}
      <CaptureButton ref={captureRef} onCapture={handleCapture} />

      <UploadModal
        open={openUpload}
        onClose={() => setOpenUpload(false)}
        initialFile={capturedFile}
      />
    </div>
  );
}
