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
  const [lengthKm, setLengthKm] = useState<number>(0);
  const [widthKm, setWidthKm] = useState<number>(0);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  if (!open) return null;

  /***************************************************************
   * STEP 1 → User selects file
   ***************************************************************/
  function handleFileSelect(f: File) {
    setFile(f);

    // Reset dimensions (user must input manually)
    setLengthKm(0);
    setWidthKm(0);

    // Move to Step 2 (Preview + Input)
    setStep(2);
  }

  /***************************************************************
   * Validate before upload
   ***************************************************************/
  function isValidInput() {
    return (
      file && lengthKm > 0 && widthKm > 0 && lengthKm <= 20 && widthKm <= 20
    );
  }

  /***************************************************************
   * STEP 2 → Upload to Supabase
   ***************************************************************/
  async function handleNext() {
    if (!file) return;
    if (!isValidInput()) return;

    setUploadError(null);
    setUploading(true);

    try {
      const { path } = await uploadFile(file);

      let publicUrl = getPublicUrl(path);
      if (!publicUrl) {
        publicUrl = await createSignedUrl(path, 60 * 60);
      }

      const { data: insertedImage, error: insertErr } = await supabase
        .from("images")
        .insert({
          filename: file.name,
          width_km: widthKm,
          height_km: lengthKm,
        })
        .select()
        .single();

      if (insertErr) throw insertErr;

      const parentId = insertedImage.id;

      const { error: relatedError } = await supabase
        .from("related_images")
        .insert({
          parent_id: parentId,
          image_url: publicUrl,
        });

      if (relatedError) throw relatedError;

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

  /***************************************************************
   * UI
   ***************************************************************/
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-50">
      <div className="w-[520px] bg-[#061C35] rounded-3xl px-8 py-10 shadow-xl">
        {/* Modal Header */}
        <h2 className="text-center text-2xl font-semibold text-white mb-6">
          Upload Map
        </h2>

        {/* -------------------------------------------------- */}
        {/* STEP 1 → Select File */}
        {/* -------------------------------------------------- */}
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
                className="px-6 py-2 rounded-xl bg-gray-600 text-gray-300 cursor-not-allowed"
              >
                Next
              </button>
            </div>
          </>
        )}

        {/* -------------------------------------------------- */}
        {/* STEP 2 → File Preview + User Inputs */}
        {/* -------------------------------------------------- */}
        {step === 2 && file && (
          <>
            {/* Preview */}
            <UploadFilePreview file={file} onRemove={() => setStep(1)} />

            {/* Inputs */}
            <div className="mt-6">
              <div className="flex gap-6">
                {/* Length Input */}
                <div className="flex-1">
                  <label className="text-sm text-gray-300">Length (Km)</label>
                  <div className="flex items-center bg-[#0F1F33] rounded-xl mt-2 px-4 py-3 text-gray-200">
                    <input
                      type="number"
                      value={lengthKm}
                      onChange={(e) => setLengthKm(Number(e.target.value))}
                      className="bg-transparent w-full outline-none"
                    />
                  </div>
                </div>

                {/* Width Input */}
                <div className="flex-1">
                  <label className="text-sm text-gray-300">Width (Km)</label>
                  <div className="flex items-center bg-[#0F1F33] rounded-xl mt-2 px-4 py-3 text-gray-200">
                    <input
                      type="number"
                      value={widthKm}
                      onChange={(e) => setWidthKm(Number(e.target.value))}
                      className="bg-transparent w-full outline-none"
                    />
                  </div>
                </div>
              </div>

              <p className="text-gray-400 text-xs mt-3">
                Range allowed: <strong>1 Km – 20 Km</strong>
              </p>
            </div>

            {/* Actions */}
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
                  disabled={!isValidInput() || uploading}
                  className={`px-6 py-2 rounded-xl ${
                    uploading
                      ? "bg-gray-500 text-gray-200 cursor-wait"
                      : isValidInput()
                      ? "bg-white text-black hover:bg-gray-200"
                      : "bg-gray-600 text-gray-300 cursor-not-allowed"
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
