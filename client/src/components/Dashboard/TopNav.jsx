import React, { useEffect, useRef, useState } from "react";
import {
  Search,
  Moon,
  Sun,
  Bell,
  ChevronDown,
  Menu,
  UploadCloud,
  FolderPlus,
  Share2,
  Trash2,
  Link2,
  Check,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const notifications = [
  {
    id: 1,
    icon: UploadCloud,
    iconBg: "bg-[#22C55E]/20",
    iconColor: "text-[#22C55E]",
    title: "File uploaded",
    description: "Operating Systems Notes.pdf",
    time: "2 hours ago",
    unread: true,
  },
  {
    id: 2,
    icon: FolderPlus,
    iconBg: "bg-[#3B82F6]/20",
    iconColor: "text-[#3B82F6]",
    title: "Folder created",
    description: "Semester 5 Notes",
    time: "Yesterday",
    unread: true,
  },
  {
    id: 3,
    icon: Share2,
    iconBg: "bg-[#22C55E]/20",
    iconColor: "text-[#22C55E]",
    title: "File shared",
    description: "Resume.pdf",
    time: "2 days ago",
    unread: true,
  },
  {
    id: 4,
    icon: Trash2,
    iconBg: "bg-red-500/20",
    iconColor: "text-red-400",
    title: "File deleted",
    description: "Old Assignment.docx",
    time: "3 days ago",
    unread: false,
  },
  {
    id: 5,
    icon: Link2,
    iconBg: "bg-[#8B5CF6]/20",
    iconColor: "text-[#8B5CF6]",
    title: "Share link generated",
    description: "DBMS Important Questions.pptx",
    time: "5 days ago",
    unread: false,
  },
];

export default function TopNav({ onMenuClick = () => {} }) {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const navigate = useNavigate();
  const profileRef = useRef(null);
  const notificationRef = useRef(null);

  const [user, setUser] = useState(() => {
  const storedUser = localStorage.getItem("user");
  return storedUser ? JSON.parse(storedUser) : null;
  });

  // ---------------------------------------------
  // Close menus when clicking outside
  // ---------------------------------------------
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target)
      ) {
        setIsProfileOpen(false);
      }

      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target)
      ) {
        setIsNotificationOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // ---------------------------------------------
  // Close on Escape
  // ---------------------------------------------
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsProfileOpen(false);
        setIsNotificationOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);


  useEffect(() => {
  const handleProfileUpdate = () => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  };

  window.addEventListener("profileUpdated", handleProfileUpdate);

  return () => {
    window.removeEventListener("profileUpdated", handleProfileUpdate);
  };
}, []);

  return (
    <header className="sticky top-0 z-30 bg-[#0F172A]/90 backdrop-blur border-b border-white/5 px-4 sm:px-6 lg:px-8 py-4">
      <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">

        {/* Mobile menu */}
        <button
          onClick={onMenuClick}
          aria-label="Open sidebar"
          className="lg:hidden flex items-center justify-center w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Search */}
        <label className="relative flex-1 min-w-0 max-w-xl">
          <Search className="w-4 h-4 text-[#94A3B8] absolute left-4 top-1/2 -translate-y-1/2" />

          <input
            type="text"
            placeholder="Search notes, PDFs, resumes..."
            className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-2.5 text-sm text-white placeholder:text-[#94A3B8] focus:outline-none focus:border-[#8B5CF6]/50 focus:ring-2 focus:ring-[#8B5CF6]/20 transition-colors"
          />
        </label>

        <div className="hidden sm:flex sm:flex-1" />

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">

          {/* Theme */}
          <div className="relative group">
  <button
    type="button"
    disabled
    aria-label="Theme currently unavailable"
    className="flex items-center justify-center w-10 h-10 rounded-full bg-white/5 text-[#64748B] cursor-not-allowed"
  >
    <Moon className="w-[18px] h-[18px]" />
  </button>

  {/* Tooltip */}
                      <span className="
                        pointer-events-none
                        absolute
                        right-0
                        top-12
                        whitespace-nowrap
                        rounded-lg
                        bg-[#1E1B4B]
                        border border-white/10
                        px-3
                        py-2
                        text-xs
                        text-[#94A3B8]
                        opacity-0
                        translate-y-1
                        group-hover:opacity-100
                        group-hover:translate-y-0
                        transition-all
                        duration-200
                        z-50
                      ">
                        Theme currently unavailable
                      </span>
                    </div>

          {/* =================================================
              NOTIFICATIONS
          ================================================= */}
          <div ref={notificationRef} className="relative">

            <button
              type="button"
              onClick={() => {
                setIsNotificationOpen((prev) => !prev);
                setIsProfileOpen(false);
              }}
              aria-label="Notifications"
              aria-expanded={isNotificationOpen}
              className="relative flex items-center justify-center w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 text-[#94A3B8] hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
            >
              <Bell className="w-[18px] h-[18px]" />

              <span className="absolute -top-0.5 -right-0.5 flex items-center justify-center w-4 h-4 rounded-full bg-[#8B5CF6] text-[10px] font-semibold text-white">
                3
              </span>
            </button>

            {/* Notification panel */}
            {isNotificationOpen && (
              <div
                className="
                  absolute
                  right-0
                  top-12
                  w-[340px]
                  max-w-[calc(100vw-2rem)]
                  bg-[#1E1B4B]
                  border
                  border-white/10
                  rounded-2xl
                  shadow-2xl
                  shadow-black/40
                  overflow-hidden
                  z-50
                  animate-[fadeIn_0.15s_ease-out]
                "
              >

                {/* Header */}
                <div className="flex items-center justify-between px-4 py-3.5 border-b border-white/10">
                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      Notifications
                    </h3>

                    <p className="text-xs text-[#94A3B8] mt-0.5">
                      Recent activity
                    </p>
                  </div>

                  <span className="text-xs font-medium text-[#c7b3f9] bg-[#8B5CF6]/15 px-2 py-1 rounded-lg">
                    3 new
                  </span>
                </div>

                {/* Activity list */}
                <div className="max-h-[360px] overflow-y-auto custom-scrollbar">

                  {notifications.map((notification) => {
                    const Icon = notification.icon;

                    return (
                      <button
                        key={notification.id}
                        type="button"
                        onClick={() => setIsNotificationOpen(false)}
                        className={`
                          w-full
                          flex
                          items-start
                          gap-3
                          text-left
                          px-4
                          py-3.5
                          border-b
                          border-white/5
                          last:border-b-0
                          hover:bg-white/5
                          transition-colors
                          ${
                            notification.unread
                              ? "bg-white/[0.025]"
                              : ""
                          }
                        `}
                      >

                        {/* Icon */}
                        <span
                          className={`
                            flex
                            items-center
                            justify-center
                            w-9
                            h-9
                            rounded-full
                            ${notification.iconBg}
                            shrink-0
                          `}
                        >
                          <Icon
                            className={`w-4 h-4 ${notification.iconColor}`}
                          />
                        </span>

                        {/* Content */}
                        <span className="flex-1 min-w-0">

                          <span className="flex items-center gap-1.5">
                            <span className="text-sm font-medium text-white truncate">
                              {notification.title}
                            </span>

                            {notification.unread && (
                              <span className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6] shrink-0" />
                            )}
                          </span>

                          <span className="block text-xs text-[#94A3B8] truncate mt-0.5">
                            {notification.description}
                          </span>

                          <span className="block text-[11px] text-[#64748B] mt-1">
                            {notification.time}
                          </span>

                        </span>
                      </button>
                    );
                  })}

                </div>

                {/* Footer */}
                <div className="border-t border-white/10 px-4 py-3">
                  <button
                    type="button"
                    onClick={() => {
                      setIsNotificationOpen(false);
                      navigate("/dashboard/recent-activity");
                    }}
                    className="
                      w-full
                      text-center
                      text-sm
                      font-medium
                      text-[#8B5CF6]
                      hover:text-[#c7b3f9]
                      transition-colors
                    "
                  >
                    View all activity
                  </button>
                </div>

              </div>
            )}
          </div>

          {/* Profile */}
          <div ref={profileRef} className="relative">

            <button
              onClick={() => {
                setIsProfileOpen((prev) => !prev);
                setIsNotificationOpen(false);
              }}
              aria-expanded={isProfileOpen}
              aria-label="Open profile menu"
              className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-full bg-white/5 hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
            >
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[#8B5CF6]/20 text-[#c7b3f9] text-xs font-semibold overflow-hidden">
                  {user?.profileImage ? (
                    <img
                      src={user.profileImage}
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    "MM"
                  )}
                </span>

              <ChevronDown className="w-4 h-4 text-[#94A3B8]" />
            </button>

            {isProfileOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-[#1E1B4B] border border-white/10 rounded-xl shadow-xl py-2 z-40">
                <a
                  href="/dashboard/profile"
                  className="block px-4 py-2 text-sm text-white hover:bg-white/5"
                >
                  Your Profile
                </a>

                <a
                  href="/dashboard/settings"
                  className="block px-4 py-2 text-sm text-white hover:bg-white/5"
                >
                  Settings
                </a>

                <div className="my-1 border-t border-white/10" />

                <a
                  href="/logout"
                  className="block px-4 py-2 text-sm text-red-400 hover:bg-white/5"
                >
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