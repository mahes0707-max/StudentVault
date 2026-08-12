import React, { useEffect, useRef, useState } from "react";
import { Search, Moon, Sun, Bell, ChevronDown, Menu } from "lucide-react";

export default function TopNav({ onMenuClick = () => {} }) {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const profileRef = useRef(null);

  useEffect(() => {
  const handleClickOutside = (event) => {
    if (
      profileRef.current &&
      !profileRef.current.contains(event.target)
    ) {
      setIsProfileOpen(false);
    }
  };

  document.addEventListener("mousedown", handleClickOutside);

  return () => {
    document.removeEventListener("mousedown", handleClickOutside);
  };
}, []);


  return (
    <header className="sticky top-0 z-30 bg-[#0F172A]/90 backdrop-blur border-b border-white/5 px-4 sm:px-6 lg:px-8 py-4">
      <div className="flex items-center gap-3 sm:gap-4">
        {/* Mobile menu toggle */}
        <button
          onClick={onMenuClick}
          aria-label="Open sidebar"
          className="lg:hidden flex items-center justify-center w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Search */}
        <label className="relative flex-1 max-w-xl">
          <Search className="w-4 h-4 text-[#94A3B8] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search notes, PDFs, resumes..."
            className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-2.5 text-sm text-white placeholder:text-[#94A3B8] focus:outline-none focus:border-[#8B5CF6]/50 focus:ring-2 focus:ring-[#8B5CF6]/20 transition-colors"
          />
        </label>

        <div className="flex-1" />

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={() => setIsDarkMode((prev) => !prev)}
            aria-label="Toggle theme"
            aria-pressed={isDarkMode}
            className="flex items-center justify-center w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 text-[#94A3B8] hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
          >
            {isDarkMode ? <Moon className="w-[18px] h-[18px]" /> : <Sun className="w-[18px] h-[18px]" />}
          </button>

          <button
            aria-label="Notifications, 3 unread"
            className="relative flex items-center justify-center w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 text-[#94A3B8] hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
          >
            <Bell className="w-[18px] h-[18px]" />
            <span className="absolute -top-0.5 -right-0.5 flex items-center justify-center w-4 h-4 rounded-full bg-[#8B5CF6] text-[10px] font-semibold text-white">
              3
            </span>
          </button>

          <div ref={profileRef} className="relative">
            <button
              onClick={() => setIsProfileOpen((prev) => !prev)}
              aria-expanded={isProfileOpen}
              aria-label="Open profile menu"
              className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-full bg-white/5 hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
            >
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[#8B5CF6]/20 text-[#c7b3f9] text-xs font-semibold">
                MM
              </span>
              <ChevronDown className="w-4 h-4 text-[#94A3B8]" />
            </button>

            {isProfileOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-[#1E1B4B] border border-white/10 rounded-xl shadow-xl py-2 z-40">
                <a href="/dashboard/profile" className="block px-4 py-2 text-sm text-white hover:bg-white/5">
                  Your Profile
                </a>
                <a href="/dashboard/settings" className="block px-4 py-2 text-sm text-white hover:bg-white/5">
                  Settings
                </a>
                <div className="my-1 border-t border-white/10" />
                <a href="/logout" className="block px-4 py-2 text-sm text-red-400 hover:bg-white/5">
                  Log Out
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
