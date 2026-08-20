import React, { useRef, useState } from "react";
import { FolderPlus, UploadCloud, Check } from "lucide-react";

export default function FoldersHeaderActions() {
  const folderInputRef = useRef(null);

  const [message, setMessage] = useState("");
  const [isCreating, setIsCreating] = useState(false);

  // ----------------------------------------
  // NEW FOLDER
  // ----------------------------------------
  const handleCreateFolder = () => {
    const folderName = window.prompt("Enter folder name:");

    if (!folderName || !folderName.trim()) {
      return;
    }

    setIsCreating(true);
    setMessage("");

    // Frontend-only temporary operation
    setTimeout(() => {
      setIsCreating(false);
      setMessage(`"${folderName.trim()}" created successfully`);

      setTimeout(() => {
        setMessage("");
      }, 2000);
    }, 600);
  };

  // ----------------------------------------
  // UPLOAD FOLDER
  // ----------------------------------------
  const handleUploadFolder = () => {
    folderInputRef.current?.click();
  };

  const handleFolderSelected = (event) => {
    const files = event.target.files;

    if (!files || files.length === 0) {
      return;
    }

    // Browser selected folder name
    const firstFile = files[0];

    const relativePath =
      firstFile.webkitRelativePath || firstFile.name;

    const folderName = relativePath.includes("/")
      ? relativePath.split("/")[0]
      : "Selected Folder";

    // Reset input so same folder can be selected again
    event.target.value = "";

    setMessage(`Uploading "${folderName}"...`);

    // Frontend-only temporary upload
    setTimeout(() => {
      setMessage(`"${folderName}" uploaded successfully`);

      setTimeout(() => {
        setMessage("");
      }, 2000);
    }, 800);
  };

  return (
    <div className="relative flex flex-col sm:flex-row items-stretch sm:items-center gap-3">

      {/* Hidden folder picker */}
      <input
        ref={folderInputRef}
        type="file"
        className="hidden"
        webkitdirectory=""
        directory=""
        multiple
        onChange={handleFolderSelected}
      />

      {/* NEW FOLDER */}
      <button
        type="button"
        onClick={handleCreateFolder}
        disabled={isCreating}
        className="
          inline-flex
          items-center
          justify-center
          gap-2
          border
          border-white/15
          hover:border-white/30
          hover:bg-white/5
          text-white
          font-medium
          px-5
          py-2.5
          rounded-xl
          transition-all
          duration-200
          disabled:opacity-60
          disabled:cursor-wait
        "
      >
        <FolderPlus className="w-4 h-4" />
        New Folder
      </button>

      {/* UPLOAD FOLDER */}
      <button
        type="button"
        onClick={handleUploadFolder}
        className="
          inline-flex
          items-center
          justify-center
          gap-2
          bg-[#8B5CF6]
          hover:bg-[#7c4fe0]
          active:bg-[#6d42d6]
          text-white
          font-semibold
          px-5
          py-2.5
          rounded-xl
          transition-all
          duration-200
        "
      >
        <UploadCloud className="w-4 h-4" />
        Upload Folders
      </button>

      {/* TEMPORARY SUCCESS MESSAGE */}
      {message && (
        <div
          className="
            absolute
            top-full
            right-0
            mt-3
            z-50
            flex
            items-center
            gap-2
            bg-[#1E1B4B]
            border
            border-[#22C55E]/30
            text-white
            text-sm
            px-4
            py-3
            rounded-xl
            shadow-2xl
            animate-[fadeIn_0.2s_ease-out]
            max-w-[calc(100vw-2rem)]
          "
        >
          <span className="flex items-center justify-center w-5 h-5 rounded-full bg-[#22C55E]/20 shrink-0">
            <Check className="w-3.5 h-3.5 text-[#22C55E]" />
          </span>

          <span className="truncate">
            {message}
          </span>
        </div>
      )}
    </div>
  );
}