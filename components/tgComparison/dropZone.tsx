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
      className={`h-[260px] bg-[#0F1F33] border rounded-2xl flex flex-col 
      items-center justify-center cursor-pointer text-gray-200 transition
      ${isDragActive ? "border-blue-400 bg-blue-900/20" : "border-[#2A3B51]"}`}
    >
      <input {...getInputProps()} />
      <div className="text-3xl mb-2">📁</div>
      <div className="text-lg font-medium">{label}</div>
      <div className="text-sm text-gray-400 mt-1">Drop or click to upload</div>
    </div>
  );
}
