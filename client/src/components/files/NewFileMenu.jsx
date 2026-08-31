import React, { useEffect, useRef, useState } from "react";
import { Plus, UploadCloud, FolderPlus, X, FileText } from "lucide-react";
import CreateFileEditor from "./CreateFileEditor";

export default function NewFileMenu({
  onUploadClick = () => {},
  onCreateFolderClick = () => {},
  onCreateSuccess = () => {},
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [isCreateFileOpen, setIsCreateFileOpen] = useState(false);

  const [isEditorOpen, setIsEditorOpen] = useState(false);
const [editorFile, setEditorFile] = useState(null);

  const [fileName, setFileName] = useState("");
  const [fileType, setFileType] = useState("PDF");

  const containerRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        setIsCreateFileOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

 const handleCreateFile = () => {
  if (!fileName.trim()) return;

  setEditorFile({
    name: fileName.trim(),
    type: fileType,
  });

  setIsCreateFileOpen(false);
  setIsEditorOpen(true);
};

  const items = [
    {
      icon: UploadCloud,
      label: "Upload File",
      onClick: () => {
        setIsOpen(false);
        onUploadClick();
      },
    },
    {
      icon: FolderPlus,
      label: "Create File",
      onClick: () => {
        setIsOpen(false);
        setIsCreateFileOpen(true);
      },
    },
  ];

  return (
    <>
      {/* New File Button */}
      <div
        ref={containerRef}
        className="relative inline-block text-left w-full sm:w-auto"
      >
        <div className="flex justify-center sm:justify-start">
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-haspopup="menu"
            aria-expanded={isOpen}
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
              transition-colors
              focus:outline-none
              focus-visible:ring-2
              focus-visible:ring-white/60
            "
          >
            <Plus className="w-4 h-4" />
            New File
          </button>
        </div>

        {/* Dropdown */}
        {isOpen && (
          <div
            role="menu"
            className="
              absolute
              left-1/2
              sm:left-auto
              -translate-x-1/2
              sm:translate-x-0
              sm:right-0
              mt-2
              w-56
              max-w-[calc(100vw-2rem)]
              bg-[#1E1B4B]
              border
              border-white/10
              rounded-xl
              shadow-xl
              shadow-black/40
              py-1.5
              z-50
            "
          >
            {items.map(({ icon: Icon, label, onClick }) => (
              <button
                key={label}
                type="button"
                role="menuitem"
                onClick={onClick}
                className="
                  flex
                  items-center
                  gap-3
                  w-full
                  px-4
                  py-2.5
                  text-sm
                  text-white
                  hover:bg-white/5
                  focus:outline-none
                  focus-visible:bg-white/5
                  transition-colors
                "
              >
                <Icon className="w-4 h-4 text-[#94A3B8]" />
                {label}
              </button>
            ))}
          </div>
        )}
      </div>

      {isEditorOpen && editorFile && (
  <CreateFileEditor
    fileName={editorFile.name}
    fileType={editorFile.type}
    onCancel={() => {
      setIsEditorOpen(false);
      setEditorFile(null);
    }}
    onSave={async (fileData) => {
  console.log("Create file:", fileData);

  setIsEditorOpen(false);
  setEditorFile(null);

  setFileName("");
  setFileType("PDF");

  // Tell MyFiles that a new file was created
  if (onCreateSuccess) {
    onCreateSuccess(fileData);
  }
}}
  />
)}

      {/* Create File Modal */}
      {isCreateFileOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
          <div
            className="
              w-full
              max-w-md
              bg-[#1E1B4B]
              border
              border-white/10
              rounded-2xl
              shadow-2xl
              p-5
              sm:p-6
            "
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#8B5CF6]/15">
                  <FileText className="w-5 h-5 text-[#8B5CF6]" />
                </div>

                <div>
                  <h2 className="text-lg font-semibold text-white">
                    Create File
                  </h2>

                  <p className="text-xs text-[#94A3B8] mt-0.5">
                    Enter the file details
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsCreateFileOpen(false)}
                className="
                  flex
                  items-center
                  justify-center
                  w-8
                  h-8
                  rounded-lg
                  text-[#94A3B8]
                  hover:bg-white/10
                  hover:text-white
                  transition-colors
                "
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* File Name */}
            <div className="mb-5">
              <label className="block text-sm font-medium text-white mb-2">
                File Name
              </label>

              <input
                type="text"
                value={fileName}
                onChange={(e) => setFileName(e.target.value)}
                placeholder="Enter file name"
                autoFocus
                className="
                  w-full
                  bg-white/5
                  border
                  border-white/10
                  focus:border-[#8B5CF6]
                  text-white
                  placeholder:text-[#64748B]
                  px-3.5
                  py-3
                  rounded-xl
                  outline-none
                  transition-colors
                "
              />
            </div>

            {/* File Type */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-white mb-2">
                File Type
              </label>

              <select
                value={fileType}
                onChange={(e) => setFileType(e.target.value)}
                className="
                  w-full
                  bg-[#25204F]
                  border
                  border-white/10
                  focus:border-[#8B5CF6]
                  text-white
                  px-3.5
                  py-3
                  rounded-xl
                  outline-none
                  transition-colors
                "
              >
                <option value="TXT">TXT</option>
                <option value="MD">MD</option>
                <option value="JSON">JSON</option>
                <option value="CSV">CSV</option>
                <option value="HTML">HTML</option>
                <option value="CSS">CSS</option>
                <option value="JS">JS</option>
                <option value="JSX">JSX</option>
                <option value="TS">TS</option>
                <option value="TSX">TSX</option>
                <option value="C">C</option>
                <option value="CPP">CPP</option>
                <option value="JAVA">JAVA</option>
                <option value="PY">PY</option>
                <option value="SQL">SQL</option>
              </select>
            </div>

            {/* Buttons */}
            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setIsCreateFileOpen(false)}
                className="
                  px-4
                  py-2.5
                  rounded-xl
                  text-sm
                  font-medium
                  text-[#94A3B8]
                  hover:text-white
                  hover:bg-white/5
                  transition-colors
                "
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleCreateFile}
                disabled={!fileName.trim()}
                className="
                  px-5
                  py-2.5
                  rounded-xl
                  bg-[#8B5CF6]
                  hover:bg-[#7c4fe0]
                  text-white
                  text-sm
                  font-semibold
                  transition-colors
                  disabled:opacity-40
                  disabled:cursor-not-allowed
                "
              >
                Create File
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}