import React from "react";
import { Trash2 } from "lucide-react";

export default function TrashHeader({ onEmptyTrash }) {
  return (
    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-5">
      <div className="flex items-start gap-3">
        <Trash2 className="w-7 h-7 text-[#8B5CF6] mt-0.5 shrink-0" />

        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">
            Trash
          </h1>

          <p className="text-sm sm:text-base text-[#94A3B8] mt-1">
            Files and folders in trash will be permanently deleted after 30
            days.
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={onEmptyTrash}
        className="inline-flex items-center gap-2 border border-red-500/40 hover:bg-red-500/10 text-red-400 font-medium px-5 py-2.5 rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500/60 self-start"
      >
        <Trash2 className="w-4 h-4" />
        Empty Trash
      </button>
    </div>
  );
}