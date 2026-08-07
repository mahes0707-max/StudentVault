import React from "react";
import { PackageOpen, UploadCloud } from "lucide-react";

export default function EmptyState({ onUpload }) {
  return (
    <div className="flex flex-col items-center justify-center text-center bg-[#1E1B4B]/60 border border-dashed border-white/15 rounded-[20px] px-6 py-16 sm:py-20">
      <div className="relative w-24 h-24 mb-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#8B5CF6]/20 rounded-full blur-2xl"
        />
        <div className="relative w-full h-full rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center">
          <PackageOpen className="w-10 h-10 text-[#8B5CF6]" />
        </div>
      </div>

      <h3 className="text-lg font-semibold text-white mb-2">
        Your study vault is empty.
      </h3>
      <p className="text-sm text-[#94A3B8] max-w-sm mb-7 leading-relaxed">
        Upload your notes, PDFs, assignments, or resume to get started —
        everything stays organized and secure in one place.
      </p>

      <button
        onClick={onUpload}
        className="inline-flex items-center gap-2 bg-[#8B5CF6] hover:bg-[#7c4fe0] text-white font-semibold px-6 py-3 rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
      >
        <UploadCloud className="w-4 h-4" />
        Upload Your First File
      </button>
    </div>
  );
}
