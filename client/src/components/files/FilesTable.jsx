import React, { useEffect, useRef, useState } from "react";
import {
  getFiles,
  renameFile,
  toggleStarFile,
  deleteFile,
  downloadFile
} from "../../services/fileService";
import CreateFileEditor from "./CreateFileEditor";
import FilePreview from "./FilePreview";
import {
  Star,
  Users,
  MoreVertical,
  ExternalLink,
  Edit3,
  Download,
  Share2,
  Trash2,
  ChevronDown,
  List,
  LayoutGrid,
  Clock,
  FileText,
} from "lucide-react";

const fileTypeStyles = {
  PDF: {
    label: "PDF",
    bg: "bg-red-500",
  },

  DOC: {
    label: "W",
    bg: "bg-blue-500",
  },

  DOCX: {
    label: "W",
    bg: "bg-blue-500",
  },

  PPT: {
    label: "P",
    bg: "bg-orange-500",
  },

  PPTX: {
    label: "P",
    bg: "bg-orange-500",
  },

  XLS: {
    label: "X",
    bg: "bg-green-500",
  },

  XLSX: {
    label: "X",
    bg: "bg-green-500",
  },

  TXT: {
    label: "TXT",
    bg: "bg-slate-500",
  },

  ZIP: {
    label: "ZIP",
    bg: "bg-[#8B5CF6]",
  },

  RAR: {
    label: "RAR",
    bg: "bg-[#8B5CF6]",
  },

  JPG: {
    label: "IMG",
    bg: "bg-pink-500",
  },

  JPEG: {
    label: "IMG",
    bg: "bg-pink-500",
  },

  PNG: {
    label: "IMG",
    bg: "bg-pink-500",
  },

  WEBP: {
    label: "IMG",
    bg: "bg-pink-500",
  },

  MD: {
  label: "MD",
  bg: "bg-slate-600",
},

C: {
  label: "C",
  bg: "bg-blue-600",
},

CPP: {
  label: "C++",
  bg: "bg-blue-700",
},

JAVA: {
  label: "JAVA",
  bg: "bg-orange-600",
},

PY: {
  label: "PY",
  bg: "bg-yellow-600",
},

JS: {
  label: "JS",
  bg: "bg-yellow-500",
},

JSX: {
  label: "JSX",
  bg: "bg-cyan-600",
},

TS: {
  label: "TS",
  bg: "bg-blue-600",
},

TSX: {
  label: "TSX",
  bg: "bg-cyan-700",
},

HTML: {
  label: "HTML",
  bg: "bg-orange-500",
},

CSS: {
  label: "CSS",
  bg: "bg-blue-500",
},

JSON: {
  label: "JSON",
  bg: "bg-green-600",
},

SQL: {
  label: "SQL",
  bg: "bg-indigo-600",
},

CSV: {
  label: "CSV",
  bg: "bg-emerald-600",
},
};


const menuActions = [
  {
    icon: ExternalLink,
    label: "Open",
  },
  {
    icon: Edit3,
    label: "Rename",
  },
  {
    icon: Download,
    label: "Download",
  },
  {
    icon: Share2,
    label: "Share",
  },
];

const VIEW_MODE_KEY = "studentvault-files-view";
const SORT_BY_KEY = "studentvault-files-sort";

export default function FilesTable({ viewMode, onViewChange,refreshTrigger }) {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingFile, setEditingFile] = useState(null);
  const [renameFileData, setRenameFileData] = useState(null);
  const [renameValue, setRenameValue] = useState("");
  const [renameLoading, setRenameLoading] = useState(false);
  const [previewFile, setPreviewFile] = useState(null);
  

  const handleRename = (file) => {
  setRenameFileData(file);
  setRenameValue(file.name);
  setOpenMenuId(null);
};

  const [menuPosition, setMenuPosition] = useState({
  top: 0,
  left: 0,
});
  /*
   * ---------------------------------------------
   * View mode
   * Default = LIST
   * Persisted in localStorage
   * ---------------------------------------------
   */
  const [internalViewMode, setInternalViewMode] = useState(() => {
    return localStorage.getItem(VIEW_MODE_KEY) || "list";
  });

  /*
   * ---------------------------------------------
   * Sort
   * Default = NAME
   * ---------------------------------------------
   */
  const [sortBy, setSortBy] = useState(() => {
    return localStorage.getItem(SORT_BY_KEY) || "name";
  });

  /*
   * ---------------------------------------------
   * Dropdown / menu
   * ---------------------------------------------
   */
  const [openMenuId, setOpenMenuId] = useState(null);

  const [sortOpen, setSortOpen] = useState(false);

  const containerRef = useRef(null);


      const getFileType = (fileName, mimeType) => {
      const extension = fileName
        ?.split(".")
        .pop()
        ?.toUpperCase();

      const supportedTypes = [
        "PDF",
        "DOC",
        "DOCX",
        "PPT",
        "PPTX",
        "XLS",
        "XLSX",
        "ZIP",
        "RAR",
        "JPG",
        "JPEG",
        "PNG",
        "WEBP",

        // Phase 1
        "TXT",
        "MD",
        "C",
        "CPP",
        "JAVA",
        "PY",
        "JS",
        "JSX",
        "TS",
        "TSX",
        "HTML",
        "CSS",
        "JSON",
        "SQL",
        "CSV",
      ];

      if (supportedTypes.includes(extension)) {
        return extension;
      }

      if (mimeType?.includes("pdf")) return "PDF";
      if (mimeType?.includes("word")) return "DOCX";
      if (mimeType?.includes("presentation")) return "PPTX";
      if (mimeType?.includes("spreadsheet")) return "XLSX";
      if (mimeType?.includes("zip")) return "ZIP";

      return extension || "FILE";
    };


const formatFileSize = (bytes = 0) => {
  if (bytes === 0) return "0 Bytes";

  const units = [
    "Bytes",
    "KB",
    "MB",
    "GB",
  ];

  const index = Math.floor(
    Math.log(bytes) / Math.log(1024)
  );

  return `${(
    bytes / Math.pow(1024, index)
  ).toFixed(index === 0 ? 0 : 1)} ${units[index]}`;
};


const formatModifiedDate = (date) => {
  if (!date) return "";

  return new Date(date).toLocaleDateString(
    "en-US",
    {
      month: "short",
      day: "numeric",
      year: "numeric",
    }
  );
};



  useEffect(() => {
  const fetchFiles = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getFiles();

      const backendFiles = data.files || data;

      const formattedFiles = backendFiles.map((file) => ({
          id: file._id,
          _id: file._id,

          name: file.name,

          type: getFileType(file.name, file.fileType),
          fileType: file.fileType,

          size: formatFileSize(file.fileSize),

          modified: formatModifiedDate(file.updatedAt),

          starred: file.isStarred,
          shared: false,

          fileUrl: file.fileUrl,
          publicId: file.publicId,

          // Created file information
          isCreated: file.isCreated || false,
          content: file.content || "",
        }));

      setFiles(formattedFiles);

    } catch (error) {
      console.error("Fetch files error:", error);

      setError(
        error.response?.data?.message ||
        "Failed to load files"
      );
    } finally {
      setLoading(false);
    }
  };

  fetchFiles();
}, [refreshTrigger]);

  /*
   * ---------------------------------------------
   * Keep parent and localStorage in sync
   * ---------------------------------------------
   */
  useEffect(() => {
    localStorage.setItem(VIEW_MODE_KEY, internalViewMode);
  }, [internalViewMode]);

  /*
   * ---------------------------------------------
   * Persist sort
   * ---------------------------------------------
   */
  useEffect(() => {
    localStorage.setItem(SORT_BY_KEY, sortBy);
  }, [sortBy]);

  /*
   * ---------------------------------------------
   * Outside click
   *
   * Clicking anywhere outside this component
   * closes:
   * - 3 dot menu
   * - sort dropdown
   * ---------------------------------------------
   */
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setOpenMenuId(null);
        setSortOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  /*
   * ---------------------------------------------
   * Toggle star
   * ---------------------------------------------
   */
        const toggleStar = async (id) => {
        try {
          const response = await toggleStarFile(id);

          const updatedFile = response.file;

          setFiles((prev) =>
            prev.map((file) =>
              file.id === id
                ? {
                    ...file,
                    starred: updatedFile.isStarred,
                  }
                : file
            )
          );
        } catch (error) {
          console.error("Toggle star error:", error);

          alert(
            error.response?.data?.message ||
            "Failed to update star"
          );
        }

        setOpenMenuId(null);
      };



        const handleDelete = async (file) => {
                  try {
                    await deleteFile(file.id);

                    setFiles((prevFiles) =>
                      prevFiles.filter((item) => item.id !== file.id)
                    );

                    setOpenMenuId(null);

                  } catch (error) {
                    console.error("Delete error:", error);

                    alert(
                      error.response?.data?.message ||
                      "Failed to move file to trash"
                    );
                  }
                };


const handleOpen = (file) => {
  const fileName = (file.name || "").toLowerCase();

  const textExtensions = [
    ".txt",
    ".md",
    ".json",
    ".csv",
    ".html",
    ".css",
    ".js",
    ".jsx",
    ".ts",
    ".tsx",
    ".c",
    ".cpp",
    ".java",
    ".py",
    ".sql",
  ];

  const isTextFile = textExtensions.some((ext) =>
    fileName.endsWith(ext)
  );

  if (isTextFile) {
    setPreviewFile(file);
    setOpenMenuId(null);
    return;
  }

  // Other files
  if (!file.fileUrl) {
    alert("File URL not available");
    return;
  }

  window.open(
    file.fileUrl,
    "_blank",
    "noopener,noreferrer"
  );

  setOpenMenuId(null);
};




        const handleDownload = async (file) => {
  try {
    const blob = await downloadFile(file.id);

    const url = window.URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = file.name;

    document.body.appendChild(link);

    link.click();

    link.remove();

    window.URL.revokeObjectURL(url);

    setOpenMenuId(null);

  } catch (error) {
    console.error("Download error:", error);

    alert(
      error.response?.data?.message ||
      "Failed to download file"
    );
  }
};


        const handleRenameSave = async () => {
      if (!renameFileData || !renameValue.trim()) return;

      try {
        setRenameLoading(true);

        const response = await renameFile(
          renameFileData.id,
          renameValue.trim()
        );

        const updatedFile = response.file;

        setFiles((prev) =>
          prev.map((file) =>
            file.id === renameFileData.id
              ? {
                  ...file,
                  name: updatedFile.name,
                }
              : file
          )
        );

        setRenameFileData(null);
        setRenameValue("");
      } catch (error) {
        console.error("Rename error:", error);

        alert(
          error.response?.data?.message ||
          "Failed to rename file"
        );
      } finally {
        setRenameLoading(false);
      }
    };



const handleMenuClick = (event, fileId) => {
  event.stopPropagation();

  if (openMenuId === fileId) {
    setOpenMenuId(null);
    return;
  }

  const rect = event.currentTarget.getBoundingClientRect();

  const menuWidth = 160;
  const menuHeight = 280;
  const gap = 8;
  const screenPadding = 12;

  // Right side screen-க்கு வெளியே போகாமல்
  let left = rect.right - menuWidth;

  if (left < screenPadding) {
    left = screenPadding;
  }

  if (left + menuWidth > window.innerWidth - screenPadding) {
    left = window.innerWidth - menuWidth - screenPadding;
  }

  // கீழே போதுமான space இருக்கிறதா?
  const spaceBelow = window.innerHeight - rect.bottom;
  const spaceAbove = rect.top;

  let top;

  if (spaceBelow >= menuHeight + gap) {
    // Open below
    top = rect.bottom + gap;
  } else if (spaceAbove >= menuHeight + gap) {
    // Open above
    top = rect.top - menuHeight - gap;
  } else {
    // Screen ரொம்ப small என்றால் viewport உள்ளே fit பண்ணு
    top = Math.max(
      screenPadding,
      Math.min(
        rect.bottom + gap,
        window.innerHeight - menuHeight - screenPadding
      )
    );
  }

  setMenuPosition({
    top,
    left,
  });

  setOpenMenuId(fileId);
  setSortOpen(false);
};

  /*
   * ---------------------------------------------
   * Change view
   * ---------------------------------------------
   */
  const handleViewChange = (mode) => {
    setInternalViewMode(mode);

    localStorage.setItem(VIEW_MODE_KEY, mode);

    if (onViewChange) {
      onViewChange(mode);
    }
  };

  /*
   * ---------------------------------------------
   * IMPORTANT
   *
   * We intentionally use internalViewMode
   * instead of directly depending on viewMode.
   *
   * This prevents parent route changes from
   * resetting List/Grid.
   * ---------------------------------------------
   */
  const currentView = internalViewMode;

  /*
   * ---------------------------------------------
   * Sorting
   * ---------------------------------------------
   */
  const sortedFiles = [...files].sort((a, b) => {
    if (sortBy === "name") {
      return a.name.localeCompare(b.name);
    }

    if (sortBy === "date") {
      /*
       * Current demo data doesn't contain
       * actual Date objects.
       *
       * id represents newest -> oldest
       * in the current sample data.
       */
      return b.id - a.id;
    }

    return 0;
  });


  

 return (
  <>
    {editingFile && (
      <CreateFileEditor
        fileName={editingFile.name}
        fileType={editingFile.fileType}
        initialContent={editingFile.content || ""}

        onCancel={() => {
          setEditingFile(null);
        }}

        onSave={async (data) => {
          console.log("Saving edited file:", data);

          setEditingFile(null);

          // refresh files
          if (refreshTrigger !== undefined) {
            // parent refresh logic if available
          }
        }}
      />
    )}

    <div
      ref={containerRef}
      className="w-full bg-[#1E1B4B]/60 border border-white/10 rounded-[20px] p-4 sm:p-6"
    >
      {/* ==================================================
          HEADER
      ================================================== */}
      <div className="flex flex-col gap-4 mb-5 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-base font-semibold text-white">Files</h2>

        <div className="flex items-center justify-between sm:justify-end gap-2">
          {/* ==================================================
              SORT
          ================================================== */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setSortOpen((prev) => !prev);

                setOpenMenuId(null);
              }}
              className="
                inline-flex
                items-center
                gap-2
                bg-white/5
                hover:bg-white/10
                border
                border-white/10
                text-sm
                text-white
                px-3.5
                py-2
                rounded-xl
                transition-colors
                whitespace-nowrap
              "
            >
              {/* WHITE TEXT */}
              <span className="text-white font-medium">Sort by:</span>

              <span className="font-medium text-white">
                {sortBy === "name" ? "Name" : "Date Modified"}
              </span>

              <ChevronDown
                className={`
                  w-3.5
                  h-3.5
                  text-white
                  transition-transform
                  ${sortOpen ? "rotate-180" : ""}
                `}
              />
            </button>

            {/* ==================================================
                SORT DROPDOWN
            ================================================== */}
            {sortOpen && (
              <div
                className="
                  absolute
                  left-0
                  sm:left-auto
                  sm:right-0
                  top-11
                  w-48
                  max-w-[calc(100vw-2rem)]
                  bg-[#1E1B4B]
                  border
                  border-white/10
                  rounded-xl
                  shadow-xl
                  p-1.5
                  z-50
                "
              >
                {/* NAME */}
                <button
                  type="button"
                  onClick={() => {
                    setSortBy("name");
                    setSortOpen(false);
                  }}
                  className={`
                    flex
                    items-center
                    justify-between
                    w-full
                    px-3.5
                    py-2.5
                    rounded-lg
                    text-sm
                    transition-colors
                    ${
                      sortBy === "name"
                        ? "bg-[#8B5CF6]/15 text-[#c7b3f9]"
                        : "text-white hover:bg-white/5"
                    }
                  `}
                >
                  <span>Name</span>

                  {sortBy === "name" && (
                    <span className="text-xs text-[#94A3B8]">A-Z</span>
                  )}
                </button>

                {/* DATE */}
                <button
                  type="button"
                  onClick={() => {
                    setSortBy("date");
                    setSortOpen(false);
                  }}
                  className={`
                    flex
                    items-center
                    justify-between
                    w-full
                    px-3.5
                    py-2.5
                    rounded-lg
                    text-sm
                    transition-colors
                    ${
                      sortBy === "date"
                        ? "bg-[#8B5CF6]/15 text-[#c7b3f9]"
                        : "text-white hover:bg-white/5"
                    }
                  `}
                >
                  <span>Date Modified</span>

                  {sortBy === "date" && (
                    <span className="text-xs text-[#94A3B8]">Newest</span>
                  )}
                </button>
              </div>
            )}
          </div>

          {/* ==================================================
              VIEW TOGGLE
              LIST FIRST
          ================================================== */}
          <div className="flex items-center gap-1 bg-white/5 border border-white/10 rounded-xl p-1">
            {/* LIST */}
            <button
              type="button"
              onClick={() => handleViewChange("list")}
              aria-label="List view"
              aria-pressed={currentView === "list"}
              className={`
                flex
                items-center
                justify-center
                w-8
                h-8
                rounded-lg
                transition-colors
                ${
                  currentView === "list"
                    ? "bg-[#8B5CF6] text-white"
                    : "text-[#94A3B8] hover:text-white"
                }
              `}
            >
              <List className="w-4 h-4" />
            </button>

            {/* GRID */}
            <button
              type="button"
              onClick={() => handleViewChange("grid")}
              aria-label="Grid view"
              aria-pressed={currentView === "grid"}
              className={`
                flex
                items-center
                justify-center
                w-8
                h-8
                rounded-lg
                transition-colors
                ${
                  currentView === "grid"
                    ? "bg-[#8B5CF6] text-white"
                    : "text-[#94A3B8] hover:text-white"
                }
              `}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>


      {loading && (
  <div className="flex items-center justify-center py-16">
    <p className="text-sm text-[#94A3B8]">
      Loading files...
    </p>
  </div>
)}

{error && !loading && (
  <div className="flex items-center justify-center py-16">
    <p className="text-sm text-red-400">
      {error}
    </p>
  </div>
)}

      {/* ==================================================
          LIST VIEW
      ================================================== */}
      {!loading && !error && currentView === "list" && (
  <>
    {files.length === 0 ? (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-[#8B5CF6]/15 mb-4">
          <FileText className="w-7 h-7 text-[#8B5CF6]" />
        </div>

        <h3 className="text-base font-semibold text-white">
          No files
        </h3>

        <p className="mt-1 text-sm text-[#94A3B8]">
          Your uploaded files will appear here.
        </p>
      </div>
    ) : (
      <div className="overflow-x-auto overflow-y-visible -mx-2">
        <table className="w-full min-w-[760px] text-left">
            <thead>
              <tr className="text-xs text-[#94A3B8] uppercase tracking-wide">
                <th className="font-medium px-2 pb-3">Name</th>

                <th className="font-medium px-2 pb-3">Type</th>

                <th className="font-medium px-2 pb-3">Size</th>

                <th className="font-medium px-2 pb-3">Modified</th>

                <th className="font-medium px-2 pb-3">Shared</th>

               <th className="font-medium px-2 pb-3 text-right w-[90px]"> Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-white/5">
              {sortedFiles.map((file) => {
                const style = fileTypeStyles[file.type] || {
                  label: file.type?.slice(0, 4) || "FILE",
                  bg: "bg-gray-500",
                };

                const isMenuOpen = openMenuId === file.id;

                return (
                  <tr
                    key={file.id}
                    className="
                      group
                      hover:bg-white/[0.03]
                      transition-colors
                    "
                  >
                    {/* NAME */}
                    <td className="px-2 py-3.5 min-w-0">
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`
                            flex
                            items-center
                            justify-center
                            w-9
                            h-9
                            rounded-lg
                            ${style.bg}
                            shrink-0
                          `}
                        >
                          <span className="text-[10px] font-bold text-white tracking-tight">
                            {style.label}
                          </span>
                        </span>

                        <span
                      className="
                        flex
                        items-center
                        gap-1.5
                        text-sm
                        font-medium
                        text-white
                        truncate
                        min-w-0
                        max-w-[200px]
                        sm:max-w-[300px]
                      "
                    >
                          {renameFileData?.id === file.id ? (
  <div className="flex items-center gap-2 min-w-0">
    <input
      type="text"
      value={renameValue}
      onChange={(e) => setRenameValue(e.target.value)}
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          handleRenameSave();
        }

        if (e.key === "Escape") {
          setRenameFileData(null);
          setRenameValue("");
        }
      }}
      autoFocus
      className="
        w-full
        bg-white/5
        border
        border-[#8B5CF6]
        rounded-lg
        px-2.5
        py-1.5
        text-sm
        text-white
        outline-none
      "
    />

   <div className="flex items-center gap-2">

  {/* SAVE */}
  <button
    type="button"
    onClick={handleRenameSave}
    disabled={renameLoading || !renameValue.trim()}
    className="
      px-2.5
      py-1.5
      rounded-lg
      bg-[#8B5CF6]
      text-white
      text-xs
      disabled:opacity-40
    "
  >
    {renameLoading ? "Saving..." : "Save"}
  </button>

  {/* CANCEL */}
  <button
    type="button"
    onClick={() => {
      setRenameFileData(null);
      setRenameValue("");
    }}
    disabled={renameLoading}
    className="
      px-2.5
      py-1.5
      rounded-lg
      bg-white/10
      hover:bg-white/15
      text-white
      text-xs
      disabled:opacity-40
    "
  >
    Cancel
  </button>

</div>


  </div>
) : (
  <span
    className="
      flex
      items-center
      gap-1.5
      text-sm
      font-medium
      text-white
      truncate
      max-w-[200px]
      sm:max-w-none
    "
  >
    {file.name}

    
  </span>
)}

                          {file.starred && (
                            <Star
                              className="
                                w-3.5
                                h-3.5
                                fill-[#8B5CF6]
                                text-[#8B5CF6]
                                shrink-0
                              "
                            />
                          )}
                        </span>
                      </div>
                    </td>

                    {/* TYPE */}
                    <td className="px-2 py-3.5 text-sm text-[#94A3B8]">
                      {file.type}
                    </td>

                    {/* SIZE */}
                    <td className="px-2 py-3.5 text-sm text-[#94A3B8]">
                      {file.size}
                    </td>

                    {/* MODIFIED */}
                    <td className="px-2 py-3.5 text-sm text-[#94A3B8]">
                      {file.modified}
                    </td>

                    {/* SHARED */}
                    <td className="px-2 py-3.5">
                      {file.shared ? (
                        <span
                          className="
                            flex
                            items-center
                            justify-center
                            w-8
                            h-8
                            rounded-lg
                            bg-[#8B5CF6]/15
                          "
                          aria-label="Shared"
                        >
                          <Users className="w-4 h-4 text-[#8B5CF6]" />
                        </span>
                      ) : (
                        <span
                          className="text-sm text-[#94A3B8]"
                          aria-label="Not shared"
                        >
                          —
                        </span>
                      )}
                    </td>

                    {/* ACTIONS */}
                    <td className="px-2 py-3.5 w-[90px]">
                      <div className="flex items-center justify-end">
                        <div className="relative">
                          {/* THREE DOT */}
                          <button
                      type="button"
                     onClick={(event) => handleMenuClick(event, file.id)}
                            aria-label="More actions"
                            aria-expanded={isMenuOpen}
                            className="
                              flex
                              items-center
                              justify-center
                              w-8
                              h-8
                              rounded-lg
                              hover:bg-white/10
                              transition-colors
                            "
                          >
                            <MoreVertical
                              className="
                                w-4
                                h-4
                                text-[#94A3B8]
                              "
                            />
                          </button>

                          {/* ACTION MENU */}
                          {isMenuOpen && (
                            <div
                            className="
                              fixed
                              w-40
                              bg-[#1E1B4B]
                              border
                              border-white/10
                              rounded-xl
                              shadow-2xl
                              py-1.5
                              z-[100]
                            "
                            style={{
                              top: `${menuPosition.top}px`,
                              left: `${menuPosition.left}px`,
                            }}
                          >
                              {menuActions.map(
                                ({ icon: ActionIcon, label }) => (
                                  <button
                                    type="button"
                                    key={label}
                                    onClick={() => {
                                      if (label === "Open") {
                                        handleOpen(file);
                                      }

                                      if (label === "Rename") {
                                        handleRename(file);
                                      }

                                      if (label === "Download") {
                                          handleDownload(file);
                                          return;
                                      }

                                      if (label === "Share") {
                                        setOpenMenuId(null);

                                        // Share will be implemented next
                                        alert("Share feature coming next");
                                      }
                                    }}
                                    className="
                                      flex
                                      items-center
                                      gap-2.5
                                      w-full
                                      px-3.5
                                      py-2
                                      text-sm
                                      text-white
                                      hover:bg-white/5
                                    "
                                  >
                                    <ActionIcon className="w-4 h-4" />
                                    {label}
                                  </button>
                                )
                              )}

                              {/* STAR */}
                              <button
                                type="button"
                                onClick={() => {
                                  toggleStar(file.id);
                                }}
                                className="
                                  flex
                                  items-center
                                  gap-2.5
                                  w-full
                                  px-3.5
                                  py-2
                                  text-sm
                                  text-white
                                  hover:bg-white/5
                                "
                              >
                                <Star className="w-4 h-4" />

                                {file.starred ? "Unstar" : "Star"}
                              </button>

                              <div className="my-1 border-t border-white/10" />

                              {/* DELETE */}
                              <button
                                type="button"
                                onClick={() => handleDelete(file)}
                                className="
                                  flex
                                  items-center
                                  gap-2.5
                                  w-full
                                  px-3.5
                                  py-2
                                  text-sm
                                  text-red-400
                                  hover:bg-white/5
                                "
                              >
                                <Trash2 className="w-4 h-4" />
                                Delete
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
      </>
      )}

      {/* ==================================================
          GRID VIEW
      ================================================== */}
      {!loading && !error && currentView === "grid" && (
  <>
    {files.length === 0 ? (
      <div className="flex flex-col items-center justify-center py-16 text-center col-span-full">
        <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-[#8B5CF6]/15 mb-4">
          <FileText className="w-7 h-7 text-[#8B5CF6]" />
        </div>

        <h3 className="text-base font-semibold text-white">
          No files
        </h3>

        <p className="mt-1 text-sm text-[#94A3B8]">
          Your uploaded files will appear here.
        </p>
      </div>
    ) : (
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
        {sortedFiles.map((file) => {
            const style = fileTypeStyles[file.type] || {
                  label: file.type?.slice(0, 4) || "FILE",
                  bg: "bg-gray-500",
                };

            const isMenuOpen = openMenuId === file.id;

            return (
              <div
                key={file.id}
                className="
                  group
                  relative
                  bg-white/5
                  hover:bg-white/[0.08]
                  border
                  border-white/10
                  hover:border-[#8B5CF6]/40
                  rounded-2xl
                  p-5
                  transition-all
                  duration-300
                  hover:-translate-y-1
                "
              >
                {/* THREE DOT */}
                <div className="absolute top-4 right-4">
                  <button
                    type="button"
                    onClick={(event) => handleMenuClick(event, file.id)}
                    aria-label={`More actions for ${file.name}`}
                    aria-expanded={isMenuOpen}
                    className="
                      flex
                      items-center
                      justify-center
                      w-7
                      h-7
                      rounded-lg
                      text-[#94A3B8]
                      hover:bg-white/10
                      hover:text-white
                      transition-colors
                    "
                  >
                    <MoreVertical className="w-4 h-4" />
                  </button>

                  {/* GRID ACTION MENU */}
{isMenuOpen && (
  <div
    className="
      absolute
      right-0
      bottom-9
      w-40
      bg-[#1E1B4B]
      border border-white/10
      rounded-xl
      shadow-2xl
      py-1.5
      z-[100]
    "
  >
    {menuActions.map(({ icon: ActionIcon, label }) => (
      <button
        type="button"
        key={label}
        onClick={() => {
          if (label === "Open") {
            handleOpen(file);
            return;
          }

          if (label === "Rename") {
            handleRename(file);
            return;
          }

          if (label === "Download") {
            handleDownload(file);
            return;
          }

          if (label === "Share") {
            setOpenMenuId(null);
            alert("Share feature coming next");
            return;
          }
        }}
        className="
          flex
          items-center
          gap-2.5
          w-full
          px-3.5
          py-2
          text-xs
          text-white
          hover:bg-white/5
        "
      >
        <ActionIcon className="w-3.5 h-3.5" />
        {label}
      </button>
    ))}

    {/* STAR */}
    <button
      type="button"
      onClick={() => {
        toggleStar(file.id);
        setOpenMenuId(null);
      }}
      className="
        flex
        items-center
        gap-2.5
        w-full
        px-3.5
        py-2
        text-xs
        text-white
        hover:bg-white/5
      "
    >
      <Star className="w-3.5 h-3.5" />

      {file.starred ? "Unstar" : "Star"}
    </button>

    <div className="my-1 border-t border-white/10" />

    {/* DELETE */}
    <button
      type="button"
      onClick={() => handleDelete(file)}
      className="
        flex
        items-center
        gap-2.5
        w-full
        px-3.5
        py-2
        text-xs
        text-red-400
        hover:bg-white/5
      "
    >
      <Trash2 className="w-3.5 h-3.5" />

      Delete
    </button>
  </div>
)}
                </div>

                {/* FILE ICON */}
                <div className="relative w-fit mb-4">
                  <span
                    className={`
                      flex
                      items-center
                      justify-center
                      w-14
                      h-14
                      rounded-xl
                      ${style.bg}
                    `}
                  >
                    <span className="text-xs font-bold text-white">
                      {style.label}
                    </span>
                  </span>

                  {/* STAR BADGE */}
                  {file.starred && (
                    <button
                      type="button"
                      onClick={() => toggleStar(file.id)}
                      aria-label="Unstar file"
                      className="
                        absolute
                        -top-1.5
                        -right-1.5
                        flex
                        items-center
                        justify-center
                        w-6
                        h-6
                        rounded-full
                        bg-[#8B5CF6]
                        border-2
                        border-[#1E1B4B]
                      "
                    >
                      <Star className="w-3 h-3 fill-white text-white" />
                    </button>
                  )}

                  {/* SHARED BADGE */}
                  {file.shared && !file.starred && (
                    <span
                      className="
                          absolute
                          -top-1.5
                          -right-1.5
                          flex
                          items-center
                          justify-center
                          w-6
                          h-6
                          rounded-full
                          bg-[#22C55E]
                          border-2
                          border-[#1E1B4B]
                        "
                    >
                      <Share2 className="w-3 h-3 text-white" />
                    </span>
                  )}
                </div>

                {/* NAME */}
{renameFileData?.id === file.id ? (
  <div className="flex flex-col gap-2 mb-2">
    
    <input
      type="text"
      value={renameValue}
      onChange={(e) => setRenameValue(e.target.value)}
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          handleRenameSave();
        }

        if (e.key === "Escape") {
          setRenameFileData(null);
          setRenameValue("");
        }
      }}
      autoFocus
      className="
        w-full
        bg-white/5
        border
        border-[#8B5CF6]
        rounded-lg
        px-2.5
        py-1.5
        text-sm
        text-white
        outline-none
      "
    />

    <div className="flex items-center gap-2">
      
      {/* SAVE */}
      <button
        type="button"
        onClick={handleRenameSave}
        disabled={renameLoading || !renameValue.trim()}
        className="
          px-2.5
          py-1.5
          rounded-lg
          bg-[#8B5CF6]
          text-white
          text-xs
          disabled:opacity-40
        "
      >
        {renameLoading ? "Saving..." : "Save"}
      </button>

      {/* CANCEL */}
      <button
        type="button"
        onClick={() => {
          setRenameFileData(null);
          setRenameValue("");
        }}
        disabled={renameLoading}
        className="
          px-2.5
          py-1.5
          rounded-lg
          bg-white/10
          hover:bg-white/15
          text-white
          text-xs
          disabled:opacity-40
        "
      >
        Cancel
      </button>

    </div>

  </div>
) : (
  <h3
    className="
      text-base
      font-semibold
      text-white
      truncate
      mb-0.5
    "
    title={file.name}
  >
    {file.name}
  </h3>
)}
                {/* TYPE + SIZE */}
                <p className="text-sm text-[#94A3B8] mb-2">
                  {file.type} • {file.size}
                </p>

                {/* DATE */}
                <p className="flex items-center gap-1.5 text-xs text-[#94A3B8]">
                  <Clock className="w-3.5 h-3.5 shrink-0" />

                  <span className="truncate">Updated {file.modified}</span>
                </p>
              </div>
            );
          })}
        </div>
      )}

      </>
      )}
    </div>

    {previewFile && (
  <FilePreview
    file={previewFile}
    onClose={() => setPreviewFile(null)}
  />
)}
    </>
  );
}
