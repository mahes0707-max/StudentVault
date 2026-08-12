import React from "react";
import { FileText, Calendar, Clock, Trash2 } from "lucide-react";

const stats = [
  {
    icon: FileText,
    iconBg: "bg-[#8B5CF6]",
    value: "128",
    label: "Total Items",
    sublabel: "Files and folders in trash",
  },
  {
    icon: Calendar,
    iconBg: "bg-[#22C55E]",
    value: "24",
    label: "Days Left",
    sublabel: "Until auto deletion",
  },
  {
    icon: Clock,
    iconBg: "bg-[#F59E0B]",
    value: "2.4 GB",
    label: "Total Size",
    sublabel: "Space used",
  },
  {
    icon: Trash2,
    iconBg: "bg-red-500",
    value: "0",
    label: "Items Deleted",
    sublabel: "Permanently",
  },
];

export default function TrashStatsCards() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
      {stats.map(({ icon: Icon, iconBg, value, label, sublabel }) => (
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
            <p className="text-sm text-white mt-1.5">{label}</p>
            <p className="text-xs text-[#94A3B8] mt-0.5">{sublabel}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
