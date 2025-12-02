"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import UploadDropzone from "./UploadDropzone";
import UploadFilePreview from "./UploadFilePreview";

import {
  uploadFile,
  getPublicUrl,
  createSignedUrl,
} from "@/lib/supabaseStorage";

import { supabase } from "@/lib/supabaseClient";
import { useImageStore } from "@/stores/imageStore";
import { useSessionStore } from "@/stores/forHistory/sessionStore";
import { useDetectionStore } from "@/stores/useDetectionStore";

interface UploadModalProps {
  open: boolean;
  onClose: () => void;
  initialFile?: File | null; // ⭐ used for screenshot → auto fill
}

export default function UploadModal({
  open,
  onClose,
  initialFile,
}: UploadModalProps) {
  const router = useRouter();

  const setImage = useImageStore((s) => s.setImage);
  const setSessions = useSessionStore((s) => s.setSessions);

  const [step, setStep] = useState<1 | 2>(1);
  const [file, setFile] = useState<File | null>(initialFile || null);
  const [lengthKm, setLengthKm] = useState("");
  const [widthKm, setWidthKm] = useState("");

  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  // ⭐ Auto-advance to Step 2 when a screenshot is sent
  useEffect(() => {
    if (initialFile) {
      setFile(initialFile);
      setStep(2);
    }
  }, [initialFile]);

  if (!open) return null;

  // -----------------------------
  // Step 1 → File selected
  // -----------------------------
  function handleFileSelect(f: File) {
    setFile(f);
    setStep(2);
  }

  // -----------------------------
  // Validation for dimensions
  // -----------------------------
  function isValidInput() {
    const l = Number(lengthKm);
    const w = Number(widthKm);
    return l > 0 && w > 0 && l <= 20 && w <= 20;
  }

  // -----------------------------
  // Upload to Supabase
  // -----------------------------
  async function handleNext() {
    if (!file || !isValidInput()) return;

    setUploadError(null);
    setUploading(true);

    try {
      // Upload file to storage
      const { path } = await uploadFile(file);

      let publicUrl = getPublicUrl(path);
      if (!publicUrl) {
        publicUrl = await createSignedUrl(path, 3600);
      }

      const lengthNum = Number(lengthKm);
      const widthNum = Number(widthKm);

      // Insert into "images" table
      const { data: inserted, error } = await supabase
        .from("images")
        .insert({
          filename: file.name,
          width_km: widthNum,
          height_km: lengthNum,
          image_url: publicUrl,
        })
        .select()
        .single();

      if (error) throw error;

      const parentId = inserted.id;

      // Clear old detections
      useDetectionStore.getState().clearDetections();

      // Save image state
      setImage({
        parentId,
        imageUrl: publicUrl,
        widthKm: widthNum,
        heightKm: lengthNum,
        filename: file.name,
      });

      // Create new chat session
      await supabase.from("chat_sessions").insert({
        id: parentId,
        title: file.name,
        image_url: publicUrl,
        width_km: widthNum,
        height_km: lengthNum,
      });

      // Refresh chat session list
      const { data: latest } = await supabase
        .from("chat_sessions")
        .select("*")
        .order("created_at", { ascending: false });

      if (latest) setSessions(latest);

      onClose();
      router.push("/chat");
    } catch (err: any) {
      setUploadError(err.message || "Upload failed.");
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

        {/* -------------------------
            STEP 1: file select
        -------------------------- */}
        {step === 1 && (
          <>
            <UploadDropzone onFileSelect={handleFileSelect} />

            <div className="flex justify-between mt-10">
              <button onClick={onClose} className="text-gray-300">
                Close
              </button>

              <button disabled className="bg-gray-600 px-6 py-2 rounded-xl">
                Next
              </button>
            </div>
          </>
        )}

        {/* -------------------------
            STEP 2: preview + input
        -------------------------- */}
        {step === 2 && file && (
          <>
            <UploadFilePreview file={file} onRemove={() => setStep(1)} />

            <div className="mt-6 flex gap-6">
              <div className="flex-1">
                <label className="text-sm text-gray-300">Length (Km)</label>
                <input
                  type="number"
                  value={lengthKm}
                  onChange={(e) => setLengthKm(e.target.value)}
                  className="bg-[#0F1F33] w-full px-4 py-3 rounded-xl text-gray-200 mt-2"
                />
              </div>

              <div className="flex-1">
                <label className="text-sm text-gray-300">Width (Km)</label>
                <input
                  type="number"
                  value={widthKm}
                  onChange={(e) => setWidthKm(e.target.value)}
                  className="bg-[#0F1F33] w-full px-4 py-3 rounded-xl text-gray-200 mt-2"
                />
              </div>
            </div>

            <p className="text-gray-400 text-xs mt-3">
              Allowed range: <strong>1–20 Km</strong>
            </p>

            <div className="flex justify-between items-center mt-10">
              <button onClick={onClose} className="text-gray-300">
                Close
              </button>

              <button
                onClick={handleNext}
                disabled={!isValidInput() || uploading}
                className="px-6 py-2 rounded-xl bg-white text-black transition"
              >
                {uploading ? "Uploading..." : "Next"}
              </button>
            </div>

            {uploadError && (
              <p className="text-sm text-red-400 mt-4">{uploadError}</p>
            )}
          </>
        )}
      </div>
    </div>
  );
}
