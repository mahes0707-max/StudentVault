import React from "react";
import { FileText, Folder, FileEdit, Clock } from "lucide-react";

const stats = [
  {
    icon: FileText,
    iconBg: "bg-[#8B5CF6]",
    value: "128",
    label: "Recent Files",
    sublabel: "This week",
  },
  {
    icon: Folder,
    iconBg: "bg-[#22C55E]",
    value: "24",
    label: "Recent Folders",
    sublabel: "This week",
  },
  {
    icon: FileEdit,
    iconBg: "bg-[#3B82F6]",
    value: "15",
    label: "Files Edited",
    sublabel: "This week",
  },
  {
    icon: Clock,
    iconBg: "bg-[#F59E0B]",
    value: "7",
    label: "Devices",
    sublabel: "Accessed recently",
  },
];

export default function RecentStatsCards() {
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
            <p className="text-sm text-[#94A3B8] mt-1.5 leading-snug">
              {label}
              <br />
              {sublabel}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
