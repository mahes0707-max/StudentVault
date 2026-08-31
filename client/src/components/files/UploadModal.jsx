import React, { useEffect, useRef, useState } from "react";
import { X, CheckCircle2, ArrowUpRight } from "lucide-react";
import UploadDropzone from "./UploadDropzone";
import SelectedFileItem from "./SelectedFileItem";
import { uploadFile } from "../../services/fileService";

// Placeholder folder list — replace with real folders from the backend later.
const DEFAULT_FOLDERS = [
  "My Files",
  "Semester 4 Notes",
  "Semester 5",
  "Semester 6",
  "Projects",
  "Placements",
  "Resources",
  "Others",
];

let idCounter = 0;
const nextId = () => `upload-${Date.now()}-${idCounter++}`;

function formatSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  const mb = bytes / (1024 * 1024);
  if (mb >= 1) return `${mb.toFixed(1)} MB`;
  return `${(bytes / 1024).toFixed(0)} KB`;
}

function getExtension(filename) {
  const parts = filename.split(".");
  return parts.length > 1 ? parts.pop().toUpperCase() : "";
}

export default function UploadModal({
  isOpen,
  onClose = () => {},
  onUploadSuccess = () => {},
  folders = DEFAULT_FOLDERS,
}) {
  const [files, setFiles] = useState([]);
  const [status, setStatus] = useState("idle"); // idle | uploading | success
  const [selectedFolder, setSelectedFolder] = useState(folders[0]);

  const dialogRef = useRef(null);
  

  const resetState = () => {
    setFiles([]);
    setStatus("idle");
    setSelectedFolder(folders[0]);
  };

  const handleClose = () => {
    resetState();
    onClose();
  };

  // Body scroll lock + Escape to close
  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") handleClose();
    };
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  

  // Watch for all files finishing to flip to the success state
useEffect(() => {
  if (
    status === "uploading" &&
    files.length > 0 &&
    files.every((f) => f.status === "done")
  ) {
    setStatus("success");
  }
}, [files, status]);

  if (!isOpen) return null;

  const handleFilesSelected = (nativeFiles) => {
    const newFiles = nativeFiles.map((f) => ({
      id: nextId(),
      file: f,
      name: f.name,
      size: formatSize(f.size),
      type: f.type || "application/octet-stream",
      extension: getExtension(f.name),
      folder: null,
      progress: 0,
      status: "idle",
  }));
    setFiles((prev) => [...prev, ...newFiles]);
  };

  const handleRemoveFile = (id) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  };

      const handleUpload = async () => {
  if (files.length === 0 || status === "uploading") return;

  setStatus("uploading");

  try {
    for (const selectedFile of files) {

      setFiles((prev) =>
        prev.map((f) =>
          f.id === selectedFile.id
            ? {
                ...f,
                status: "uploading",
                progress: 0,
              }
            : f
        )
      );

      const data = await uploadFile(
        selectedFile.file,
        null,
        (progress) => {
          setFiles((prev) =>
            prev.map((f) =>
              f.id === selectedFile.id
                ? {
                    ...f,
                    progress,
                  }
                : f
            )
          );
        }
      );

      // Upload API completely finished
      setFiles((prev) =>
        prev.map((f) =>
          f.id === selectedFile.id
            ? {
                ...f,
                progress: 100,
                status: "done",
              }
            : f
        )
      );
    }

    setStatus("success");
      onUploadSuccess();

  } catch (error) {
    console.error("File upload error:", error);

    setFiles((prev) =>
      prev.map((f) => ({
        ...f,
        status: "error",
      }))
    );

    setStatus("idle");

    alert(
      error.response?.data?.message ||
      "File upload failed"
    );
  }
};
 

  const handleOverlayClick = (event) => {
    if (dialogRef.current && !dialogRef.current.contains(event.target)) {
      handleClose();
    }
  };

  const handleViewFiles = () => {
    // Close and stay on the My Files page — no navigation needed since
    // this modal already renders on top of it.
    resetState();
    onClose();
  };

  const isUploading = status === "uploading";
  const isSuccess = status === "success";

  return (
    <div
      onMouseDown={handleOverlayClick}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm px-3 py-6"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="upload-modal-title"
        className="w-full max-w-lg max-h-[calc(100vh-3rem)] overflow-y-auto bg-[#1E1B4B] border border-white/10 rounded-[20px] shadow-2xl shadow-black/50"
      >
        {isSuccess ? (
          /* ---------- Success state ---------- */
          <div className="flex flex-col items-center text-center px-6 py-10 sm:py-12">
            <span className="flex items-center justify-center w-16 h-16 rounded-full bg-[#22C55E]/15 mb-5">
              <CheckCircle2 className="w-9 h-9 text-[#22C55E]" />
            </span>
            <h2 className="text-xl font-bold text-white">
              Files uploaded successfully
            </h2>
            <p className="text-sm text-[#94A3B8] mt-2">
              {files.length} {files.length === 1 ? "file has" : "files have"}{" "}
              been added to your vault.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-3 mt-8 w-full">
              <button
                onClick={handleClose}
                className="w-full sm:w-auto sm:flex-1 border border-white/15 hover:border-white/30 hover:bg-white/5 text-white font-medium px-5 py-2.5 rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
              >
                Done
              </button>
              <button
                onClick={handleViewFiles}
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto sm:flex-1 bg-[#8B5CF6] hover:bg-[#7c4fe0] text-white font-semibold px-5 py-2.5 rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                View Files
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          /* ---------- Upload state ---------- */
          <>
            <div className="flex items-start justify-between gap-4 px-6 pt-6">
              <div>
                <h2
                  id="upload-modal-title"
                  className="text-lg font-semibold text-white"
                >
                  Upload Files
                </h2>
                <p className="text-sm text-[#94A3B8] mt-1">
                  Add notes, PDFs, and other study materials to your vault.
                </p>
              </div>
              <button
                onClick={handleClose}
                aria-label="Close"
                className="flex items-center justify-center w-8 h-8 rounded-lg text-[#94A3B8] hover:bg-white/10 hover:text-white transition-colors shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="px-6 py-5 space-y-4">
              <UploadDropzone onFilesSelected={handleFilesSelected} />

              {files.length > 0 && (
                <div className="space-y-2.5">
                  {files.map((file) => (
                    <SelectedFileItem
                      key={file.id}
                      file={file}
                      onRemove={handleRemoveFile}
                    />
                  ))}
                </div>
              )}

              <div>
                <label
                  htmlFor="upload-save-to"
                  className="block text-sm font-medium text-white mb-2"
                >
                  Save to
                </label>
                <div className="relative">
                  <select
                    id="upload-save-to"
                    value={selectedFolder}
                    disabled={isUploading}
                    onChange={(e) => {
                      const value = e.target.value;
                      setSelectedFolder(value);
                      setFiles((prev) =>
                        prev.map((f) => ({ ...f, folder: value }))
                      );
                    }}
                    className="w-full appearance-none bg-white/5 border border-white/10 text-white text-sm rounded-xl px-4 py-2.5 pr-9 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] disabled:opacity-60"
                  >
                    {folders.map((folder) => (
                      <option key={folder} value={folder} className="bg-[#1E1B4B]">
                        {folder}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 px-6 pb-6">
              <button
                onClick={handleClose}
                disabled={isUploading}
                className="w-full sm:w-auto sm:flex-1 border border-white/15 hover:border-white/30 hover:bg-white/5 text-white font-medium px-5 py-2.5 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
              >
                Cancel
              </button>
              <button
                onClick={handleUpload}
                disabled={files.length === 0 || isUploading}
                className="w-full sm:w-auto sm:flex-1 bg-[#8B5CF6] hover:bg-[#7c4fe0] active:bg-[#6d42d6] text-white font-semibold px-5 py-2.5 rounded-xl transition-colors disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-[#8B5CF6] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                {isUploading ? "Uploading..." : "Upload Files"}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
