import React, { useEffect, useRef, useState } from "react";
import {
  Folder,
  Star,
  MoreVertical,
  ExternalLink,
  X,
  Trash2,
} from "lucide-react";

const starredFolders = [
  { name: "Semester 4 Notes", count: 18 },
  { name: "Data Structures", count: 12 },
  { name: "Projects", count: 6 },
  { name: "Placement Prep", count: 8 },
  { name: "Resources", count: 10 },
];

export default function StarredFoldersSection() {
  const [folders, setFolders] = useState(starredFolders);
  const [openMenu, setOpenMenu] = useState(null);

  const containerRef = useRef(null);

  // Close menu when clicking anywhere outside
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setOpenMenu(null);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  // Remove from starred
  const handleRemoveStarred = (folderName) => {
    setFolders((prev) =>
      prev.filter((folder) => folder.name !== folderName)
    );

    setOpenMenu(null);
  };

  // Temporary delete
  const handleDelete = (folderName) => {
    setFolders((prev) =>
      prev.filter((folder) => folder.name !== folderName)
    );

    setOpenMenu(null);
  };

  return (
    <div
      ref={containerRef}
      className="bg-[#1E1B4B]/60 border border-white/10 rounded-[20px] p-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-base font-semibold text-white">
          Starred Folders
        </h2>

        <a
          href="#"
          onClick={(e) => e.preventDefault()}
          className="text-sm font-medium text-[#8B5CF6] hover:text-[#c7b3f9] transition-colors"
        >
          View all
        </a>
      </div>

      {/* Folders */}
      {folders.length > 0 ? (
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
                    <Folder
                      className="w-5 h-5 text-[#8B5CF6]"
                      fill="#8B5CF6"
                    />
                  </span>

                  {/* Star + Three dots */}
                  <div className="flex items-center gap-0.5">
                    
                    <span className="flex items-center justify-center w-7 h-7">
                      <Star
                        className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]"
                      />
                    </span>

                    <div className="relative">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();

                          setOpenMenu(
                            isMenuOpen ? null : folder.name
                          );
                        }}
                        aria-label={`More actions for ${folder.name}`}
                        aria-expanded={isMenuOpen}
                        className="flex items-center justify-center w-7 h-7 rounded-lg text-[#94A3B8] hover:bg-white/10 hover:text-white transition-colors"
                      >
                        <MoreVertical className="w-4 h-4" />
                      </button>

                      {/* Dropdown */}
                      {isMenuOpen && (
                        <div
                          onClick={(e) => e.stopPropagation()}
                          className="absolute right-0 top-8 w-40 bg-[#1E1B4B] border border-white/10 rounded-xl shadow-xl py-1.5 z-50"
                        >
                          {/* Open */}
                          <button
                            type="button"
                            onClick={() => setOpenMenu(null)}
                            className="flex items-center gap-2.5 w-full px-3.5 py-2 text-xs text-white hover:bg-white/5"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            Open
                          </button>

                          {/* Remove from starred */}
                          <button
                            type="button"
                            onClick={() =>
                              handleRemoveStarred(folder.name)
                            }
                            className="flex items-center gap-2.5 w-full px-3.5 py-2 text-xs text-white hover:bg-white/5"
                          >
                            <X className="w-3.5 h-3.5" />
                            Remove from starred
                          </button>

                          {/* Delete */}
                          <button
                            type="button"
                            onClick={() =>
                              handleDelete(folder.name)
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
                </div>

                {/* Folder details */}
                <p className="text-sm font-semibold text-white truncate mb-0.5">
                  {folder.name}
                </p>

                <p className="text-xs text-[#94A3B8]">
                  {folder.count} files
                </p>
              </div>
            );
          })}
        </div>
      ) : (
        /* Empty state */
        <div className="flex flex-col items-center justify-center py-10 text-center">
          <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[#8B5CF6]/15 mb-3">
            <Star className="w-5 h-5 text-[#F59E0B]" />
          </div>

          <p className="text-sm font-medium text-white">
            No starred folders
          </p>

          <p className="mt-1 text-xs text-[#94A3B8]">
            Starred folders will appear here.
          </p>
        </div>
      )}
    </div>
  );
}