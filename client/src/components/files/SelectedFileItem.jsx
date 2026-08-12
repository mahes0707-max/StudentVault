import React from "react";
import { X, CheckCircle2, File as FileIcon } from "lucide-react";
import UploadProgress from "./UploadProgress";

const fileTypeStyles = {
  PDF: { label: "PDF", bg: "bg-red-500" },
  DOCX: { label: "W", bg: "bg-blue-500" },
  DOC: { label: "W", bg: "bg-blue-500" },
  PPTX: { label: "P", bg: "bg-orange-500" },
  PPT: { label: "P", bg: "bg-orange-500" },
  XLSX: { label: "X", bg: "bg-green-500" },
  XLS: { label: "X", bg: "bg-green-500" },
  ZIP: { label: "#", bg: "bg-[#8B5CF6]" },
  PNG: { label: "PNG", bg: "bg-pink-500" },
  JPG: { label: "JPG", bg: "bg-pink-500" },
  JPEG: { label: "JPG", bg: "bg-pink-500" },
};

export default function SelectedFileItem({ file, onRemove = () => {} }) {
  const style = fileTypeStyles[file.extension];
  const isUploading = file.status === "uploading";
  const isDone = file.status === "done";

  return (
    <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl px-4 py-3">
      <span
        className={`flex items-center justify-center w-10 h-10 rounded-lg shrink-0 ${
          style ? style.bg : "bg-white/10"
        }`}
      >
        {style ? (
          <span className="text-[10px] font-bold text-white tracking-tight">
            {style.label}
          </span>
        ) : (
          <FileIcon className="w-4 h-4 text-white" />
        )}
      </span>

      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-white truncate">{file.name}</p>

        {isUploading ? (
          <UploadProgress progress={file.progress} />
        ) : (
          <p className="text-xs text-[#94A3B8] mt-0.5">
            {file.size}
            {file.extension ? ` \u00b7 ${file.extension}` : ""}
          </p>
        )}
      </div>

      {isDone ? (
        <CheckCircle2 className="w-5 h-5 text-[#22C55E] shrink-0" />
      ) : !isUploading ? (
        <button
          onClick={() => onRemove(file.id)}
          aria-label={`Remove ${file.name}`}
          className="flex items-center justify-center w-8 h-8 rounded-lg text-[#94A3B8] hover:bg-white/10 hover:text-white transition-colors shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
        >
          <X className="w-4 h-4" />
        </button>
      ) : (
        <span className="w-8 h-8 shrink-0" aria-hidden="true" />
      )}
    </div>
  );
}
