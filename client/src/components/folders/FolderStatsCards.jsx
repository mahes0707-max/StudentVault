import React from "react";
import { Folder, FileText, Share2, Star } from "lucide-react";

const stats = [
  { icon: Folder, iconBg: "bg-[#8B5CF6]", value: "24", label: "Total Folders" },
  { icon: FileText, iconBg: "bg-[#3B82F6]", value: "128", label: "Total Files" },
  { icon: Share2, iconBg: "bg-[#22C55E]", value: "7", label: "Shared Folders" },
  { icon: Star, iconBg: "bg-[#F59E0B]", value: "15", label: "Starred Folders" },
];

export default function FolderStatsCards() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
      {stats.map(({ icon: Icon, iconBg, value, label }) => (
        <div
          key={label}
          className="flex items-center gap-4 bg-[#1E1B4B]/60 border border-white/10 rounded-2xl p-5 sm:p-6"
        >
          <span className={`flex items-center justify-center w-12 h-12 rounded-xl ${iconBg} shrink-0`}>
            <Icon className="w-6 h-6 text-white" />
          </span>
          <div>
            <p className="text-2xl sm:text-3xl font-extrabold text-white leading-none">
              {value}
            </p>
            <p className="text-sm text-[#94A3B8] mt-1.5">{label}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
