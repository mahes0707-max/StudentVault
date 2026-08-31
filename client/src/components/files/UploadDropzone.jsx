import React, { useRef, useState } from "react";
import { UploadCloud } from "lucide-react";

const SUPPORTED_TYPES = [
  "PDF",
  "TXT",
  "MD",
  "CSV",
  "JPG",
  "JPEG",
  "PNG",
  "WEBP",
  "GIF",
  "C",
  "CPP",
  "JAVA",
  "PY",
  "JS",
  "JSX",
  "TS",
  "TSX",
  "HTML",
  "CSS",
  "JSON",
  "SQL",
];

export default function UploadDropzone({ onFilesSelected = () => {} }) {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef(null);

  const handleFiles = (fileList) => {
    if (!fileList || fileList.length === 0) return;
    onFilesSelected(Array.from(fileList));
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    handleFiles(event.dataTransfer.files);
  };

  const handleDragOver = (event) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (event) => {
    event.preventDefault();
    setIsDragging(false);
  };

  return (
    <div
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onClick={() => inputRef.current?.click()}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") inputRef.current?.click();
      }}
      className={`flex flex-col items-center justify-center text-center border-2 border-dashed rounded-2xl px-6 py-10 sm:py-12 cursor-pointer transition-colors ${
        isDragging
          ? "border-[#8B5CF6] bg-[#8B5CF6]/10"
          : "border-white/15 hover:border-[#8B5CF6]/50 hover:bg-white/[0.03]"
      }`}
    >
      <input
  ref={inputRef}
  type="file"
  multiple
  accept="
.pdf,
.txt,
.md,
.csv,
.jpg,
.jpeg,
.png,
.webp,
.gif,
.c,
.cpp,
.java,
.py,
.js,
.jsx,
.ts,
.tsx,
.html,
.css,
.json,
.sql
"
  className="hidden"
        onChange={(e) => {
          handleFiles(e.target.files);
          // allow selecting the same file again later
          e.target.value = "";
        }}
      />

      <span className="flex items-center justify-center w-14 h-14 rounded-2xl bg-[#8B5CF6]/15 mb-4">
        <UploadCloud className="w-7 h-7 text-[#8B5CF6]" />
      </span>

      <p className="text-sm sm:text-base font-medium text-white">
        Drag &amp; drop files here
      </p>
      <p className="text-sm text-[#94A3B8] mt-1">or click to browse</p>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          inputRef.current?.click();
        }}
        className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 active:bg-white/[0.15] border border-white/10 text-white font-medium text-sm px-5 py-2.5 rounded-xl mt-5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
      >
        Browse Files
      </button>

      <p className="text-xs text-[#94A3B8] mt-5 break-words">
        Supported: {SUPPORTED_TYPES.join(", ")}
      </p>
    </div>
  );
}
