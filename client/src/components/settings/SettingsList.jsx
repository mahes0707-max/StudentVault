import React, { useEffect, useRef, useState } from "react";
import {
  Bell,
  Trash2,
  HardDrive,
  Palette,
  Globe,
  Moon,
  ChevronRight,
  ChevronDown,
  Sun,
} from "lucide-react";
import Storage from "../storage/Storage";
import { Link } from "react-router-dom";

export default function SettingsList() {
  const [autoDelete, setAutoDelete] = useState(true);

  const usedGB = 8.45;
  const totalGB = 20;
  const usedPercent = Math.round((usedGB / totalGB) * 100);
  const [themeOpen, setThemeOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const [notificationType, setNotificationType] = useState("All Notifications");
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [selectedTheme, setSelectedTheme] = useState("Dark");
  const themeRef = useRef(null);
  const languageRef = useRef(null);
  const notificationRef = useRef(null);

  useEffect(() => {
  const handleOutsideClick = (event) => {
    if (
      themeRef.current &&
      !themeRef.current.contains(event.target)
    ) {
      setThemeOpen(false);
    }

    if (
      languageRef.current &&
      !languageRef.current.contains(event.target)
    ) {
      setLanguageOpen(false);
    }

    if (
      notificationRef.current &&
      !notificationRef.current.contains(event.target)
    ) {
      setNotificationOpen(false);
    }
  };

  document.addEventListener("mousedown", handleOutsideClick);

  return () => {
    document.removeEventListener("mousedown", handleOutsideClick);
  };
}, []);


  return (
    <div className="space-y-4">
      {/* Notifications */}
      <div ref={notificationRef} className="relative w-full">
        <button
          type="button"
          onClick={() => setNotificationOpen((prev) => !prev)}
          className="w-full flex items-center gap-4 bg-[#1E1B4B]/60 hover:bg-[#1E1B4B]/80 border border-white/10 rounded-2xl px-5 sm:px-6 py-5 text-left transition-colors"
        >
          <span className="flex items-center justify-center w-12 h-12 rounded-xl bg-[#F59E0B] shrink-0">
            <Bell className="w-6 h-6 text-white" />
          </span>

          <span className="flex-1 min-w-0">
            <span className="block text-base font-semibold text-white">
              Notifications
            </span>

            <span className="block text-sm text-[#94A3B8] mt-0.5">
              Choose which notifications you want to receive
            </span>
          </span>

          <ChevronRight
            className={`w-5 h-5 text-[#94A3B8] shrink-0 transition-transform ${
              notificationOpen ? "rotate-90" : ""
            }`}
          />
        </button>

        {notificationOpen && (
            <div className="absolute right-0 top-full mt-2 w-64 bg-[#1E1B4B] border border-white/10 rounded-xl shadow-xl shadow-black/30 py-1.5 z-30">

              {["All Notifications", "Important Only", "None"].map((option) => {
                const isSelected = notificationType === option;

                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => {
                      setNotificationType(option);
                      setNotificationOpen(false);
                    }}
                    className={`flex items-center justify-between w-full px-4 py-2.5 text-sm rounded-lg transition-colors ${
                      isSelected
                        ? "bg-[#8B5CF6]/20 text-[#C4B5FD]"
                        : "text-white hover:bg-white/5"
                    }`}
                  >
                    <span>{option}</span>

                    {isSelected && (
                      <span className="flex items-center justify-center w-5 h-5 rounded-full bg-[#8B5CF6]">
                        <span className="text-white text-xs font-bold">✓</span>
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
      </div>

      {/* Auto delete from trash */}
      <div className="w-full flex items-center gap-4 bg-[#1E1B4B]/60 border border-white/10 rounded-2xl px-5 sm:px-6 py-5">
        <span className="flex items-center justify-center w-12 h-12 rounded-xl bg-[#22C55E] shrink-0">
          <Trash2 className="w-6 h-6 text-white" />
        </span>
        <span className="flex-1 min-w-0">
          <span className="block text-base font-semibold text-white">
            Auto delete from trash
          </span>
          <span className="block text-sm text-[#94A3B8] mt-0.5">
            Automatically delete items after 30 days
          </span>
        </span>
        <button
          onClick={() => setAutoDelete((prev) => !prev)}
          aria-label="Toggle auto delete from trash"
          aria-pressed={autoDelete}
          className={`relative w-14 h-8 rounded-full transition-colors shrink-0 ${
            autoDelete ? "bg-[#8B5CF6]" : "bg-white/15"
          }`}
        >
          <span
            className={`absolute top-1 left-1 w-6 h-6 rounded-full bg-white transition-transform ${
              autoDelete ? "translate-x-6" : "translate-x-0"
            }`}
          />
        </button>
      </div>

      {/* Storage */}
          <Link
            to="/storage"
            className="w-full flex items-center gap-4 bg-[#1E1B4B]/60 hover:bg-[#1E1B4B]/80 border border-white/10 rounded-2xl px-5 sm:px-6 py-5 text-left transition-colors"
          >
            <span className="flex items-center justify-center w-12 h-12 rounded-xl bg-[#3B82F6] shrink-0">
              <HardDrive className="w-6 h-6 text-white" />
            </span>

            <span className="flex-1 min-w-0">
              <span className="block text-base font-semibold text-white">
                Storage
              </span>

              <span className="block text-sm text-[#94A3B8] mt-0.5">
                View your storage usage and manage your files
              </span>
            </span>

            <span className="hidden sm:block w-48 shrink-0">
              <span className="block text-sm text-white text-right mb-2">
                {usedGB} GB of {totalGB} GB used
              </span>

              <span className="block w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                <span
                  className="block h-full rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#a78bfa]"
                  style={{ width: `${usedPercent}%` }}
                />
              </span>
            </span>

            <ChevronRight className="w-5 h-5 text-[#94A3B8] shrink-0" />
          </Link>

      {/* Appearance */}
      <div className="w-full flex items-center gap-4 bg-[#1E1B4B]/60 border border-white/10 rounded-2xl px-5 sm:px-6 py-5">
        <span className="flex items-center justify-center w-12 h-12 rounded-xl bg-[#8B5CF6] shrink-0">
          <Palette className="w-6 h-6 text-white" />
        </span>

        <span className="flex-1 min-w-0">
          <span className="block text-base font-semibold text-white">
            Appearance
          </span>

          <span className="block text-sm text-[#94A3B8] mt-0.5">
            Choose your preferred theme
          </span>
        </span>

        <span className="inline-flex items-center gap-2 bg-[#8B5CF6]/10 border border-[#8B5CF6]/20 text-[#c7b3f9] text-sm px-4 py-2.5 rounded-xl">
  <Moon className="w-4 h-4" />
  Currently Unavailable
</span>
      </div>

      {/* Language */}
      <div className="w-full flex items-center gap-4 bg-[#1E1B4B]/60 border border-white/10 rounded-2xl px-5 sm:px-6 py-5">
        <span className="flex items-center justify-center w-12 h-12 rounded-xl bg-[#8B5CF6] shrink-0">
          <Globe className="w-6 h-6 text-white" />
        </span>

        <span className="flex-1 min-w-0">
          <span className="block text-base font-semibold text-white">
            Language
          </span>

          <span className="block text-sm text-[#94A3B8] mt-0.5">
            Choose your preferred language
          </span>
        </span>

        <div ref={languageRef} className="relative shrink-0">
          <button
            type="button"
            onClick={() => setLanguageOpen((prev) => !prev)}
            className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-sm text-white px-4 py-2.5 rounded-xl transition-colors"
          >
            English
            <ChevronDown className="w-3.5 h-3.5 text-[#94A3B8]" />
          </button>

          {languageOpen && (
            <div className="absolute right-0 top-full mt-2 w-32 bg-[#1E1B4B] border border-white/10 rounded-xl shadow-xl z-30 py-1.5">
              <button
                type="button"
                onClick={() => setLanguageOpen(false)}
                className="flex items-center w-full px-3.5 py-2.5 text-sm text-white hover:bg-white/5"
              >
                English
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
