import React, { useRef, useState } from "react";
import { FolderPlus, UploadCloud, Check } from "lucide-react";

import {
  createFolder,
  uploadFolder,
} from "../../services/folderService";

export default function FoldersHeaderActions() {
  const folderInputRef = useRef(null);

  const [message, setMessage] = useState("");
  const [isCreating, setIsCreating] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  // ----------------------------------------
  // NEW FOLDER
  // ----------------------------------------
  const handleCreateFolder = async () => {
  const folderName = window.prompt("Enter folder name:");

  if (!folderName || !folderName.trim()) {
    return;
  }

  try {
    setIsCreating(true);
    setMessage("");

    await createFolder(folderName.trim());

    // Folders page refresh ஆக
    window.dispatchEvent(
      new Event("foldersUpdated")
    );

    setMessage(
      `"${folderName.trim()}" created successfully`
    );

    setTimeout(() => {
      setMessage("");
    }, 2000);

  } catch (error) {
    console.error(
      "Failed to create folder:",
      error.response?.data || error.message
    );

    setMessage(
      error.response?.data?.message ||
      "Failed to create folder"
    );

  } finally {
    setIsCreating(false);
  }
};
  // ----------------------------------------
  // UPLOAD FOLDER
  // ----------------------------------------
  const handleUploadFolder = () => {
    folderInputRef.current?.click();
  };

  const handleFolderSelected = async (event) => {
  const files = event.target.files;

  if (!files || files.length === 0) {
    return;
  }

  const firstFile = files[0];

  const relativePath =
    firstFile.webkitRelativePath ||
    firstFile.name;

  const folderName = relativePath.includes("/")
    ? relativePath.split("/")[0]
    : "Selected Folder";

  try {
    setIsUploading(true);
    setMessage(
      `Uploading "${folderName}"...`
    );

   await uploadFolder(
  folderName,
  files
);

setMessage(
  `"${folderName}" uploaded successfully`
);

window.dispatchEvent(
  new Event("foldersUpdated")
);

  } catch (error) {
    console.error(
      "Upload folder error:",
      error
    );

    setMessage(
      error.response?.data?.message ||
      `"${folderName}" upload failed`
    );

  } finally {
    setIsUploading(false)
    // Same folder again select பண்ண முடியும்
    event.target.value = "";

    setTimeout(() => {
      setMessage("");
    }, 2000);
  }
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
  disabled={isUploading}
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
    disabled:opacity-60
    disabled:cursor-wait
  "
>
  <UploadCloud className="w-4 h-4" />

  {isUploading
    ? "Uploading..."
    : "Upload Folders"}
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