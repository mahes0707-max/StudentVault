import React from "react";
import { UploadCloud, FolderPlus } from "lucide-react";

export default function PageHeader({ onUpload, onCreateFolder }) {
  return (
    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white">My Folders</h1>
        <p className="text-sm sm:text-base text-[#94A3B8] mt-1">
          Organize, access, and manage your study materials
        </p>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={onCreateFolder}
          className="inline-flex items-center gap-2 border border-white/15 hover:border-white/30 hover:bg-white/5 text-white font-medium px-5 py-2.5 rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
        >
          <FolderPlus className="w-4 h-4" />
          New Folder
        </button>
        <button
          onClick={onUpload}
          className="inline-flex items-center gap-2 bg-[#8B5CF6] hover:bg-[#7c4fe0] text-white font-semibold px-5 py-2.5 rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
        >
          <UploadCloud className="w-4 h-4" />
          Upload Folders
        </button>
      </div>
    </div>
  );
}
