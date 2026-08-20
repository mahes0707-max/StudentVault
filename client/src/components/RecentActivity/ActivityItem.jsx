import React, { useEffect, useRef, useState } from "react";
import { MoreVertical, Eye, FolderOpen, X } from "lucide-react";

export default function ActivityItem({ activity, onRemove }) {
  const { icon: Icon, color, description, fileName, type, location, time, dateLabel } = activity;
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setIsMenuOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  return (
    <div className="relative flex gap-4 group">
      {/* Icon */}
      <span
        className="relative z-10 flex items-center justify-center w-10 h-10 rounded-full shrink-0"
        style={{ backgroundColor: `${color}1A` }}
      >
        <Icon className="w-4 h-4" style={{ color }} strokeWidth={1.8} />
      </span>

      {/* Content */}
      <div className="flex-1 min-w-0 rounded-xl px-3 py-2 -mx-3 -my-2 group-hover:bg-white/5 transition-colors">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-4">
          <div className="min-w-0">
            <p className="text-sm text-white leading-snug">
              {description} <span className="font-semibold">{fileName}</span>
            </p>
            <p className="text-xs text-[#94A3B8] mt-1">
              {type}
              {location && (
                <>
                  <span className="mx-1.5">&middot;</span>
                  {location}
                </>
              )}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0 sm:flex-col sm:items-end">
            <span className="text-xs text-[#94A3B8]">{time}</span>
            <span className="text-xs text-[#94A3B8]/70 hidden sm:block">{dateLabel}</span>
          </div>
        </div>
      </div>

      {/* Three-dot menu */}
      <div className="relative shrink-0" ref={menuRef}>
        <button
          type="button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label={`More actions for ${fileName}`}
          aria-expanded={isMenuOpen}
          className="flex items-center justify-center w-7 h-7 rounded-lg text-[#94A3B8] hover:bg-white/10 hover:text-white transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
        >
          <MoreVertical className="w-4 h-4" />
        </button>

        {isMenuOpen && (
          <div className="absolute right-0 top-8 w-44 bg-[#1E1B4B] border border-white/10 rounded-xl shadow-xl py-1.5 z-20">
            <button
              type="button"
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center gap-2.5 w-full px-3.5 py-2 text-xs text-white hover:bg-white/5"
            >
              <Eye className="w-3.5 h-3.5" />
              View
            </button>
            <button
              type="button"
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center gap-2.5 w-full px-3.5 py-2 text-xs text-white hover:bg-white/5"
            >
              <FolderOpen className="w-3.5 h-3.5" />
              Open location
            </button>
            <div className="my-1 border-t border-white/10" />
            <button
              type="button"
              onClick={() => {
                setIsMenuOpen(false);
                onRemove(activity.id);
              }}
              className="flex items-center gap-2.5 w-full px-3.5 py-2 text-xs text-red-400 hover:bg-white/5"
            >
              <X className="w-3.5 h-3.5" />
              Remove from activity
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
