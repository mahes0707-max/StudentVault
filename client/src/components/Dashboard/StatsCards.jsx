import React from "react";
import { FileText, Folder, Users, Star, ArrowUp } from "lucide-react";

const stats = [
  {
    icon: FileText,
    iconBg: "bg-[#3B82F6]/20",
    iconColor: "text-[#3B82F6]",
    value: "128",
    label: "Total Files",
    trend: "12 this week",
  },
  {
    icon: Folder,
    iconBg: "bg-[#22C55E]/20",
    iconColor: "text-[#22C55E]",
    value: "24",
    label: "Total Folders",
    trend: "3 this week",
  },
  {
    icon: Users,
    iconBg: "bg-[#8B5CF6]/20",
    iconColor: "text-[#8B5CF6]",
    value: "7",
    label: "Shared Links",
    trend: "2 this week",
  },
  {
    icon: Star,
    iconBg: "bg-[#F59E0B]/20",
    iconColor: "text-[#F59E0B]",
    value: "15",
    label: "Favorites",
    trend: "5 this week",
  },
];

export default function StatsCards() {
  return (
  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
    {stats.map(
      ({ icon: Icon, iconBg, iconColor, value, label, trend }) => (
        <div
          key={label}
          className="rounded-[20px] border border-white/10 bg-[#1E1B4B]/60 p-6"
        >
          <span
            className={`flex items-center justify-center w-11 h-11 rounded-xl ${iconBg} mb-4`}
          >
            <Icon className={`w-5 h-5 ${iconColor}`} />
          </span>

          <h3 className="text-4xl font-bold text-white">{value}</h3>

          <p className="mt-2 text-[#94A3B8]">{label}</p>

          <p className="mt-4 flex items-center gap-1 text-sm text-green-400">
            <ArrowUp className="w-4 h-4" />
            {trend}
          </p>
        </div>
      )
    )}
  </div>
);
}
