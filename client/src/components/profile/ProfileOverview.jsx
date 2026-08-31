import React from "react";
import {
  FileText,
  Folder,
  Star,
  Clock,
  ArrowUp,
} from "lucide-react";

export default function ProfileOverview({ overview }) {

  const stats = [
    {
      icon: FileText,
      iconBg: "bg-[#8B5CF6]",
      value: overview?.totalFiles ?? 0,
      label: "Total Files",
      trend: "Total files",
    },
    {
      icon: Folder,
      iconBg: "bg-[#22C55E]",
      value: overview?.totalFolders ?? 0,
      label: "Total Folders",
      trend: "Total folders",
    },
    {
      icon: Star,
      iconBg: "bg-[#F59E0B]",
      value: overview?.starredItems ?? 0,
      label: "Starred Items",
      trend: "Starred items",
    },
    {
      icon: Clock,
      iconBg: "bg-[#3B82F6]",
      value: overview?.recentItems ?? 0,
      label: "Recent Items",
      trend: "Last 7 days",
    },
  ];

  return (
    <div className="bg-[#1E1B4B]/60 border border-white/10 rounded-[20px] p-6 h-full">

      <h2 className="text-lg font-semibold text-white mb-5">
        Profile Overview
      </h2>

      <div className="grid grid-cols-2 gap-4">

        {stats.map(
          ({
            icon: Icon,
            iconBg,
            value,
            label,
            trend,
          }) => (
            <div
              key={label}
              className="bg-white/5 border border-white/10 rounded-2xl p-4"
            >

              <span
                className={`inline-flex items-center justify-center w-10 h-10 rounded-xl ${iconBg} mb-3`}
              >
                <Icon className="w-5 h-5 text-white" />
              </span>

              <p className="text-2xl font-extrabold text-white leading-none">
                {value}
              </p>

              <p className="text-sm text-[#94A3B8] mt-1.5">
                {label}
              </p>

              <p className="flex items-center gap-1 text-xs text-green-400 mt-1">
                <ArrowUp className="w-3 h-3" />
                {trend}
              </p>

            </div>
          )
        )}

      </div>
    </div>
  );
}