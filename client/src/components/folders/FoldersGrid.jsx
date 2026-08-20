import React, { useEffect, useRef, useState } from "react";
import {
  Folder,
  Star,
  Share2,
  Clock,
  MoreVertical,
  ChevronDown,
  LayoutGrid,
  List,
  ExternalLink,
  Edit3,
  Trash2,
} from "lucide-react";

const Initialfolders = [
  {
    name: "Semester 4 Notes",
    count: 18,
    updated: "2 hours ago",
    badge: "star",
  },
  {
    name: "Data Structures",
    count: 12,
    updated: "yesterday",
    badge: null,
  },
  {
    name: "Projects",
    count: 6,
    updated: "2 days ago",
    badge: "share",
  },
  {
    name: "Placements",
    count: 8,
    updated: "3 days ago",
    badge: "star",
  },
  {
    name: "Resources",
    count: 10,
    updated: "5 days ago",
    badge: null,
  },
  {
    name: "Operating System",
    count: 14,
    updated: "1 week ago",
    badge: "share",
  },
  {
    name: "DBMS",
    count: 9,
    updated: "1 week ago",
    badge: "star",
  },
  {
    name: "Aptitude",
    count: 7,
    updated: "1 week ago",
    badge: null,
  },
  {
    name: "Web Development",
    count: 11,
    updated: "2 weeks ago",
    badge: "share",
  },
  {
    name: "Others",
    count: 5,
    updated: "2 weeks ago",
    badge: null,
  },
];

const VIEW_MODE_KEY = "studentvault-folders-view";
const SORT_BY_KEY = "studentvault-folders-sort";

export default function FoldersGrid() {
  // --------------------------------------------------
  // View mode
  // Default = LIST
  // Persisted in localStorage
  // --------------------------------------------------
  const [viewMode, setViewMode] = useState(() => {
    return localStorage.getItem(VIEW_MODE_KEY) || "list";
  });

  // --------------------------------------------------
  // Sort
  // Default = NAME
  // Persisted in localStorage
  // --------------------------------------------------
  const [sortBy, setSortBy] = useState(() => {
    return localStorage.getItem(SORT_BY_KEY) || "name";
  });

 const [folders, setFolders] = useState(Initialfolders);
const [openMenu, setOpenMenu] = useState(null);

  const menuRef = useRef(null);

  // --------------------------------------------------
  // Save view mode
  // --------------------------------------------------
  useEffect(() => {
    localStorage.setItem(VIEW_MODE_KEY, viewMode);
  }, [viewMode]);

  // --------------------------------------------------
  // Save sort option
  // --------------------------------------------------
  useEffect(() => {
    localStorage.setItem(SORT_BY_KEY, sortBy);
  }, [sortBy]);

  // --------------------------------------------------
  // Close dropdown when clicking outside
  // --------------------------------------------------
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target)
      ) {
        setOpenMenu(null);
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

  // --------------------------------------------------
  // Sort folders
  // --------------------------------------------------
  const sortedFolders = [...folders].sort((a, b) => {
    if (sortBy === "name") {
      return a.name.localeCompare(b.name);
    }

    // Current dummy data is already arranged
    // from newest -> oldest.
    // Backend date sorting will replace this later.
    if (sortBy === "date") {
      return folders.indexOf(a) - folders.indexOf(b);
    }

    return 0;
  });

  // --------------------------------------------------
  // Folder menu
  // --------------------------------------------------
  const handleFolderMenu = (folderName) => {
    setOpenMenu(
      openMenu === folderName
        ? null
        : folderName
    );
  };

  const handleDelete = (folderName) => {
  setFolders((prev) =>
    prev.filter((folder) => folder.name !== folderName)
  );

  setOpenMenu(null);
};

  return (
    <div className="w-full bg-[#1E1B4B]/60 border border-white/10 rounded-[20px] p-4 sm:p-6">

      {/* ==================================================
          HEADER
      ================================================== */}
      <div className="flex flex-col gap-4 mb-6 sm:flex-row sm:items-center sm:justify-between">

        <h2 className="text-lg font-semibold text-white">
          My Folders
        </h2>

        <div className="flex items-center justify-between sm:justify-end gap-2">

          {/* ==================================================
              SORT
          ================================================== */}
          <div
            ref={
              openMenu === "sort"
                ? menuRef
                : null
            }
            className="relative"
          >

            <div className="flex items-center gap-2">

              {/* Sort by text - WHITE */}
              <span className="hidden sm:inline text-sm text-white font-medium">
                Sort by:
              </span>

              <button
                type="button"
                onClick={() =>
                  setOpenMenu(
                    openMenu === "sort"
                      ? null
                      : "sort"
                  )
                }
                className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-sm text-white px-3 py-2 rounded-xl transition-colors whitespace-nowrap"
              >
                <span>
                  {sortBy === "name"
                    ? "Name"
                    : "Date Modified"}
                </span>

                <ChevronDown
                  className={`w-3.5 h-3.5 text-white transition-transform ${
                    openMenu === "sort"
                      ? "rotate-180"
                      : ""
                  }`}
                />
              </button>
            </div>

            {/* ==================================================
                SORT DROPDOWN
                Mobile safe position
            ================================================== */}
            {openMenu === "sort" && (
              <div className="absolute left-0 sm:left-auto sm:right-0 top-11 w-44 max-w-[calc(100vw-2rem)] bg-[#1E1B4B] border border-white/10 rounded-xl shadow-xl p-1.5 z-50">

                {/* Name */}
                <button
                  type="button"
                  onClick={() => {
                    setSortBy("name");
                    setOpenMenu(null);
                  }}
                  className={`flex items-center justify-between w-full px-3 py-2.5 rounded-lg text-sm transition-colors ${
                    sortBy === "name"
                      ? "bg-[#8B5CF6]/15 text-[#c7b3f9]"
                      : "text-white hover:bg-white/5"
                  }`}
                >
                  <span>Name</span>

                  {sortBy === "name" && (
                    <span className="text-xs text-[#94A3B8]">
                      A–Z
                    </span>
                  )}
                </button>

                {/* Date */}
                <button
                  type="button"
                  onClick={() => {
                    setSortBy("date");
                    setOpenMenu(null);
                  }}
                  className={`flex items-center justify-between w-full px-3 py-2.5 rounded-lg text-sm transition-colors ${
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

          {/* ==================================================
              VIEW TOGGLE
              LIST FIRST
              ================================================== */}
          <div className="flex items-center gap-1 bg-white/5 border border-white/10 rounded-xl p-1">

            {/* LIST */}
            <button
              type="button"
              onClick={() => setViewMode("list")}
              aria-label="List view"
              aria-pressed={
                viewMode === "list"
              }
              className={`flex items-center justify-center w-8 h-8 rounded-lg transition-colors ${
                viewMode === "list"
                  ? "bg-[#8B5CF6] text-white"
                  : "text-[#94A3B8] hover:text-white"
              }`}
            >
              <List className="w-4 h-4" />
            </button>

            {/* GRID */}
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-label="Grid view"
              aria-pressed={
                viewMode === "grid"
              }
              className={`flex items-center justify-center w-8 h-8 rounded-lg transition-colors ${
                viewMode === "grid"
                  ? "bg-[#8B5CF6] text-white"
                  : "text-[#94A3B8] hover:text-white"
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>

          </div>
        </div>
      </div>


      {/* ==================================================
          LIST VIEW
      ================================================== */}
      {viewMode === "list" && (
        <div className="space-y-2">

          {sortedFolders.length === 0 ? (
  <div className="flex flex-col items-center justify-center py-16 text-center">
    <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-[#8B5CF6]/15 mb-4">
      <Folder className="w-7 h-7 text-[#8B5CF6]" />
    </div>

    <h3 className="text-base font-semibold text-white">
      No folders
    </h3>

    <p className="mt-1 text-sm text-[#94A3B8]">
      Your folders will appear here.
    </p>
  </div>
) : (
  sortedFolders.map((folder) => {
            const isMenuOpen =
              openMenu === folder.name;

            return (
              <div
                key={folder.name}
                className="group relative flex items-center gap-3 sm:gap-4 bg-white/5 hover:bg-white/[0.08] border border-white/10 hover:border-[#8B5CF6]/40 rounded-xl px-3 sm:px-4 py-3 transition-all duration-200"
              >

                {/* Folder icon */}
                <div className="relative shrink-0">

                  <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#8B5CF6]/20">
                    <Folder
                      className="w-5 h-5 text-[#8B5CF6]"
                      fill="#8B5CF6"
                    />
                  </div>

                  {folder.badge === "star" && (
                    <span className="absolute -top-1 -right-1 flex items-center justify-center w-5 h-5 rounded-full bg-[#8B5CF6] border-2 border-[#1E1B4B]">
                      <Star className="w-2.5 h-2.5 fill-white text-white" />
                    </span>
                  )}

                  {folder.badge === "share" && (
                    <span className="absolute -top-1 -right-1 flex items-center justify-center w-5 h-5 rounded-full bg-[#22C55E] border-2 border-[#1E1B4B]">
                      <Share2 className="w-2.5 h-2.5 text-white" />
                    </span>
                  )}

                </div>

                {/* Folder name */}
                <div className="min-w-0 flex-1">
                  <h3
                    className="text-sm font-semibold text-white truncate"
                    title={folder.name}
                  >
                    {folder.name}
                  </h3>

                  <p className="text-xs text-[#94A3B8] mt-0.5">
                    {folder.count} files
                  </p>
                </div>

                {/* Updated */}
                <div className="hidden sm:flex items-center gap-1.5 text-xs text-[#94A3B8] shrink-0">
                  <Clock className="w-3.5 h-3.5" />
                  <span>
                    Updated {folder.updated}
                  </span>
                </div>

                {/* Three dot */}
                <div
                  ref={
                    isMenuOpen
                      ? menuRef
                      : null
                  }
                  className="relative shrink-0"
                >

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleFolderMenu(
                        folder.name
                      );
                    }}
                    aria-label={`More actions for ${folder.name}`}
                    aria-expanded={
                      isMenuOpen
                    }
                    className="flex items-center justify-center w-8 h-8 rounded-lg text-[#94A3B8] hover:bg-white/10 hover:text-white transition-colors"
                  >
                    <MoreVertical className="w-4 h-4" />
                  </button>

                  {isMenuOpen && (
                    <div className="absolute right-0 top-9 w-36 bg-[#1E1B4B] border border-white/10 rounded-xl shadow-xl py-1.5 z-50">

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
                        onClick={() => handleDelete(folder.name)}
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
            
          })
        )}
        

        </div>
        
      )}
      


      {/* ==================================================
          GRID VIEW
      ================================================== */}
      {viewMode === "grid" && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">

          {sortedFolders.length === 0 ? (
  <div className="col-span-full flex flex-col items-center justify-center py-16 text-center">
    <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-[#8B5CF6]/15 mb-4">
      <Folder className="w-7 h-7 text-[#8B5CF6]" />
    </div>

    <h3 className="text-base font-semibold text-white">
      No folders
    </h3>

    <p className="mt-1 text-sm text-[#94A3B8]">
      Your folders will appear here.
    </p>
  </div>
) : (
  sortedFolders.map((folder) => {

            const isMenuOpen =
              openMenu === folder.name;

            return (
              <div
                key={folder.name}
                className="group relative bg-white/5 hover:bg-white/[0.08] border border-white/10 hover:border-[#8B5CF6]/40 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1"
              >

                {/* Three dot */}
                <div
                  ref={
                    isMenuOpen
                      ? menuRef
                      : null
                  }
                  className="absolute top-4 right-4"
                >

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleFolderMenu(
                        folder.name
                      );
                    }}
                    aria-label={`More actions for ${folder.name}`}
                    aria-expanded={
                      isMenuOpen
                    }
                    className="flex items-center justify-center w-7 h-7 rounded-lg text-[#94A3B8] hover:bg-white/10 hover:text-white transition-colors"
                  >
                    <MoreVertical className="w-4 h-4" />
                  </button>

                  {isMenuOpen && (
                    <div className="absolute right-0 top-8 w-36 bg-[#1E1B4B] border border-white/10 rounded-xl shadow-xl py-1.5 z-50">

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
                        onClick={() => handleDelete(folder.name)}
                        className="flex items-center gap-2.5 w-full px-3.5 py-2 text-xs text-red-400 hover:bg-white/5"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Delete
                      </button>

                    </div>
                  )}

                </div>


                {/* Folder icon */}
                <div className="relative w-fit mb-4">

                  <Folder
                    className="w-16 h-16 text-[#8B5CF6] drop-shadow-[0_10px_20px_rgba(139,92,246,0.35)]"
                    fill="#8B5CF6"
                    strokeWidth={1.5}
                  />

                  {folder.badge === "star" && (
                    <span className="absolute -top-1 -right-1 flex items-center justify-center w-6 h-6 rounded-full bg-[#8B5CF6] border-2 border-[#1E1B4B]">
                      <Star className="w-3 h-3 fill-white text-white" />
                    </span>
                  )}

                  {folder.badge === "share" && (
                    <span className="absolute -top-1 -right-1 flex items-center justify-center w-6 h-6 rounded-full bg-[#22C55E] border-2 border-[#1E1B4B]">
                      <Share2 className="w-3 h-3 text-white" />
                    </span>
                  )}

                </div>


                {/* Folder details */}
                <h3
                  className="text-base font-semibold text-white truncate mb-0.5"
                  title={folder.name}
                >
                  {folder.name}
                </h3>

                <p className="text-sm text-[#94A3B8] mb-2">
                  {folder.count} files
                </p>

                <p className="flex items-center gap-1.5 text-xs text-[#94A3B8]">
                  <Clock className="w-3.5 h-3.5" />
                  Updated {folder.updated}
                </p>

              </div>
            );
          }))}

        </div>
      )}
      

    </div>
  );
}