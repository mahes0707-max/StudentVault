import React, { useEffect, useRef, useState } from "react";
import {
  Star,
  Clock,
  MoreVertical,
  ChevronDown,
  LayoutGrid,
  List,
  ExternalLink,
  Edit3,
  Download,
  Share2,
  Trash2,
} from "lucide-react";

const fileTypeColors = {
  PDF: "text-red-400",
  DOCX: "text-blue-400",
  PPTX: "text-orange-400",
  XLSX: "text-green-400",
  ZIP: "text-[#8B5CF6]",
};

const initialFiles = [
  {
    id: 1,
    name: "Data Structures Notes.pdf",
    type: "PDF",
    size: "2.4 MB",
    modified: "2 hours ago",
    starred: true,
    shared: true,
  },
  {
    id: 2,
    name: "Operating System Notes.docx",
    type: "DOCX",
    size: "1.8 MB",
    modified: "Yesterday",
    starred: false,
    shared: false,
  },
  {
    id: 3,
    name: "DBMS Important Questions.pptx",
    type: "PPTX",
    size: "3.2 MB",
    modified: "2 days ago",
    starred: true,
    shared: true,
  },
  {
    id: 4,
    name: "Discrete Mathematics Formula.xlsx",
    type: "XLSX",
    size: "1.2 MB",
    modified: "3 days ago",
    starred: false,
    shared: false,
  },
  {
    id: 5,
    name: "Web Development Resources.zip",
    type: "ZIP",
    size: "24.5 MB",
    modified: "5 days ago",
    starred: false,
    shared: true,
  },
];

function SuperFileIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      strokeWidth={1.7}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 2.5h8.5L19 7v13.5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-17a1 1 0 0 1 1-1Z" />
      <path d="M14.5 2.5V7H19" />
      <path d="M8 12.5h8" />
      <path d="M8 16h5.5" />
    </svg>
  );
}

const VIEW_MODE_KEY = "studentvault-files-view";
const SORT_BY_KEY = "studentvault-files-sort";

export default function FilesGrid({ viewMode, onViewChange }) {
  const [files, setFiles] = useState(initialFiles);

  const [openMenu, setOpenMenu] = useState(null);

  const [sortOpen, setSortOpen] = useState(false);

  // ---------------------------------------------
  // Persisted sort
  // ---------------------------------------------
  const [sortBy, setSortBy] = useState(() => {
    return localStorage.getItem(SORT_BY_KEY) || "name";
  });

  // ---------------------------------------------
  // Persisted view
  // If parent doesn't provide a value,
  // use localStorage.
  // ---------------------------------------------
  const savedView =
    localStorage.getItem(VIEW_MODE_KEY) || "list";

  const currentView =
    viewMode || savedView;

  const menuRef = useRef(null);

  // ---------------------------------------------
  // Save view whenever it changes
  // ---------------------------------------------
  useEffect(() => {
    localStorage.setItem(
      VIEW_MODE_KEY,
      currentView
    );
  }, [currentView]);

  // ---------------------------------------------
  // Save sort whenever it changes
  // ---------------------------------------------
  useEffect(() => {
    localStorage.setItem(
      SORT_BY_KEY,
      sortBy
    );
  }, [sortBy]);

  // ---------------------------------------------
  // Close every menu when clicking outside
  // ---------------------------------------------
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target)
      ) {
        setOpenMenu(null);
        setSortOpen(false);
      }
    };

    document.addEventListener(
      "mousedown",
      handleOutsideClick
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleOutsideClick
      );
    };
  }, []);

  // ---------------------------------------------
  // Star / Unstar
  // ---------------------------------------------
  const toggleStar = (id) => {
    setFiles((prev) =>
      prev.map((file) =>
        file.id === id
          ? {
              ...file,
              starred: !file.starred,
            }
          : file
      )
    );
  };

  // ---------------------------------------------
  // Sort files
  // ---------------------------------------------
  const sortedFiles = [...files].sort((a, b) => {
    if (sortBy === "name") {
      return a.name.localeCompare(b.name);
    }

    if (sortBy === "date") {
      return a.id - b.id;
    }

    return 0;
  });

  // ---------------------------------------------
  // Change view
  // ---------------------------------------------
  const changeView = (mode) => {
    localStorage.setItem(
      VIEW_MODE_KEY,
      mode
    );

    if (onViewChange) {
      onViewChange(mode);
    }
  };

  return (
    <div
      ref={menuRef}
      className="w-full bg-[#12103a] p-4 sm:p-6 rounded-2xl"
    >
      {/* =================================================
          HEADER
      ================================================= */}
      <div className="flex flex-col gap-4 mb-5 sm:flex-row sm:items-center sm:justify-between">

        <h2 className="text-base font-semibold text-white">
          Files
        </h2>

        <div className="flex items-center justify-between sm:justify-end gap-2">

          {/* =================================================
              SORT
          ================================================= */}
          <div className="relative">

            <button
              type="button"
              onClick={() => {
                setSortOpen((prev) => !prev);
                setOpenMenu(null);
              }}
              className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-sm text-white px-3.5 py-2 rounded-xl transition-colors whitespace-nowrap"
            >
              {/* Sort by - WHITE */}
              <span className="hidden sm:inline text-white font-medium">
                Sort by:
              </span>

              <span className="font-medium text-white">
                {sortBy === "name"
                  ? "Name"
                  : "Date Modified"}
              </span>

              <ChevronDown
                className={`w-3.5 h-3.5 text-white transition-transform ${
                  sortOpen
                    ? "rotate-180"
                    : ""
                }`}
              />
            </button>

            {/* =================================================
                SORT DROPDOWN
            ================================================= */}
            {sortOpen && (
              <div className="absolute left-0 sm:left-auto sm:right-0 top-11 w-44 max-w-[calc(100vw-2rem)] bg-[#1E1B4B] border border-white/10 rounded-xl shadow-xl py-1.5 z-50">

                {/* NAME */}
                <button
                  type="button"
                  onClick={() => {
                    setSortBy("name");
                    setSortOpen(false);
                  }}
                  className={`flex items-center justify-between w-full px-3.5 py-2.5 text-sm rounded-lg transition-colors ${
                    sortBy === "name"
                      ? "bg-[#8B5CF6]/15 text-[#c7b3f9]"
                      : "text-white hover:bg-white/5"
                  }`}
                >
                  <span>Name</span>

                  {sortBy === "name" && (
                    <span className="text-xs text-[#94A3B8]">
                      A-Z
                    </span>
                  )}
                </button>

                {/* DATE */}
                <button
                  type="button"
                  onClick={() => {
                    setSortBy("date");
                    setSortOpen(false);
                  }}
                  className={`flex items-center justify-between w-full px-3.5 py-2.5 text-sm rounded-lg transition-colors ${
                    sortBy === "date"
                      ? "bg-[#8B5CF6]/15 text-[#c7b3f9]"
                      : "text-white hover:bg-white/5"
                  }`}
                >
                  <span>Date Modified</span>

                  {sortBy === "date" && (
                    <span className="text-xs text-[#94A3B8]">
                      Newest
                    </span>
                  )}
                </button>

              </div>
            )}
          </div>

          {/* =================================================
              VIEW TOGGLE
              LIST FIRST
          ================================================= */}
          <div className="flex items-center gap-1 bg-white/5 border border-white/10 rounded-xl p-1">

            {/* LIST */}
            <button
              type="button"
              onClick={() =>
                changeView("list")
              }
              aria-label="List view"
              aria-pressed={
                currentView === "list"
              }
              className={`flex items-center justify-center w-8 h-8 rounded-lg transition-colors ${
                currentView === "list"
                  ? "bg-[#8B5CF6] text-white"
                  : "text-[#94A3B8] hover:text-white"
              }`}
            >
              <List className="w-4 h-4" />
            </button>

            {/* GRID */}
            <button
              type="button"
              onClick={() =>
                changeView("grid")
              }
              aria-label="Grid view"
              aria-pressed={
                currentView === "grid"
              }
              className={`flex items-center justify-center w-8 h-8 rounded-lg transition-colors ${
                currentView === "grid"
                  ? "bg-[#8B5CF6] text-white"
                  : "text-[#94A3B8] hover:text-white"
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>

          </div>
        </div>
      </div>

      {/* =================================================
          LIST VIEW
      ================================================= */}
      {currentView === "list" && (
        <div className="space-y-2">

          {sortedFiles.map((file) => {
            const color =
              fileTypeColors[file.type] ||
              "text-[#8B5CF6]";

            const isMenuOpen =
              openMenu === file.id;

            return (
              <div
                key={file.id}
                className="group relative flex items-center gap-3 sm:gap-4 bg-white/5 hover:bg-white/[0.08] border border-white/10 hover:border-[#8B5CF6]/40 rounded-xl px-3 sm:px-4 py-3 transition-all duration-200"
              >

                {/* FILE ICON */}
                <div className="relative shrink-0">

                  <SuperFileIcon
                    className={`w-11 h-11 ${color}`}
                  />

                  {file.starred && (
                    <button
                      type="button"
                      onClick={() =>
                        toggleStar(file.id)
                      }
                      aria-label="Unstar file"
                      className="absolute -top-1 -right-1 flex items-center justify-center w-5 h-5 rounded-full bg-[#8B5CF6] border-2 border-[#12103a]"
                    >
                      <Star className="w-2.5 h-2.5 fill-white text-white" />
                    </button>
                  )}

                  {file.shared &&
                    !file.starred && (
                      <span className="absolute -top-1 -right-1 flex items-center justify-center w-5 h-5 rounded-full bg-[#22C55E] border-2 border-[#12103a]">
                        <Share2 className="w-2.5 h-2.5 text-white" />
                      </span>
                    )}

                </div>

                {/* NAME */}
                <div className="min-w-0 flex-1">

                  <h3
                    className="text-sm font-semibold text-white truncate"
                    title={file.name}
                  >
                    {file.name}
                  </h3>

                  <p className="text-xs text-[#94A3B8] mt-0.5">
                    {file.type} • {file.size}
                  </p>

                </div>

                {/* UPDATED */}
                <div className="hidden md:flex items-center gap-1.5 text-xs text-[#94A3B8] shrink-0">
                  <Clock className="w-3.5 h-3.5" />

                  <span>
                    Updated {file.modified}
                  </span>
                </div>

                {/* SHARED */}
                {file.shared && (
                  <div className="hidden sm:flex items-center justify-center w-8 h-8 rounded-lg bg-[#8B5CF6]/15 shrink-0">
                    <Share2 className="w-4 h-4 text-[#8B5CF6]" />
                  </div>
                )}

                {/* THREE DOT */}
                <div className="relative shrink-0">

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();

                      setOpenMenu(
                        isMenuOpen
                          ? null
                          : file.id
                      );

                      setSortOpen(false);
                    }}
                    aria-label={`More actions for ${file.name}`}
                    aria-expanded={isMenuOpen}
                    className="flex items-center justify-center w-8 h-8 rounded-lg text-[#94A3B8] hover:bg-white/10 hover:text-white transition-colors"
                  >
                    <MoreVertical className="w-4 h-4" />
                  </button>

                  {isMenuOpen && (
                    <div className="absolute right-0 top-9 w-40 bg-[#1E1B4B] border border-white/10 rounded-xl shadow-xl py-1.5 z-50">

                      <button
                        type="button"
                        onClick={() =>
                          setOpenMenu(null)
                        }
                        className="flex items-center gap-2.5 w-full px-3.5 py-2 text-xs text-white hover:bg-white/5"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Open
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setOpenMenu(null)
                        }
                        className="flex items-center gap-2.5 w-full px-3.5 py-2 text-xs text-white hover:bg-white/5"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        Rename
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setOpenMenu(null)
                        }
                        className="flex items-center gap-2.5 w-full px-3.5 py-2 text-xs text-white hover:bg-white/5"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Download
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setOpenMenu(null)
                        }
                        className="flex items-center gap-2.5 w-full px-3.5 py-2 text-xs text-white hover:bg-white/5"
                      >
                        <Share2 className="w-3.5 h-3.5" />
                        Share
                      </button>

                      <div className="my-1 border-t border-white/10" />

                      <button
                        type="button"
                        onClick={() =>
                          setOpenMenu(null)
                        }
                        className="flex items-center gap-2.5 w-full px-3.5 py-2 text-xs text-red-400 hover:bg-white/5"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Delete
                      </button>

                    </div>
                  )}

                </div>

              </div>
            );
          })}

        </div>
      )}

      {/* =================================================
          GRID VIEW
      ================================================= */}
      {currentView === "grid" && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">

          {sortedFiles.map((file) => {
            const color =
              fileTypeColors[file.type] ||
              "text-[#8B5CF6]";

            const isMenuOpen =
              openMenu === file.id;

            return (
              <div
                key={file.id}
                className="group relative bg-white/5 hover:bg-white/[0.08] border border-white/10 hover:border-[#8B5CF6]/40 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1"
              >

                {/* THREE DOT */}
                <div className="absolute top-4 right-4">

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();

                      setOpenMenu(
                        isMenuOpen
                          ? null
                          : file.id
                      );

                      setSortOpen(false);
                    }}
                    aria-label={`More actions for ${file.name}`}
                    aria-expanded={isMenuOpen}
                    className="flex items-center justify-center w-7 h-7 rounded-lg text-[#94A3B8] hover:bg-white/10 hover:text-white transition-colors"
                  >
                    <MoreVertical className="w-4 h-4" />
                  </button>

                  {isMenuOpen && (
                    <div className="absolute right-0 top-8 w-40 bg-[#1E1B4B] border border-white/10 rounded-xl shadow-xl py-1.5 z-50">

                      <button
                        type="button"
                        onClick={() =>
                          setOpenMenu(null)
                        }
                        className="flex items-center gap-2.5 w-full px-3.5 py-2 text-xs text-white hover:bg-white/5"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Open
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setOpenMenu(null)
                        }
                        className="flex items-center gap-2.5 w-full px-3.5 py-2 text-xs text-white hover:bg-white/5"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        Rename
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setOpenMenu(null)
                        }
                        className="flex items-center gap-2.5 w-full px-3.5 py-2 text-xs text-white hover:bg-white/5"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Download
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setOpenMenu(null)
                        }
                        className="flex items-center gap-2.5 w-full px-3.5 py-2 text-xs text-white hover:bg-white/5"
                      >
                        <Share2 className="w-3.5 h-3.5" />
                        Share
                      </button>

                      <div className="my-1 border-t border-white/10" />

                      <button
                        type="button"
                        onClick={() =>
                          setOpenMenu(null)
                        }
                        className="flex items-center gap-2.5 w-full px-3.5 py-2 text-xs text-red-400 hover:bg-white/5"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Delete
                      </button>

                    </div>
                  )}

                </div>

                {/* FILE ICON */}
                <div className="relative w-fit mb-4">

                  <SuperFileIcon
                    className={`w-14 h-14 ${color}`}
                  />

                  {file.starred && (
                    <button
                      type="button"
                      onClick={() =>
                        toggleStar(file.id)
                      }
                      aria-label="Unstar file"
                      className="absolute -top-1.5 -right-1.5 flex items-center justify-center w-6 h-6 rounded-full bg-[#8B5CF6] border-2 border-[#12103a]"
                    >
                      <Star className="w-3 h-3 fill-white text-white" />
                    </button>
                  )}

                  {file.shared &&
                    !file.starred && (
                      <span className="absolute -top-1.5 -right-1.5 flex items-center justify-center w-6 h-6 rounded-full bg-[#22C55E] border-2 border-[#12103a]">
                        <Share2 className="w-3 h-3 text-white" />
                      </span>
                    )}

                </div>

                {/* NAME */}
                <h3
                  className="text-base font-semibold text-white truncate mb-0.5"
                  title={file.name}
                >
                  {file.name}
                </h3>

                {/* SIZE */}
                <p className="text-sm text-[#94A3B8] mb-2">
                  {file.type} • {file.size}
                </p>

                {/* MODIFIED */}
                <p className="flex items-center gap-1.5 text-xs text-[#94A3B8]">
                  <Clock className="w-3.5 h-3.5 shrink-0" />

                  <span className="truncate">
                    Updated {file.modified}
                  </span>
                </p>

              </div>
            );
          })}

        </div>
      )}

    </div>
  );
}