import React, { useEffect, useRef, useState } from "react";
import { Plus, UploadCloud, FolderPlus, StickyNote } from "lucide-react";

/**
 * "+ New File" button with a small dropdown menu.
 * Only "Upload File" is wired up (via onUploadClick). "Create Folder" and
 * "Create Note" are present as UI placeholders — swap their onClick handlers
 * in once those flows exist.
 */
export default function NewFileMenu({
  onUploadClick = () => {},
  onCreateFolderClick = () => {},
  onCreateNoteClick = () => {},
}) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  // Close on outside click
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
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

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
        onCreateFolderClick();
      },
    },
    {
      icon: StickyNote,
      label: "Create Note",
      onClick: () => {
        setIsOpen(false);
        onCreateNoteClick();
      },
    },
  ];

  return (
    <div ref={containerRef} className="relative inline-block text-left">
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        className="inline-flex items-center gap-2 bg-[#8B5CF6] hover:bg-[#7c4fe0] active:bg-[#6d42d6] text-white font-semibold px-5 py-2.5 rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
      >
        <Plus className="w-4 h-4" />
        New File
      </button>

      {isOpen && (
        <div
          role="menu"
          className="absolute right-0 mt-2 w-56 max-w-[calc(100vw-2rem)] bg-[#1E1B4B] border border-white/10 rounded-xl shadow-xl shadow-black/40 py-1.5 z-30"
        >
          {items.map(({ icon: Icon, label, onClick }) => (
            <button
              key={label}
              role="menuitem"
              onClick={onClick}
              className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-white hover:bg-white/5 focus:outline-none focus-visible:bg-white/5 transition-colors"
            >
              <Icon className="w-4 h-4 text-[#94A3B8]" />
              {label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
