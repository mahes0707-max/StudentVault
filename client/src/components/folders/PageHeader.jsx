import React from "react";
import { UploadCloud, FolderPlus } from "lucide-react";
import FoldersHeaderActions from "./FoldersHeaderActions";
export default function PageHeader({ onUpload, onCreateFolder }) {
  return (
    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white">My Folders</h1>
        <p className="text-sm sm:text-base text-[#94A3B8] mt-1">
          Organize, access, and manage your study materials
        </p>
      </div>
        <FoldersHeaderActions />
      
    </div>
  );
}
