import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Menu,
  X,
  Home,
  FileText,
  Folder,
  Briefcase,
  FileUser,
  LogIn,
  UserPlus,
  Moon,
  Sun,
} from "lucide-react";

const navLinks = [
  { label: "Home", icon: Home, to: "/" },
  { label: "Notes", icon: FileText, to: "/notes" },
  { label: "Resources", icon: Folder, to: "/resources" },
  { label: "Placement", icon: Briefcase, to: "/placement" },
  { label: "Resume Builder", icon: FileUser, to: "/resume-builder" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);

  return (
    <header className="w-full bg-[#1E1B4B] text-white sticky top-0 z-50 border-b border-white/10">
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 sm:px-6 md:px-10 py-4 max-w-7xl mx-auto">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135755.png"
            alt="StudentVault Logo"
            className="w-9 h-9 rounded-xl"
          />
          <span className="text-lg font-semibold tracking-tight">
            StudentVault
          </span>
        </Link>

        {/* Desktop nav links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map(({ label, to }) => (
              <Link
                key={label}
                to={to}
                className="text-sm font-medium text-white/80 hover:text-white transition-colors"
              >
                {label}
              </Link>
            ))}
        </nav>

        {/* Desktop right side actions */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            to="/login"
            className="flex items-center gap-1.5 text-sm font-medium text-white/80 hover:text-white transition-colors"
          >
            <LogIn className="w-4 h-4" />
            Login
          </Link>
          <Link
            to="/register"
            className="flex items-center gap-1.5 text-sm font-medium bg-[#8B5CF6] hover:bg-[#7c4fe0] transition-colors px-4 py-2 rounded-lg"
          >
            <UserPlus className="w-4 h-4" />
            Register
          </Link>
          <button
            onClick={() => setIsDarkMode((prev) => !prev)}
            aria-label="Toggle dark mode"
            aria-pressed={isDarkMode}
            className={`relative w-11 h-6 rounded-full transition-colors ${
              isDarkMode ? "bg-[#8B5CF6]" : "bg-white/20"
            }`}
          >
            <span
              className={`absolute top-0.5 left-0.5 flex items-center justify-center w-5 h-5 rounded-full bg-white transition-transform ${
                isDarkMode ? "translate-x-5" : "translate-x-0"
              }`}
            >
              {isDarkMode ? (
                <Moon className="w-3 h-3 text-[#1E1B4B]" />
              ) : (
                <Sun className="w-3 h-3 text-[#1E1B4B]" />
              )}
            </span>
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
          aria-expanded={isMenuOpen}
          className="md:hidden flex items-center justify-center w-9 h-9 text-white"
        >
          {isMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile slide-down menu */}
      <div
        className={`md:hidden overflow-hidden transition-[max-height] duration-300 ease-in-out ${
          isMenuOpen ? "max-h-[520px]" : "max-h-0"
        }`}
      >
        <nav className="flex flex-col gap-1 px-4 pb-4">
          {navLinks.map(({ label, icon: Icon, href }, idx) => (
            <a
              key={label}
              href={href}
              onClick={() => setIsMenuOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                idx === 0
                  ? "bg-[#8B5CF6] text-white"
                  : "text-white/80 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon className="w-5 h-5" />
              {label}
            </a>
          ))}

          <div className="my-2 border-t border-white/10" />

          <a
            href="/login"
            onClick={() => setIsMenuOpen(false)}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-white/80 hover:bg-white/10 hover:text-white transition-colors"
          >
            <LogIn className="w-5 h-5" />
            Login
          </a>
          <a
            href="/register"
            onClick={() => setIsMenuOpen(false)}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-white/80 hover:bg-white/10 hover:text-white transition-colors"
          >
            <UserPlus className="w-5 h-5" />
            Register
          </a>

          <div className="my-2 border-t border-white/10" />

          <div className="flex items-center justify-between px-4 py-3 rounded-xl bg-white/5">
            <span className="flex items-center gap-3 text-sm font-medium text-white/80">
              <Moon className="w-5 h-5" />
              Dark Mode
            </span>
            <button
              onClick={() => setIsDarkMode((prev) => !prev)}
              aria-label="Toggle dark mode"
              aria-pressed={isDarkMode}
              className={`relative w-11 h-6 rounded-full transition-colors ${
                isDarkMode ? "bg-[#8B5CF6]" : "bg-white/20"
              }`}
            >
              <span
                className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white transition-transform ${
                  isDarkMode ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}