import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";

import {
  GraduationCap,
  LayoutDashboard,
  Folder,
  FolderOpen,
  Star,
  Clock,
  Trash2,
  Cloud,
  ChevronDown,
  X,
} from "lucide-react";

const navItems = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    path: "/dashboard",
  },
  {
    label: "My Files",
    icon: Folder,
    path: "/dashboard/my-files",
  },
  {
    label: "Folders",
    icon: FolderOpen,
    path: "/dashboard/folders",
  },
  
  {
    label: "Starred",
    icon: Star,
    path: "/dashboard/starred",
  },
  {
    label: "Recent",
    icon: Clock,
    path: "/dashboard/recent",
  },
  {
    label: "Trash",
    icon: Trash2,
    path: "/dashboard/trash",
  },
];



export default function Sidebar({
  isOpen = false,
  onClose = () => {},
  user = null,
}) {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const usedGB = 8.45;
  const totalGB = 20;
  const usedPercent = Math.round((usedGB / totalGB) * 100);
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
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          aria-hidden="true"
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
        />
      )}

      <aside
        className={`
            fixed top-0 left-0
            w-72
            h-screen
            flex flex-col
            bg-[#0F172A]
            border-r border-white/5
            px-5 py-6
            z-50

            transform transition-transform duration-300 ease-in-out

            ${isOpen ? "translate-x-0" : "-translate-x-full"}

            lg:translate-x-0
            lg:sticky
            lg:top-0
            `}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-2 mb-8">
          <Link to="/dashboard" className="flex items-center gap-2.5">
            <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#6D4FD1]">
              <GraduationCap className="w-5 h-5 text-white" strokeWidth={2.2} />
            </span>
            <span className="text-lg font-bold tracking-tight text-white">
              Student<span className="text-[#8B5CF6]">Vault</span>
            </span>
          </Link>
          <button
            onClick={onClose}
            aria-label="Close sidebar"
            className="lg:hidden text-[#94A3B8] hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

      {/* Nav */}
      <nav className="flex-1 space-y-1" aria-label="Primary">
        {navItems.map(({ label, icon: Icon, path }) => (
          <NavLink
            key={label}
            to={path}
            end={path === "/dashboard"}
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                isActive
                  ? "bg-[#8B5CF6] text-white shadow-lg shadow-[#8B5CF6]/25"
                  : "text-[#94A3B8] hover:bg-white/5 hover:text-white"
              }`
            }
          >
            <Icon className="w-[18px] h-[18px]" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
            {/* Storage usage */}
      <div className="mt-6 pt-6 border-t border-white/5">
        <div className="flex items-center gap-2 text-sm text-[#94A3B8] mb-2 px-1">
          <Cloud className="w-4 h-4" />
          Storage
        </div>
        <p className="text-sm text-white px-1 mb-2.5">
          {usedGB} GB / {totalGB} GB used
        </p>
        <div
          className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden"
          role="progressbar"
          aria-valuenow={usedPercent}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#c7b3f9]"
            style={{ width: `${usedPercent}%` }}
          />
        </div>
      </div>

   
      {/* Profile Menu */}
          <div ref={profileRef} className="relative mt-5">
            <button
              onClick={() => setIsProfileOpen((prev) => !prev)}
              aria-expanded={isProfileOpen}
              className="
                flex
                w-full
                items-center
                gap-3
                rounded-xl
                bg-white/5
                px-3
                py-2.5
                text-left
                transition-colors
                hover:bg-white/10
                focus:outline-none
                focus-visible:ring-2
                focus-visible:ring-[#8B5CF6]
              "
            >
              {/* Avatar */}
            <span
              className="
                flex
                h-9
                w-9
                shrink-0
                items-center
                justify-center
                rounded-full
                bg-[#8B5CF6]/20
                text-xs
                font-semibold
                text-[#c7b3f9]
                overflow-hidden
              "
            >
              {user?.profileImage ? (
                <img
                  src={user.profileImage}
                  alt={user.name || "Profile"}
                  className="w-full h-full object-cover"
                />
              ) : (
                user?.name
                  ? user.name
                      .split(" ")
                      .map((word) => word[0])
                      .join("")
                      .slice(0, 2)
                      .toUpperCase()
                  : "U"
              )}
            </span>

              {/* User Info */}
              <span className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-white">
                  {user?.name || "User"}
                </p>

                <p className="mt-0.5 text-xs text-[#94A3B8]">
                  {user?.role || "Student"}
                </p>
              </span>

              <ChevronDown
                className={`h-4 w-4 shrink-0 text-[#94A3B8] transition-transform duration-200 ${
                  isProfileOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Dropdown */}
            {isProfileOpen && (
              <div
                className="
                  absolute
                  bottom-[calc(100%+8px)]
                  left-0
                  w-full
                  overflow-hidden
                  rounded-xl
                  border
                  border-white/10
                  bg-[#1E1B4B]
                  p-1.5
                  shadow-2xl
                  shadow-black/40
                  z-50
                "
              >
                {/* Profile */}
                    <Link
                      to="/dashboard/profile"
                      onClick={() => {
                        setIsProfileOpen(false);
                        onClose();
                      }}
                      className="
                        flex
                        items-center
                        rounded-lg
                        px-3
                        py-2.5
                        text-sm
                        text-white
                        transition-colors
                        hover:bg-white/5
                      "
                    >
                      Profile
                    </Link>

                    {/* Settings */}
                    <Link
                      to="/dashboard/settings"
                      onClick={() => {
                        setIsProfileOpen(false);
                        onClose();
                      }}
                      className="
                        flex
                        items-center
                        rounded-lg
                        px-3
                        py-2.5
                        text-sm
                        text-white
                        transition-colors
                        hover:bg-white/5
                      "
                    >
                      Settings
                    </Link>

                {/* Divider */}
                <div className="my-1.5 border-t border-white/10" />

                {/* Logout */}
                <Link
                  to="/logout"
                  onClick={() => setIsProfileOpen(false)}
                  className="
                    flex
                    items-center
                    rounded-lg
                    px-3
                    py-2.5
                    text-sm
                    text-red-400
                    transition-colors
                    hover:bg-red-500/10
                  "
                >
                  Logout
                </Link>
              </div>
            )}
          </div>
      </aside>
    </>
  );
}
