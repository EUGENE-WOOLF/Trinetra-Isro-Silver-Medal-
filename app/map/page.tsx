"use client";

import { useState } from "react";

import UploadModal from "@/components/upload/UploadModal";
import MapContainer from "@/components/map/MapTilerMap";
import { Upload } from "lucide-react";

export default function MapPage() {
  const [openUpload, setOpenUpload] = useState(false);

  function handleUploaded(data: any) {
    console.log("Uploaded:", data);
    // You can save to Zustand here
    // useAnalysisStore.getState().setImage(data)
  }

  return (
    <div className="relative w-full h-screen">
      <MapContainer />s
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
      <UploadModal
        open={openUpload}
        onClose={() => setOpenUpload(false)}
        onUploaded={handleUploaded}
      />
    </div>
  );
}
