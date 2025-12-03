import { useDropzone } from "react-dropzone";

interface DropZoneProps {
  onFile: (file: File) => void;
  label: string;
}

export function DropZoneReact({ onFile, label }: DropZoneProps) {
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { "image/*": [] },
    onDrop: (files: File[]) => {
      if (files[0]) onFile(files[0]);
    },
  });
  return (
    <div
      {...getRootProps()}
      role="button"
      aria-label={label}
      className={`w-full min-h-[260px] bg-[#0F1F33] border rounded-2xl flex flex-col 
      items-center justify-center cursor-pointer text-gray-200 transition-all shadow-sm
      hover:scale-[1.01] transform-gpu p-6 box-border
      ${
        isDragActive
          ? "border-blue-400 bg-blue-900/20 ring-2 ring-blue-500/20"
          : "border-[#2A3B51]"
      }`}
    >
      <input {...getInputProps()} />

      <div className="flex flex-col items-center gap-3">
        <div className="text-gray-400 p-2 rounded-md">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-10 h-10"
            aria-hidden="true"
          >
            <path d="M10.414 6L12 7.586 13.586 6H19a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5.414z" />
          </svg>
        </div>

        <div className="text-2xl font-semibold text-gray-100">{label}</div>
        <div className="text-sm text-gray-400">Drop or click to upload</div>
      </div>
    </div>
  );
}
