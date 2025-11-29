"use client";

import { useState } from "react";
import UploadDropzone from "./UploadDropzone";
import UploadFilePreview from "./UploadFilePreview";
import {
  uploadFile,
  getPublicUrl,
  createSignedUrl,
} from "@/lib/supabaseStorage";
import { supabase } from "@/lib/supabaseClient";

export default function UploadModal({
  open,
  onClose,
  onUploaded,
}: {
  open: boolean;
  onClose: () => void;
  onUploaded: (data: any) => void;
}) {
  const [step, setStep] = useState<1 | 2>(1);
  const [file, setFile] = useState<File | null>(null);
  const [lengthKm, setLengthKm] = useState(20);
  const [widthKm, setWidthKm] = useState(20);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  if (!open) return null;

  // Read pixel dimensions and go to preview
  function handleFileSelect(f: File) {
    setFile(f);

    const url = URL.createObjectURL(f);
    const img = new Image();
    img.onload = () => {
      const autoWidthKm = Math.max(
        1,
        Math.min(20, Math.round(img.naturalWidth / 1000))
      );
      const autoLengthKm = Math.max(
        1,
        Math.min(20, Math.round(img.naturalHeight / 1000))
      );
      setLengthKm(autoLengthKm);
      setWidthKm(autoWidthKm);
      URL.revokeObjectURL(url);
    };
    img.src = url;

    setStep(2);
  }

  async function handleNext() {
    if (!file) return;

    setUploadError(null);
    setUploading(true);

    try {
      // 1️⃣ Upload file to Supabase Storage
      const { path } = await uploadFile(file);

      // 2️⃣ Get public or signed URL
      let publicUrl = getPublicUrl(path);
      if (!publicUrl) {
        publicUrl = await createSignedUrl(path, 60 * 60);
      }

      // 3️⃣ Insert into images table (parent record)
      const { data: insertedImage, error: imgErr } = await supabase
        .from("images")
        .insert({
          filename: file.name,
          width_km: widthKm,
          height_km: lengthKm,
        })
        .select()
        .single();

      if (imgErr) throw imgErr;

      const parentId = insertedImage.id;

      // 4️⃣ Insert into related_images (original file as first related image)
      const { error: relatedErr } = await supabase
        .from("related_images")
        .insert({
          parent_id: parentId,
          image_url: publicUrl,
        });

      if (relatedErr) throw relatedErr;

      // 5️⃣ Notify parent component
      onUploaded({
        parentId,
        storagePath: path,
        publicUrl,
        widthKm,
        lengthKm,
      });

      onClose();
    } catch (err: any) {
      console.error("Upload failed:", err);
      setUploadError(err.message || "Unknown error");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-50">
      <div className="w-[520px] bg-[#061C35] rounded-3xl px-8 py-10 shadow-xl">
        <h2 className="text-center text-2xl font-semibold text-white mb-6">
          Upload Map
        </h2>

        {step === 1 && (
          <>
            <UploadDropzone onFileSelect={handleFileSelect} />

            <div className="flex justify-between items-center mt-10">
              <button
                onClick={onClose}
                className="text-gray-300 hover:text-white transition"
              >
                Close
              </button>

              <button
                disabled
                className="px-6 py-2 rounded-xl bg-gray-500 text-gray-300 cursor-not-allowed"
              >
                Next
              </button>
            </div>
          </>
        )}

        {step === 2 && file && (
          <>
            <UploadFilePreview file={file} onRemove={() => setStep(1)} />

            <div className="mt-6">
              <div className="flex gap-6">
                <div className="flex-1">
                  <label className="text-sm text-gray-300">Length</label>
                  <div className="flex items-center bg-[#0F1F33] rounded-xl mt-2 px-4 py-3 text-gray-200">
                    <input
                      type="number"
                      value={lengthKm}
                      onChange={(e) => setLengthKm(Number(e.target.value))}
                      className="bg-transparent w-full outline-none"
                    />
                    <span className="text-gray-400 ml-2">Km</span>
                  </div>
                </div>

                <div className="flex-1">
                  <label className="text-sm text-gray-300">Width</label>
                  <div className="flex items-center bg-[#0F1F33] rounded-xl mt-2 px-4 py-3 text-gray-200">
                    <input
                      type="number"
                      value={widthKm}
                      onChange={(e) => setWidthKm(Number(e.target.value))}
                      className="bg-transparent w-full outline-none"
                    />
                    <span className="text-gray-400 ml-2">Km</span>
                  </div>
                </div>
              </div>

              <p className="text-gray-400 text-xs mt-3">
                Maximum: <strong>20 Km × 20 Km</strong>
                <br />
                Measurements help in accurate Areal computations.
              </p>
            </div>

            <div className="flex justify-between items-center mt-10">
              <button
                onClick={onClose}
                className="text-gray-300 hover:text-white transition"
              >
                Close
              </button>

              <div className="flex items-center gap-3">
                {uploadError && (
                  <p className="text-sm text-red-400">{uploadError}</p>
                )}

                <button
                  onClick={handleNext}
                  disabled={uploading}
                  className={`px-6 py-2 rounded-xl ${
                    uploading
                      ? "bg-gray-500 text-gray-200 cursor-wait"
                      : "bg-white text-black hover:bg-gray-200"
                  } transition`}
                >
                  {uploading ? "Uploading..." : "Next"}
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
