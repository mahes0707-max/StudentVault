import React from "react";
import { FileText, Folder, Clock, Tag } from "lucide-react";

const stats = [
  {
    icon: FileText,
    iconBg: "bg-[#8B5CF6]",
    value: "15",
    label: "Starred Files",
  },
  {
    icon: Folder,
    iconBg: "bg-[#22C55E]",
    value: "10",
    label: "Starred Folders",
  },
  {
    icon: Clock,
    iconBg: "bg-[#3B82F6]",
    value: "5",
    label: "Recent Starred",
    sublabel: "This week",
  },
  {
    icon: Tag,
    iconBg: "bg-[#F59E0B]",
    value: "2.4 GB",
    label: "Total Size",
  },
];

export default function StarredStatsCards() {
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
              {sublabel && (
                <>
                  <br />
                  {sublabel}
                </>
              )}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
