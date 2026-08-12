import React, { useEffect, useRef, useState } from "react";
import {
  Folder,
  RotateCcw,
  MoreVertical,
  Trash2,
  Info,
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

const trashItems = [
  {
    id: 1,
    kind: "file",
    name: "Data Structures Notes.pdf",
    type: "PDF",
    location: "Semester 4 Notes",
    deletedOn: "2 hours ago",
    size: "2.4 MB",
  },
  {
    id: 2,
    kind: "file",
    name: "Operating System Notes.docx",
    type: "DOCX",
    location: "Operating System",
    deletedOn: "Yesterday",
    size: "1.8 MB",
  },
  {
    id: 3,
    kind: "file",
    name: "DBMS Important Questions.pptx",
    type: "PPTX",
    location: "DBMS",
    deletedOn: "2 days ago",
    size: "3.2 MB",
  },
  {
    id: 4,
    kind: "file",
    name: "Discrete Mathematics Formula.xlsx",
    type: "XLSX",
    location: "Mathematics",
    deletedOn: "3 days ago",
    size: "1.2 MB",
  },
  {
    id: 5,
    kind: "folder",
    name: "Projects",
    type: "Folder",
    location: null,
    deletedOn: "3 days ago",
    size: null,
  },
  {
    id: 6,
    kind: "file",
    name: "Web Development Resources.zip",
    type: "ZIP",
    location: "Resources",
    deletedOn: "5 days ago",
    size: "24.5 MB",
  },
  {
    id: 7,
    kind: "file",
    name: "Aptitude Shortcuts.docx",
    type: "DOCX",
    location: "Aptitude",
    deletedOn: "6 days ago",
    size: "1.1 MB",
  },
];

export default function TrashItemsTable() {
  const [items, setItems] = useState(trashItems);

  const [openMenuId, setOpenMenuId] = useState(null);

  const [viewMode, setViewMode] = useState("list");

  const [sortBy, setSortBy] = useState("deleted");

  const [sortOpen, setSortOpen] = useState(false);

  const menuRef = useRef(null);
  const sortRef = useRef(null);

  // --------------------------------------------------
  // CLOSE MENUS WHEN CLICKING OUTSIDE
  // --------------------------------------------------

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target)
      ) {
        setOpenMenuId(null);
      }

      if (
        sortRef.current &&
        !sortRef.current.contains(event.target)
      ) {
        setSortOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  // --------------------------------------------------
  // RESTORE
  // --------------------------------------------------

  const restoreItem = (id) => {
    setItems((prev) =>
      prev.filter((item) => item.id !== id)
    );

    setOpenMenuId(null);
  };

  // --------------------------------------------------
  // DELETE FOREVER
  // --------------------------------------------------

  const deleteForever = (id) => {
    setItems((prev) =>
      prev.filter((item) => item.id !== id)
    );

    setOpenMenuId(null);
  };

  // --------------------------------------------------
  // SORT
  // --------------------------------------------------

  const sortedItems = [...items].sort((a, b) => {
    if (sortBy === "name") {
      return a.name.localeCompare(b.name);
    }

    // Current demo data is relative text,
    // so keep deleted-date ordering as original order.
    return 0;
  });

  const currentSortLabel =
    sortBy === "name" ? "Name" : "Deleted on";

  return (
    <div className="bg-[#1E1B4B]/60 border border-white/10 rounded-[20px] p-4 sm:p-6">

      {/* =====================================================
          HEADER
      ====================================================== */}

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5">

        <h2 className="text-base font-semibold text-white">
          Trash Items
        </h2>

        <div className="flex items-center justify-end gap-2">

          {/* SORT */}
          <div
            ref={sortRef}
            className="relative"
          >
            <div className="flex items-center gap-2">

              <span className="hidden sm:inline text-sm text-white">
                Sort by:
              </span>

              <button
                type="button"
                onClick={() => {
                  setSortOpen((prev) => !prev);
                  setOpenMenuId(null);
                }}
                aria-expanded={sortOpen}
                className="
                  inline-flex
                  items-center
                  gap-2
                  bg-white/5
                  hover:bg-white/10
                  border border-white/10
                  text-sm
                  text-white
                  px-3
                  sm:px-3.5
                  py-2
                  rounded-xl
                  transition-colors
                  whitespace-nowrap
                "
              >
                {currentSortLabel}

                <ChevronDown
                  className={`w-3.5 h-3.5 text-[#94A3B8] transition-transform ${
                    sortOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
            </div>

            {sortOpen && (
              <div
                className="
                  absolute
                  right-0
                  top-full
                  mt-2
                  w-40
                  max-w-[calc(100vw-2rem)]
                  bg-[#1E1B4B]
                  border border-white/10
                  rounded-xl
                  shadow-2xl
                  p-1.5
                  z-50
                "
              >
                <button
                  type="button"
                  onClick={() => {
                    setSortBy("deleted");
                    setSortOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                    sortBy === "deleted"
                      ? "bg-[#8B5CF6]/15 text-white"
                      : "text-[#94A3B8] hover:bg-white/5 hover:text-white"
                  }`}
                >
                  Deleted on
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setSortBy("name");
                    setSortOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                    sortBy === "name"
                      ? "bg-[#8B5CF6]/15 text-white"
                      : "text-[#94A3B8] hover:bg-white/5 hover:text-white"
                  }`}
                >
                  Name
                </button>
              </div>
            )}
          </div>

          {/* VIEW TOGGLE */}
          <div className="flex items-center gap-1 bg-white/5 border border-white/10 rounded-xl p-1 shrink-0">

            {/* LIST */}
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

            {/* GRID */}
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

      {/* =====================================================
          LIST VIEW
      ====================================================== */}

      {viewMode === "list" && (
        <div className="overflow-x-auto -mx-2">

          <table className="w-full min-w-[800px] text-left">

            <thead>
              <tr className="text-xs text-[#94A3B8] uppercase tracking-wide">

                <th className="font-medium px-2 pb-3">
                  Name
                </th>

                <th className="font-medium px-2 pb-3">
                  Type
                </th>

                <th className="font-medium px-2 pb-3">
                  Original Location
                </th>

                <th className="font-medium px-2 pb-3">
                  Deleted on
                </th>

                <th className="font-medium px-2 pb-3">
                  Size
                </th>

                <th className="font-medium px-2 pb-3 text-right">
                  Actions
                </th>

              </tr>
            </thead>

            <tbody className="divide-y divide-white/5">

              {sortedItems.map((item) => {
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

                    {/* NAME */}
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
                            <span className="text-[10px] font-bold text-white">
                              {style.label}
                            </span>
                          </span>
                        )}

                        <span className="text-sm font-medium text-white truncate max-w-[220px]">
                          {item.name}
                        </span>

                      </div>

                    </td>

                    {/* TYPE */}
                    <td className="px-2 py-3.5 text-sm text-[#94A3B8]">
                      {item.type}
                    </td>

                    {/* LOCATION */}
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

                    {/* DELETED */}
                    <td className="px-2 py-3.5 text-sm text-[#94A3B8]">
                      {item.deletedOn}
                    </td>

                    {/* SIZE */}
                    <td className="px-2 py-3.5 text-sm text-[#94A3B8]">
                      {item.size || "—"}
                    </td>

                    {/* ACTIONS */}
                    <td className="px-2 py-3.5">

                      <div className="flex items-center justify-end gap-1">

                        {/* RESTORE */}
                        <button
                          type="button"
                          onClick={() => restoreItem(item.id)}
                          aria-label={`Restore ${item.name}`}
                          className="
                            flex
                            items-center
                            justify-center
                            w-8
                            h-8
                            rounded-lg
                            text-[#8B5CF6]
                            hover:bg-[#8B5CF6]/15
                            transition-colors
                          "
                        >
                          <RotateCcw className="w-4 h-4" />
                        </button>

                        {/* MENU */}
                        <div
                          ref={
                            isMenuOpen
                              ? menuRef
                              : null
                          }
                          className="relative"
                        >

                          <button
                            type="button"
                            onClick={() => {
                              setOpenMenuId(
                                isMenuOpen
                                  ? null
                                  : item.id
                              );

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
                            <TrashActionMenu
                              item={item}
                              onRestore={() =>
                                restoreItem(item.id)
                              }
                              onDelete={() =>
                                deleteForever(item.id)
                              }
                              onClose={() =>
                                setOpenMenuId(null)
                              }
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

      {/* =====================================================
          GRID VIEW
      ====================================================== */}

      {viewMode === "grid" && (
        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">

          {sortedItems.map((item) => {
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
                  p-5
                  transition-all
                  duration-300
                  hover:-translate-y-1
                "
              >

                {/* TOP */}
                <div className="flex items-start justify-between">

                  {/* ICON */}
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

                  {/* THREE DOT */}
                  <div
                    ref={
                      isMenuOpen
                        ? menuRef
                        : null
                    }
                    className="relative"
                  >

                    <button
                      type="button"
                      onClick={() => {
                        setOpenMenuId(
                          isMenuOpen
                            ? null
                            : item.id
                        );

                        setSortOpen(false);
                      }}
                      aria-label={`More actions for ${item.name}`}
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
                      <TrashActionMenu
                        item={item}
                        onRestore={() =>
                          restoreItem(item.id)
                        }
                        onDelete={() =>
                          deleteForever(item.id)
                        }
                        onClose={() =>
                          setOpenMenuId(null)
                        }
                      />
                    )}

                  </div>

                </div>

                {/* NAME */}
                <h3 className="mt-5 text-sm font-semibold text-white truncate">
                  {item.name}
                </h3>

                {/* TYPE */}
                <p className="mt-1 text-xs text-[#94A3B8]">
                  {item.type}
                </p>

                {/* LOCATION */}
                <div className="mt-4">

                  {item.location ? (
                    <div className="flex items-center gap-1.5 text-xs text-[#94A3B8]">

                      <Folder
                        className="w-3.5 h-3.5 text-[#8B5CF6]"
                        fill="#8B5CF6"
                      />

                      <span className="truncate">
                        {item.location}
                      </span>

                    </div>
                  ) : (
                    <span className="text-xs text-[#94A3B8]">
                      No original location
                    </span>
                  )}

                </div>

                {/* DELETED DATE */}
                <div className="mt-3">

                  <p className="text-xs text-[#64748B]">
                    Deleted
                  </p>

                  <p className="mt-0.5 text-xs text-[#94A3B8]">
                    {item.deletedOn}
                  </p>

                </div>

                {/* BOTTOM ACTIONS */}
                <div className="flex items-center justify-between mt-5 pt-4 border-t border-white/10">

                  <span className="text-xs text-[#94A3B8]">
                    {item.size || "—"}
                  </span>

                  <button
                    type="button"
                    onClick={() => restoreItem(item.id)}
                    className="
                      inline-flex
                      items-center
                      gap-1.5
                      text-xs
                      font-medium
                      text-[#8B5CF6]
                      hover:text-[#c7b3f9]
                      transition-colors
                    "
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Restore
                  </button>

                </div>

              </div>
            );
          })}

        </div>
      )}

      {/* EMPTY STATE */}

      {items.length === 0 && (
        <div className="py-16 text-center">

          <div className="mx-auto flex items-center justify-center w-14 h-14 rounded-2xl bg-[#8B5CF6]/10">

            <Trash2 className="w-6 h-6 text-[#8B5CF6]" />

          </div>

          <h3 className="mt-4 text-base font-semibold text-white">
            Trash is empty
          </h3>

          <p className="mt-1 text-sm text-[#94A3B8]">
            Deleted files and folders will appear here.
          </p>

        </div>
      )}

    </div>
  );
}


/* =========================================================
   ACTION MENU
========================================================= */

function TrashActionMenu({
  item,
  onRestore,
  onDelete,
  onClose,
}) {
  return (
    <div
      className="
        absolute
        right-0
        top-9
        w-48
        max-w-[calc(100vw-2rem)]
        bg-[#1E1B4B]
        border
        border-white/10
        rounded-xl
        shadow-2xl
        py-1.5
        z-[60]
      "
    >

      {/* RESTORE */}
      <button
        type="button"
        onClick={onRestore}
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
          transition-colors
        "
      >
        <RotateCcw className="w-4 h-4" />
        Restore
      </button>

      {/* DETAILS */}
      <button
        type="button"
        onClick={onClose}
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
          transition-colors
        "
      >
        <Info className="w-4 h-4" />
        View details
      </button>

      <div className="my-1 border-t border-white/10" />

      {/* DELETE FOREVER */}
      <button
        type="button"
        onClick={onDelete}
        className="
          flex
          items-center
          gap-2.5
          w-full
          px-3.5
          py-2
          text-sm
          text-red-400
          hover:bg-red-500/10
          transition-colors
        "
      >
        <Trash2 className="w-4 h-4" />
        Delete forever
      </button>

    </div>
  );
}