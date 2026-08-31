import React from "react";
import { FolderPlus } from "lucide-react";
import NewFileMenu from "./NewFileMenu";

export default function PageHeader({
  onUpload = () => {},
  onCreateFolder = () => {},
  onCreateSuccess = () => {},
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      
      {/* Left */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white">
          My Files
        </h1>

        <p className="mt-1 text-sm text-[#94A3B8]">
          Manage and organize your academic files.
        </p>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2">
        
        {/* New File dropdown */}
        <NewFileMenu
            onUploadClick={onUpload}
            onCreateFolderClick={onCreateFolder}
            onCreateSuccess={onCreateSuccess}
          />

        

      </div>
    </div>
  );
}