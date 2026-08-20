import React, { useEffect, useRef, useState } from "react";
import {
  Folder,
  MoreVertical,
  ExternalLink,
  Download,
  Share2,
  Trash2,
  ChevronDown,
  List,
  LayoutGrid,
} from "lucide-react";

const fileTypeStyles = {
  PDF: { label: "PDF", bg: "bg-red-500" },
  DOCX: { label: "W", bg: "bg-blue-500" },
  PPTX: { label: "P", bg: "bg-orange-500" },
  XLSX: { label: "X", bg: "bg-green-500" },
  ZIP: { label: "#", bg: "bg-[#8B5CF6]" },
};

const items = [
  {
    id: 1,
    kind: "file",
    name: "Data Structures Notes.pdf",
    type: "PDF",
    lastOpened: "2 hours ago",
    location: "Semester 4 Notes",
  },
  {
    id: 2,
    kind: "file",
    name: "Operating System Notes.docx",
    type: "DOCX",
    lastOpened: "Yesterday",
    location: "Operating System",
  },
  {
    id: 3,
    kind: "folder",
    name: "Projects",
    type: "Folder",
    lastOpened: "Yesterday",
    location: null,
  },
  {
    id: 4,
    kind: "file",
    name: "DBMS Important Questions.pptx",
    type: "PPTX",
    lastOpened: "2 days ago",
    location: "DBMS",
  },
  {
    id: 5,
    kind: "file",
    name: "Discrete Mathematics Formula.xlsx",
    type: "XLSX",
    lastOpened: "3 days ago",
    location: "Mathematics",
  },
  {
    id: 6,
    kind: "folder",
    name: "Placement Prep",
    type: "Folder",
    lastOpened: "3 days ago",
    location: null,
  },
  {
    id: 7,
    kind: "file",
    name: "Web Development Resources.zip",
    type: "ZIP",
    lastOpened: "5 days ago",
    location: "Resources",
  },
  {
    id: 8,
    kind: "file",
    name: "Aptitude Shortcuts.docx",
    type: "DOCX",
    lastOpened: "5 days ago",
    location: "Aptitude",
  },
];

const tabs = ["All", "Files", "Folders"];

export default function RecentActivityTable() {
  const [activeTab, setActiveTab] = useState("All");
  const [fileItems, setFileItems] = useState(items);
  // Default = LIST
  const [viewMode, setViewMode] = useState("list");

  // Default sort = NAME
  const [sortBy, setSortBy] = useState("name");

  const [openMenuId, setOpenMenuId] = useState(null);
  const [sortOpen, setSortOpen] = useState(false);
  const [menuPosition, setMenuPosition] = useState({
  top: 0,
  left: 0,
});

  const sortRef = useRef(null);

  /*
    Close sort dropdown and action menu
    when clicking anywhere outside.
  */
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        sortRef.current &&
        !sortRef.current.contains(event.target)
      ) {
        setSortOpen(false);
      }

      const menu = document.querySelector(
        `[data-recent-menu="${openMenuId}"]`
      );

      if (
        openMenuId !== null &&
        menu &&
        !menu.contains(event.target)
      ) {
        setOpenMenuId(null);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleOutsideClick
      );
    };
  }, [openMenuId]);

  /*
    Filter ONLY.
    Important:
    activeTab does NOT modify viewMode.
  */
  const filteredItems = fileItems.filter((item) => {
    if (activeTab === "Files") {
      return item.kind === "file";
    }

    if (activeTab === "Folders") {
      return item.kind === "folder";
    }

    return true;
  });


  const handleDelete = (id) => {
  setFileItems((prev) =>
    prev.filter((item) => item.id !== id)
  );

  setOpenMenuId(null);
};
  /*
    Sort filtered items.
    Name = alphabetical
    Date = recently opened first
  */
  const visibleItems = [...filteredItems].sort((a, b) => {
    if (sortBy === "name") {
      return a.name.localeCompare(b.name);
    }

    return getTimeValue(a.lastOpened) - getTimeValue(b.lastOpened);
  });

  /*
    Convert strings like:
    2 hours ago
    Yesterday
    2 days ago
    5 days ago

    into numbers for sorting.
  */
  function getTimeValue(value) {
    const text = value.toLowerCase();

    if (text.includes("hour")) {
      const hours = parseInt(text) || 0;
      return hours;
    }

    if (text.includes("yesterday")) {
      return 24;
    }

    if (text.includes("day")) {
      const days = parseInt(text) || 0;
      return days * 24;
    }

    if (text.includes("week")) {
      const weeks = parseInt(text) || 0;
      return weeks * 7 * 24;
    }

    return 999999;
  }

  const handleSortChange = (value) => {
    setSortBy(value);
    setSortOpen(false);
  };

  return (
    <div className="bg-[#1E1B4B]/60 border border-white/10 rounded-[20px] p-4 sm:p-6">
      {/* ================= HEADER ================= */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
        {/* Tabs */}
       <div className="flex items-center gap-1 border-b border-white/10 w-fit overflow-hidden">
          {tabs.map((tab) => {
            const isActive = activeTab === tab;

            return (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  /*
                    IMPORTANT:
                    Only change activeTab.
                    Do NOT change viewMode.
                  */
                  setActiveTab(tab);
                  setOpenMenuId(null);
                }}
                aria-current={isActive ? "page" : undefined}
                className={`relative px-4 py-2.5 text-sm font-medium rounded-t-lg transition-colors whitespace-nowrap ${
                  isActive
                    ? "text-white bg-[#8B5CF6]/15"
                    : "text-[#94A3B8] hover:text-white"
                }`}
              >
                {tab}

                {isActive && (
                  <span className="absolute left-0 right-0 -bottom-px h-0.5 bg-[#8B5CF6] rounded-full" />
                )}
              </button>
            );
          })}
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between sm:justify-end gap-2">
          {/* Sort */}
          <div
            ref={sortRef}
            className="relative"
          >
            <span className="hidden sm:inline text-sm text-white mr-2">
              Sort by:
            </span>

            <button
              type="button"
              onClick={() => setSortOpen((prev) => !prev)}
              aria-expanded={sortOpen}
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
              {sortBy === "name" ? "Name" : "Date"}

              <ChevronDown
                className={`w-3.5 h-3.5 text-[#94A3B8] transition-transform ${
                  sortOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Sort dropdown */}
            {sortOpen && (
              <div
                className="
                  absolute
                  right-0
                  top-full
                  mt-2
                  w-36
                  max-w-[calc(100vw-2rem)]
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
                  onClick={() => handleSortChange("name")}
                  className={`w-full text-left px-3.5 py-2 text-sm transition-colors ${
                    sortBy === "name"
                      ? "bg-[#8B5CF6]/15 text-white"
                      : "text-[#94A3B8] hover:bg-white/5 hover:text-white"
                  }`}
                >
                  Name
                </button>

                <button
                  type="button"
                  onClick={() => handleSortChange("date")}
                  className={`w-full text-left px-3.5 py-2 text-sm transition-colors ${
                    sortBy === "date"
                      ? "bg-[#8B5CF6]/15 text-white"
                      : "text-[#94A3B8] hover:bg-white/5 hover:text-white"
                  }`}
                >
                  Date
                </button>
              </div>
            )}
          </div>

          {/* View toggle */}
          <div className="flex items-center gap-1 bg-white/5 border border-white/10 rounded-xl p-1 shrink-0">
            {/* LIST FIRST */}
            <button
              type="button"
              onClick={() => setViewMode("list")}
              aria-label="List view"
              aria-pressed={viewMode === "list"}
              className={`flex items-center justify-center w-8 h-8 rounded-lg transition-colors ${
                viewMode === "list"
                  ? "bg-[#8B5CF6] text-white"
                  : "text-[#94A3B8] hover:text-white"
              }`}
            >
              <List className="w-4 h-4" />
            </button>

            {/* GRID SECOND */}
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-label="Grid view"
              aria-pressed={viewMode === "grid"}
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

      {/* ================= LIST VIEW ================= */}
      {viewMode === "list" && (
        <div className="overflow-x-auto -mx-2">
          <table className="w-full min-w-[720px] text-left">
            <thead>
              <tr className="text-xs text-[#94A3B8] uppercase tracking-wide">
                <th className="font-medium px-2 pb-3">
                  Name
                </th>

                <th className="font-medium px-2 pb-3">
                  Type
                </th>

                <th className="font-medium px-2 pb-3">
                  Last opened
                </th>

                <th className="font-medium px-2 pb-3">
                  Location
                </th>

                <th className="font-medium px-2 pb-3 text-right">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-white/5">
              {visibleItems.map((item) => {
                const isFolder = item.kind === "folder";

                const style = !isFolder
                  ? fileTypeStyles[item.type]
                  : null;

                const isMenuOpen =
                  openMenuId === item.id;

                return (
                  <tr
                    key={item.id}
                    className="group hover:bg-white/[0.03] transition-colors"
                  >
                    {/* Name */}
                    <td className="px-2 py-3.5">
                      <div className="flex items-center gap-3">
                        {isFolder ? (
                          <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-[#8B5CF6]/20 shrink-0">
                            <Folder
                              className="w-[18px] h-[18px] text-[#8B5CF6]"
                              fill="#8B5CF6"
                            />
                          </span>
                        ) : (
                          <span
                            className={`flex items-center justify-center w-9 h-9 rounded-lg ${style.bg} shrink-0`}
                          >
                            <span className="text-[10px] font-bold text-white tracking-tight">
                              {style.label}
                            </span>
                          </span>
                        )}

                        <span className="text-sm font-medium text-white truncate max-w-[200px] sm:max-w-none">
                          {item.name}
                        </span>
                      </div>
                    </td>

                    {/* Type */}
                    <td className="px-2 py-3.5 text-sm text-[#94A3B8]">
                      {item.type}
                    </td>

                    {/* Last opened */}
                    <td className="px-2 py-3.5 text-sm text-[#94A3B8]">
                      {item.lastOpened}
                    </td>

                    {/* Location */}
                    <td className="px-2 py-3.5 text-sm text-[#94A3B8]">
                      {item.location ? (
                        <span className="inline-flex items-center gap-1.5">
                          <Folder
                            className="w-3.5 h-3.5 text-[#8B5CF6]"
                            fill="#8B5CF6"
                          />
                          {item.location}
                        </span>
                      ) : (
                        "—"
                      )}
                    </td>

                    {/* Actions */}
                    <td className="px-2 py-3.5">
                      <div className="flex items-center justify-end">
                        <div
                          className="relative"
                          data-recent-menu={item.id}
                        >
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
                            left: rect.right - 160,
                          });

                          setOpenMenuId(item.id);
                          setSortOpen(false);
                        }}
                        aria-label="More actions"
                        aria-expanded={isMenuOpen}
                        className="flex items-center justify-center w-8 h-8 rounded-lg hover:bg-white/10 transition-colors"
                      >
                        <MoreVertical className="w-4 h-4 text-[#94A3B8]" />
                      </button>

                          {isMenuOpen && (
                          <ActionMenu
                            item={item}
                            onClose={() => setOpenMenuId(null)}
                            onDelete={() => handleDelete(item.id)}
                            fixedPosition
                            menuPosition={menuPosition}
                          />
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

      {/* ================= GRID VIEW ================= */}
      {viewMode === "grid" && (
        <div className="grid grid-cols-1 min-[480px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
          {visibleItems.map((item) => {
            const isFolder = item.kind === "folder";

            const style = !isFolder
              ? fileTypeStyles[item.type]
              : null;

            const isMenuOpen =
              openMenuId === item.id;

            return (
              <div
                key={item.id}
                className="
                  group
                  relative
                  bg-white/5
                  hover:bg-white/[0.08]
                  border
                  border-white/10
                  hover:border-[#8B5CF6]/40
                  rounded-2xl
                  p-4
                  transition-all
                  duration-300
                  hover:-translate-y-1
                "
              >
                {/* Top */}
                <div className="flex items-start justify-between mb-4">
                  {isFolder ? (
                    <span className="flex items-center justify-center w-12 h-12 rounded-xl bg-[#8B5CF6]/20">
                      <Folder
                        className="w-6 h-6 text-[#8B5CF6]"
                        fill="#8B5CF6"
                      />
                    </span>
                  ) : (
                    <span
                      className={`flex items-center justify-center w-12 h-12 rounded-xl ${style.bg}`}
                    >
                      <span className="text-xs font-bold text-white">
                        {style.label}
                      </span>
                    </span>
                  )}

                  {/* Menu */}
                  <div
                    className="relative"
                    data-recent-menu={item.id}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setOpenMenuId(
                          isMenuOpen
                            ? null
                            : item.id
                        )
                      }
                      aria-label="More actions"
                      aria-expanded={isMenuOpen}
                      className="flex items-center justify-center w-8 h-8 rounded-lg text-[#94A3B8] hover:bg-white/10 hover:text-white transition-colors"
                    >
                      <MoreVertical className="w-4 h-4" />
                    </button>

                    {isMenuOpen && (
                      <ActionMenu
                      item={item}
                      onClose={() => setOpenMenuId(null)}
                      onDelete={() => handleDelete(item.id)}
                    />
                    )}
                  </div>
                </div>

                {/* Name */}
                <h3 className="text-sm font-semibold text-white truncate">
                  {item.name}
                </h3>

                {/* Type */}
                <p className="mt-1 text-xs text-[#94A3B8]">
                  {item.type}
                </p>

                {/* Last opened */}
                <p className="mt-3 text-xs text-[#94A3B8]">
                  Last opened: {item.lastOpened}
                </p>

                {/* Location */}
                {item.location && (
                  <div className="mt-2 flex items-center gap-1.5 text-xs text-[#94A3B8] truncate">
                    <Folder
                      className="w-3.5 h-3.5 text-[#8B5CF6] shrink-0"
                      fill="#8B5CF6"
                    />

                    <span className="truncate">
                      {item.location}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Empty state */}
      {visibleItems.length === 0 && (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-white/5 mb-3">
            <Folder className="w-6 h-6 text-[#94A3B8]" />
          </div>

          <p className="text-sm font-medium text-white">
            Nothing here yet
          </p>

          <p className="mt-1 text-xs text-[#94A3B8]">
            No items match this filter.
          </p>
        </div>
      )}
    </div>
  );
}

/* =====================================================
   ACTION MENU
===================================================== */

function ActionMenu({
  item,
  onClose,
  onDelete,
  fixedPosition = false,
  menuPosition,
}) {
  const isFolder = item.kind === "folder";

  return (
    <div
  className={`
    ${fixedPosition ? "fixed" : "absolute"}
    ${!fixedPosition ? "right-0 top-9" : ""}
    w-40
    max-w-[calc(100vw-2rem)]
    bg-[#1E1B4B]
    border border-white/10
    rounded-xl
    shadow-2xl
    py-1.5
    z-[100]
  `}
  style={
    fixedPosition
      ? {
          top: `${menuPosition.top}px`,
          left: `${menuPosition.left}px`,
          transform: "translateY(-100%)",
        }
      : undefined
  }
>
  
      <button
        type="button"
        onClick={onClose}
        className="flex items-center gap-2.5 w-full px-3.5 py-2 text-sm text-white hover:bg-white/5"
      >
        <ExternalLink className="w-4 h-4" />
        Open
      </button>

      {!isFolder && (
        <button
          type="button"
          onClick={onClose}
          className="flex items-center gap-2.5 w-full px-3.5 py-2 text-sm text-white hover:bg-white/5"
        >
          <Download className="w-4 h-4" />
          Download
        </button>
      )}

      <button
        type="button"
        onClick={onClose}
        className="flex items-center gap-2.5 w-full px-3.5 py-2 text-sm text-white hover:bg-white/5"
      >
        <Share2 className="w-4 h-4" />
        Share
      </button>

      <div className="my-1 border-t border-white/10" />

      {/* DELETE */}
      <button
        type="button"
        onClick={onDelete}
        className="flex items-center gap-2.5 w-full px-3.5 py-2 text-sm text-red-400 hover:bg-red-500/10"
      >
        <Trash2 className="w-4 h-4" />
        Delete
      </button>
    </div>
  );
}