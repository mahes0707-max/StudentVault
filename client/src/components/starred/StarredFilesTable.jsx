import React, { useEffect, useRef, useState } from "react";
import {
  getStarredFiles,
  toggleStarFile,
  deleteFile,
  downloadFile,
  viewFile,
} from "../../services/fileService";

import {
  Star,
  Eye,
  Download,
  MoreVertical,
  Edit3,
  Share2,
  X,
  Trash2,
  ChevronDown,
  List,
  LayoutGrid,
  Clock,
} from "lucide-react";

const fileTypeStyles = {
  PDF: {
    label: "PDF",
    bg: "bg-red-500",
  },
  DOCX: {
    label: "W",
    bg: "bg-blue-500",
  },
  PPTX: {
    label: "P",
    bg: "bg-orange-500",
  },
  XLSX: {
    label: "X",
    bg: "bg-green-500",
  },
  ZIP: {
    label: "#",
    bg: "bg-[#8B5CF6]",
  },
};



const VIEW_MODE_KEY = "studentvault-starred-view";
const SORT_BY_KEY = "studentvault-starred-sort";

export default function StarredFilesTable() {
  const [files, setFiles] = useState([]);
const [loading, setLoading] = useState(true);

  /* -----------------------------
     VIEW MODE
     Default = LIST
  ----------------------------- */
  const [viewMode, setViewMode] = useState(() => {
    return localStorage.getItem(VIEW_MODE_KEY) || "list";
  });

  /* -----------------------------
     SORT
     Default = DATE STARRED
  ----------------------------- */
  const [sortBy, setSortBy] = useState(() => {
    return localStorage.getItem(SORT_BY_KEY) || "date";
  });

  const [openMenuId, setOpenMenuId] = useState(null);

  const [sortOpen, setSortOpen] = useState(false);

  const containerRef = useRef(null);

  const [menuPosition, setMenuPosition] = useState({
  top: 0,
  left: 0,
});

  /* -----------------------------
     Persist view
  ----------------------------- */
  useEffect(() => {
    localStorage.setItem(VIEW_MODE_KEY, viewMode);
  }, [viewMode]);

  /* -----------------------------
     Persist sort
  ----------------------------- */
  useEffect(() => {
    localStorage.setItem(SORT_BY_KEY, sortBy);
  }, [sortBy]);

  /* -----------------------------
     Outside click
  ----------------------------- */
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


  // ==========================================
// DELETE FILE
// ==========================================
const handleDeleteFile = async (file) => {
  try {
    const fileId = file.id || file._id;

    await deleteFile(fileId);

    // UI-la immediately remove
    setFiles((prevFiles) =>
      prevFiles.filter(
        (item) =>
          (item.id || item._id) !== fileId
      )
    );

    setOpenMenuId(null);

  } catch (error) {
    console.error(
      "Failed to delete file:",
      error.response?.data || error.message
    );
  }
};


// ==========================================
// VIEW FILE
// ==========================================
const handleViewFile = async (id) => {
  try {
    const blob = await viewFile(id);

    const fileUrl = URL.createObjectURL(blob);

    window.open(
      fileUrl,
      "_blank",
      "noopener,noreferrer"
    );

    setTimeout(() => {
      URL.revokeObjectURL(fileUrl);
    }, 60000);

    setOpenMenuId(null);

  } catch (error) {
    console.error(
      "Failed to view file:",
      error.response?.data || error.message
    );
  }
};

// ==========================================
// DOWNLOAD FILE
// ==========================================
const handleDownloadFile = async (file) => {
  try {
    const blob = await downloadFile(file._id);

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = file.name;

    document.body.appendChild(link);

    link.click();

    link.remove();

    URL.revokeObjectURL(url);

    setOpenMenuId(null);

  } catch (error) {
    console.error(
      "Failed to download file:",
      error.response?.data || error.message
    );
  }
};


  // ==========================================
// GET REAL STARRED FILES
// ==========================================
const fetchStarredFiles = async () => {
  try {
    setLoading(true);

    const data = await getStarredFiles();

    setFiles(data.files || []);

  } catch (error) {
    console.error(
      "Failed to fetch starred files:",
      error.response?.data || error.message
    );

  } finally {
    setLoading(false);
  }
};


useEffect(() => {
  fetchStarredFiles();
}, []);


// ==========================================
// GET FILE TYPE FROM FILE NAME
// ==========================================
const getFileType = (file) => {
  if (!file?.name) return "FILE";

  const extension = file.name
    .split(".")
    .pop()
    ?.toUpperCase();

  return extension || "FILE";
};


// ==========================================
// FORMAT FILE SIZE
// ==========================================
const formatFileSize = (bytes = 0) => {
  if (!bytes) return "0 Bytes";

  const units = ["Bytes", "KB", "MB", "GB"];

  const index = Math.floor(
    Math.log(bytes) / Math.log(1024)
  );

  return `${(
    bytes / Math.pow(1024, index)
  ).toFixed(index === 0 ? 0 : 1)} ${units[index]}`;
};


// ==========================================
// FORMAT STARRED DATE
// ==========================================
const formatStarredDate = (date) => {
  if (!date) return "";

  const now = new Date();
  const fileDate = new Date(date);

  const diff = now - fileDate;

  const minutes = Math.floor(
    diff / (1000 * 60)
  );

  const hours = Math.floor(
    diff / (1000 * 60 * 60)
  );

  const days = Math.floor(
    diff / (1000 * 60 * 60 * 24)
  );

  if (minutes < 1) {
    return "Just now";
  }

  if (minutes < 60) {
    return `${minutes} minutes ago`;
  }

  if (hours < 24) {
    return `${hours} hours ago`;
  }

  if (days === 1) {
    return "Yesterday";
  }

  return `${days} days ago`;
};



  // ==========================================
// REMOVE FROM STARRED
// ==========================================
const removeFromStarred = async (id) => {
  try {
    await toggleStarFile(id);

    setFiles((prev) =>
      prev.filter((file) => file._id !== id)
    );

    setOpenMenuId(null);

  } catch (error) {
    console.error(
      "Failed to remove from starred:",
      error.response?.data || error.message
    );
  }
};

  /* -----------------------------
     Sorting
  ----------------------------- */
  const sortedFiles = [...files].sort((a, b) => {
  if (sortBy === "name") {
    return a.name.localeCompare(b.name);
  }

  if (sortBy === "date") {
    return (
      new Date(b.updatedAt) -
      new Date(a.updatedAt)
    );
  }

  return 0;
});




  return (
    <div
      ref={containerRef}
      className="
        w-full
        bg-[#1E1B4B]/60
        border
        border-white/10
        rounded-[20px]
        p-4
        sm:p-6
      "
    >
      {/* =========================================
          HEADER
      ========================================= */}
      <div
        className="
        flex
        flex-col
        gap-4
        mb-5
        sm:flex-row
        sm:items-center
        sm:justify-between
      "
      >
        <h2
          className="
          text-base
          font-semibold
          text-white
        "
        >
          Starred Files
        </h2>

        <div
          className="
          flex
          items-center
          justify-between
          sm:justify-end
          gap-2
        "
        >
          {/* =====================================
              SORT
          ===================================== */}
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
              <span
                className="
                text-white
                font-medium
              "
              >
                Sort by:
              </span>

              <span
                className="
                text-white
                font-medium
              "
              >
                {sortBy === "date" ? "Date Starred" : "Name"}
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

            {/* SORT DROPDOWN */}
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
                  <span>Date Starred</span>

                  {sortBy === "date" && (
                    <span
                      className="
                      text-xs
                      text-[#94A3B8]
                    "
                    >
                      Newest
                    </span>
                  )}
                </button>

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
                    <span
                      className="
                      text-xs
                      text-[#94A3B8]
                    "
                    >
                      A-Z
                    </span>
                  )}
                </button>
              </div>
            )}
          </div>

          {/* =====================================
              VIEW TOGGLE
              LIST FIRST
          ===================================== */}
          <div
            className="
            flex
            items-center
            gap-1
            bg-white/5
            border
            border-white/10
            rounded-xl
            p-1
          "
          >
            {/* LIST */}
            <button
              type="button"
              onClick={() => setViewMode("list")}
              aria-label="List view"
              aria-pressed={viewMode === "list"}
              className={`
                flex
                items-center
                justify-center
                w-8
                h-8
                rounded-lg
                transition-colors
                ${
                  viewMode === "list"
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
              onClick={() => setViewMode("grid")}
              aria-label="Grid view"
              aria-pressed={viewMode === "grid"}
              className={`
                flex
                items-center
                justify-center
                w-8
                h-8
                rounded-lg
                transition-colors
                ${
                  viewMode === "grid"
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

      {/* =========================================
          EMPTY STATE
      ========================================= */}
      {sortedFiles.length === 0 && (
        <div
          className="
          flex
          flex-col
          items-center
          justify-center
          py-16
          text-center
        "
        >
          <div
            className="
            flex
            items-center
            justify-center
            w-16
            h-16
            rounded-2xl
            bg-[#8B5CF6]/15
            mb-4
          "
          >
            <Star
              className="
                w-7
                h-7
                text-[#8B5CF6]
              "
            />
          </div>

          <h3
            className="
            text-base
            font-semibold
            text-white
          "
          >
            No starred files
          </h3>

          <p
            className="
            mt-1
            text-sm
            text-[#94A3B8]
          "
          >
            Files you star will appear here.
          </p>
        </div>
      )}

      {/* =========================================
          LIST VIEW
      ========================================= */}
      {viewMode === "list" && sortedFiles.length > 0 && (
        <div
          className="
            overflow-x-auto
            -mx-2
          "
        >
          <table
            className="
              w-full
              min-w-[720px]
              text-left
            "
          >
            <thead>
              <tr
                className="
                  text-xs
                  text-[#94A3B8]
                  uppercase
                  tracking-wide
                "
              >
                <th
                  className="
                    font-medium
                    px-2
                    pb-3
                  "
                >
                  Name
                </th>

                <th
                  className="
                    font-medium
                    px-2
                    pb-3
                  "
                >
                  Type
                </th>

                <th
                  className="
                    font-medium
                    px-2
                    pb-3
                  "
                >
                  Size
                </th>

                <th
                  className="
                    font-medium
                    px-2
                    pb-3
                  "
                >
                  Starred on
                </th>

                <th
                  className="
                    font-medium
                    px-2
                    pb-3
                    text-right
                  "
                >
                  Actions
                </th>
              </tr>
            </thead>

            <tbody
              className="
                divide-y
                divide-white/5
              "
            >
              {sortedFiles.map((file) => {
                const fileType = getFileType(file);

                const style =
                  fileTypeStyles[fileType] || {
                    label: fileType,
                    bg: "bg-slate-500",
                  };

                const isMenuOpen = openMenuId === file._id;

                return (
                  <tr
                    key={file._id}
                    className="
                        group
                        hover:bg-white/[0.03]
                        transition-colors
                      "
                  >
                    {/* NAME */}
                    <td
                      className="
                        px-2
                        py-3.5
                      "
                    >
                      <div
                        className="
                          flex
                          items-center
                          gap-3
                        "
                      >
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
                          <span
                            className="
                              text-[10px]
                              font-bold
                              text-white
                              tracking-tight
                            "
                          >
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
                            max-w-[200px]
                            sm:max-w-none
                          "
                        >
                          {file.name}

                          <Star
                            className="
                              w-3.5
                              h-3.5
                              fill-[#F59E0B]
                              text-[#F59E0B]
                              shrink-0
                            "
                          />
                        </span>
                      </div>
                    </td>

                    {/* TYPE */}
                    <td
                      className="
                        px-2
                        py-3.5
                        text-sm
                        text-[#94A3B8]
                      "
                    >
                      {getFileType(file)}
                    </td>

                    {/* SIZE */}
                    <td
                      className="
                        px-2
                        py-3.5
                        text-sm
                        text-[#94A3B8]
                      "
                    >
                      {formatFileSize(file.fileSize)}
                    </td>

                    {/* STARRED */}
                    <td
                      className="
                        px-2
                        py-3.5
                        text-sm
                        text-[#94A3B8]
                      "
                    >
                      {formatStarredDate(file.updatedAt)}
                    </td>

                    {/* ACTIONS */}
                    <td
                      className="
                        px-2
                        py-3.5
                      "
                    >
                      <div
                        className="
                          flex
                          items-center
                          justify-end
                          gap-1
                        "
                      >
                        {/* PREVIEW */}
                        <button
                          type="button"
                          onClick={() =>
                          handleViewFile(file._id)
                        }
                          aria-label={`Preview ${file.name}`}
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
                        >
                          <Eye className="w-4 h-4" />
                        </button>

                        {/* DOWNLOAD */}
                        <button
                          type="button"
                          onClick={() =>
                          handleDownloadFile(file)
                        }
                          aria-label={`Download ${file.name}`}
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
                        >
                          <Download className="w-4 h-4" />
                        </button>

                        {/* THREE DOT */}
                        <div className="relative">
                          <button
                            type="button"
                            onClick={(event) => {
                              event.stopPropagation();

                              if (isMenuOpen) {
                                setOpenMenuId(null);
                                return;
                              }

                              const rect = event.currentTarget.getBoundingClientRect();

                              setMenuPosition({
                                top: rect.top - 8,
                                left: rect.right - 176,
                              });

                              setOpenMenuId(file._id);
                              setSortOpen(false);
                            }}
                            aria-label="More actions"
                            aria-expanded={isMenuOpen}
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
                          >
                            <MoreVertical className="w-4 h-4" />
                          </button>

                          {isMenuOpen && (
                                  <div
                                    className="
                                      fixed
                                      w-44
                                      bg-[#1E1B4B]
                                      border
                                      border-white/10
                                      rounded-xl
                                      shadow-2xl
                                      py-1.5
                                      z-[100]
                                      -translate-y-full
                                    "
                                    style={{
                                      top: `${menuPosition.top}px`,
                                      left: `${menuPosition.left}px`,
                                    }}
                                  >
                             

                              

                              <button
                                type="button"
                                onClick={() => removeFromStarred(file._id)}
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
                                <X className="w-4 h-4" />
                                Remove from starred
                              </button>

                              <div
                                className="
                                  my-1
                                  border-t
                                  border-white/10
                                "
                              />

                              <button
                                type="button"
                                onClick={() => handleDeleteFile(file)}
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

      {/* =========================================
          GRID VIEW
      ========================================= */}
      {viewMode === "grid" && sortedFiles.length > 0 && (
        <div
          className="
            grid
            grid-cols-2
            sm:grid-cols-3
            lg:grid-cols-5
            gap-5
          "
        >
          {sortedFiles.map((file) => {
            const fileType = getFileType(file);

            const style =
              fileTypeStyles[fileType] || {
                label: fileType,
                bg: "bg-slate-500",
              };

            const isMenuOpen = openMenuId === file._id;

            return (
              <div
                key={file._id}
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
                <div
                  className="
                    absolute
                    top-4
                    right-4
                  "
                >
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();

                      setOpenMenuId(isMenuOpen ? null : file._id);

                      setSortOpen(false);
                    }}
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

                  {isMenuOpen && (
                    <div
                      className="
                        absolute
                        right-0
                        top-8
                        w-44
                        bg-[#1E1B4B]
                        border
                        border-white/10
                        rounded-xl
                        shadow-xl
                        py-1.5
                        z-50
                      "
                    >
                     

                      

                      <button
                        type="button"
                        onClick={() => removeFromStarred(file._id)}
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
                        <X className="w-3.5 h-3.5" />
                        Remove from starred
                      </button>

                      <div
                        className="
                          my-1
                          border-t
                          border-white/10
                        "
                      />

                      <button
                        type="button"
                        onClick={() => handleDeleteFile(file)}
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
                <div
                  className="
                    relative
                    w-fit
                    mb-4
                  "
                >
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
                    <span
                      className="
                        text-xs
                        font-bold
                        text-white
                      "
                    >
                      {style.label}
                    </span>
                  </span>

                  {/* STAR BADGE */}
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
                      bg-[#F59E0B]
                      border-2
                      border-[#1E1B4B]
                    "
                  >
                    <Star
                      className="
                        w-3
                        h-3
                        fill-white
                        text-white
                      "
                    />
                  </span>
                </div>

                {/* FILE NAME */}
                <h3
                  title={file.name}
                  className="
                      text-base
                      font-semibold
                      text-white
                      truncate
                      mb-1
                    "
                >
                  {file.name}
                </h3>

                {/* TYPE + SIZE */}
                <p
                  className="
                    text-sm
                    text-[#94A3B8]
                    mb-2
                  "
                >
                  {getFileType(file)} • {formatFileSize(file.fileSize)}
                </p>

                {/* DATE */}
                <p
                  className="
                    flex
                    items-center
                    gap-1.5
                    text-xs
                    text-[#94A3B8]
                  "
                >
                  <Clock
                    className="
                      w-3.5
                      h-3.5
                      shrink-0"
                  />

                  <span className="truncate">Starred {formatStarredDate(file.updatedAt)}</span>
                </p>

                {/* QUICK ACTIONS */}
                <div
                  className="
                    flex
                    items-center
                    gap-2
                    mt-4
                    pt-3
                    border-t
                    border-white/10
                  "
                >
                  <button
                    type="button"
                    onClick={() =>
                      handleViewFile(file._id)
                    }
                    aria-label={`Preview ${file.name}`}
                    className="
                        flex
                        items-center
                        justify-center
                        flex-1
                        h-8
                        rounded-lg
                        bg-white/5
                        text-[#94A3B8]
                        hover:bg-white/10
                        hover:text-white
                        transition-colors
                      "
                  >
                    <Eye className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                    handleDownloadFile(file)
                  }
                    aria-label={`Download ${file.name}`}
                    className="
                        flex
                        items-center
                        justify-center
                        flex-1
                        h-8
                        rounded-lg
                        bg-white/5
                        text-[#94A3B8]
                        hover:bg-white/10
                        hover:text-white
                        transition-colors
                      "
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
