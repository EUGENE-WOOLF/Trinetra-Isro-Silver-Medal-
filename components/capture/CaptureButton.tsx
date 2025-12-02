"use client";

interface CaptureButtonProps {
  onCapture: (file: File) => void;
}

export default function CaptureButton({ onCapture }: CaptureButtonProps) {
  async function handleCapture() {
    try {
      // Ask browser for screen / window / tab
      const stream = await navigator.mediaDevices.getDisplayMedia({
        video: true,
      });

      const video = document.createElement("video");
      video.style.position = "fixed";
      video.style.top = "-10000px"; // keep it invisible
      video.style.left = "-10000px";
      document.body.appendChild(video);

      video.srcObject = stream;

      await new Promise<void>((resolve) => {
        video.onloadedmetadata = () => {
          video.play().then(() => resolve());
        };
      });

      const canvas = document.createElement("canvas");
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      const ctx = canvas.getContext("2d");
      if (!ctx) {
        stream.getTracks().forEach((t) => t.stop());
        document.body.removeChild(video);
        return;
      }

      // Draw current frame
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

      // Stop stream and clean up
      stream.getTracks().forEach((t) => t.stop());
      document.body.removeChild(video);

      const blob: Blob | null = await new Promise((resolve) =>
        canvas.toBlob(resolve, "image/png")
      );
      if (!blob) return;

      const file = new File([blob], "capture.png", { type: "image/png" });
      onCapture(file);
    } catch (err) {
      console.error("Screen capture failed:", err);
      alert("Screen capture was cancelled or failed.");
    }
  }

  return (
    <button
      onClick={handleCapture}
      className="absolute bottom-24 left-1/2 -translate-x-1/2 z-50
                 px-5 py-2 rounded-full bg-white text-black text-sm font-medium
                 shadow-lg hover:bg-gray-200 transition"
    >
      Capture screen
    </button>
  );
}
