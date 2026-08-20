import React, { useEffect, useRef, useState } from "react";
import {
  Folder,
  MoreVertical,
  ExternalLink,
  Edit3,
  Trash2,
} from "lucide-react";

const initialFolders = [
  { name: "Semester 4 Notes", count: 18 },
  { name: "Data Structures", count: 12 },
  { name: "Projects", count: 6 },
  { name: "Placements", count: 8 },
  { name: "Resources", count: 10 },
];

export default function FoldersSection() {
  const [openMenu, setOpenMenu] = useState(null);
  const [folders, setFolders] = useState(initialFolders);
  const menuRef = useRef(null);

  const handleDelete = (folderName) => {
    setFolders((prev) => prev.filter((folder) => folder.name !== folderName));
    setOpenMenu(null);
  };

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpenMenu(null);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  return (
    <div className="bg-[#1E1B4B]/60 border border-white/10 rounded-[20px] p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-base font-semibold text-white">Folders</h2>

        <a
          href="/dashboard/folders"
          className="text-sm font-medium text-[#8B5CF6] hover:text-[#c7b3f9] transition-colors"
        >
          View all
        </a>
      </div>

      {/* Folder Grid */}
      {folders.length === 0 ? (
        <div className="col-span-full flex flex-col items-center justify-center py-12 text-center">
          <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-[#8B5CF6]/15 mb-4">
            <Folder className="w-7 h-7 text-[#8B5CF6]" />
          </div>

          <h3 className="text-base font-semibold text-white">No folders</h3>

          <p className="mt-1 text-sm text-[#94A3B8]">
            Your folders will appear here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {folders.map((folder) => {
            const isMenuOpen = openMenu === folder.name;

            return (
              <div
                key={folder.name}
                className="group relative bg-white/5 hover:bg-white/[0.08] border border-white/10 hover:border-[#8B5CF6]/40 rounded-2xl p-4 transition-all duration-300 hover:-translate-y-1"
              >
                {/* Top section */}
                <div className="flex items-start justify-between mb-3">
                  {/* Folder icon */}
                  <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#8B5CF6]/20">
                    <Folder className="w-5 h-5 text-[#8B5CF6]" />
                  </span>

                  {/* Three dot menu */}
                  <div ref={isMenuOpen ? menuRef : null} className="relative">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setOpenMenu(isMenuOpen ? null : folder.name);
                      }}
                      aria-label={`More actions for ${folder.name}`}
                      aria-expanded={isMenuOpen}
                      className="flex items-center justify-center w-7 h-7 rounded-lg text-[#94A3B8] hover:bg-white/10 hover:text-white transition-colors"
                    >
                      <MoreVertical className="w-4 h-4" />
                    </button>

                    {/* Dropdown */}
                    {isMenuOpen && (
                      <div className="absolute right-0 top-8 w-36 bg-[#1E1B4B] border border-white/10 rounded-xl shadow-xl py-1.5 z-30">
                        <button
                          type="button"
                          onClick={() => setOpenMenu(null)}
                          className="flex items-center gap-2.5 w-full px-3.5 py-2 text-xs text-white hover:bg-white/5"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          Open
                        </button>

                        <button
                          type="button"
                          onClick={() => setOpenMenu(null)}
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

                {/* Folder details */}
                <p className="text-sm font-semibold text-white truncate mb-0.5">
                  {folder.name}
                </p>

                <p className="text-xs text-[#94A3B8]">{folder.count} files</p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}