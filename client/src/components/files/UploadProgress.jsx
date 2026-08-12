import React from "react";

export default function UploadProgress({ progress = 0 }) {
  const safeProgress = Math.min(100, Math.max(0, progress));

  return (
    <div className="mt-1.5">
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs text-[#94A3B8]">
          Uploading...
        </span>

        <span className="text-xs font-medium text-[#c7b3f9]">
          {safeProgress}%
        </span>
      </div>

      <div
        className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden"
        role="progressbar"
        aria-valuenow={safeProgress}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#c7b3f9] transition-all duration-200"
          style={{ width: `${safeProgress}%` }}
        />
      </div>
    </div>
  );
}