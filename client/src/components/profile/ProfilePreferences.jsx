import React from "react";
import { Palette, Bell, Trash2, Globe, ChevronRight } from "lucide-react";

const preferences = [
  {
    icon: Palette,
    label: "Appearance",
    value: "Dark Mode",
  },
  {
    icon: Bell,
    label: "Notifications",
    value: "Enabled",
  },
  {
    icon: Trash2,
    label: "Auto delete from trash",
    value: "After 30 days",
  },
  {
    icon: Globe,
    label: "Language",
    value: "English",
  },
];

export default function ProfilePreferences() {
  return (
    <div className="bg-[#1E1B4B]/60 border border-white/10 rounded-[20px] p-6">
      <h2 className="text-lg font-semibold text-white mb-5">Preferences</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {preferences.map(({ icon: Icon, label, value }) => (
          <button
            key={label}
            className="flex items-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#8B5CF6]/40 rounded-2xl p-4 text-left transition-colors"
          >
            <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#8B5CF6]/20 shrink-0">
              <Icon className="w-5 h-5 text-[#8B5CF6]" />
            </span>
            <span className="flex-1 min-w-0">
              <span className="block text-sm font-medium text-white truncate">
                {label}
              </span>
              <span className="block text-xs text-[#94A3B8] mt-0.5 truncate">
                {value}
              </span>
            </span>
            <ChevronRight className="w-4 h-4 text-[#94A3B8] shrink-0" />
          </button>
        ))}
      </div>
    </div>
  );
}
