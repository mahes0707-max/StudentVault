import React from "react";
import { Folder, Share2, Download, Star, ArrowUpRight } from "lucide-react";

const activity = [
  {
    id: 1,
    name: "Data Structures Notes.pdf",
    type: "File",
    action: "You uploaded",
    time: "2 hours ago",
    iconKind: "badge",
    badgeLabel: "PDF",
    badgeBg: "bg-red-500",
  },
  {
    id: 2,
    name: "Semester 4 Notes",
    type: "Folder",
    action: "You created",
    time: "Yesterday",
    iconKind: "folder",
  },
  {
    id: 3,
    name: "Operating System Notes.docx",
    type: "File",
    action: "You shared",
    time: "2 days ago",
    iconKind: "action",
    icon: Share2,
    iconBg: "bg-green-500",
  },
  {
    id: 4,
    name: "DBMS Important Questions.pptx",
    type: "File",
    action: "You downloaded",
    time: "3 days ago",
    iconKind: "action",
    icon: Download,
    iconBg: "bg-[#8B5CF6]",
  },
  {
    id: 5,
    name: "Discrete Mathematics Formula.xlsx",
    type: "File",
    action: "You starred",
    time: "3 days ago",
    iconKind: "action",
    icon: Star,
    iconBg: "bg-[#F59E0B]",
  },
];

export default function ProfileActivity() {
  return (
    <div className="bg-[#1E1B4B]/60 border border-white/10 rounded-[20px] p-6">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-lg font-semibold text-white">Recent Activity</h2>
        <a
          href="#"
          className="inline-flex items-center gap-1 text-sm font-medium text-[#8B5CF6] hover:text-[#c7b3f9] transition-colors"
        >
          View all
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>

      <div className="overflow-x-auto -mx-2">
        <table className="w-full min-w-[600px] text-left">
          <thead>
            <tr className="text-xs text-[#94A3B8] uppercase tracking-wide">
              <th className="font-medium px-2 pb-3">Name</th>
              <th className="font-medium px-2 pb-3">Type</th>
              <th className="font-medium px-2 pb-3">Action</th>
              <th className="font-medium px-2 pb-3">Time</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {activity.map((item) => (
              <tr
                key={item.id}
                className="hover:bg-white/[0.03] transition-colors"
              >
                <td className="px-2 py-3.5">
                  <div className="flex items-center gap-3">
                    {item.iconKind === "badge" && (
                      <span
                        className={`flex items-center justify-center w-9 h-9 rounded-lg ${item.badgeBg} shrink-0`}
                      >
                        <span className="text-[10px] font-bold text-white tracking-tight">
                          {item.badgeLabel}
                        </span>
                      </span>
                    )}
                    {item.iconKind === "folder" && (
                      <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-blue-500 shrink-0">
                        <Folder className="w-4 h-4 text-white" fill="white" />
                      </span>
                    )}
                    {item.iconKind === "action" && (
                      <span
                        className={`flex items-center justify-center w-9 h-9 rounded-full ${item.iconBg} shrink-0`}
                      >
                        <item.icon className="w-4 h-4 text-white" />
                      </span>
                    )}
                    <span className="text-sm font-medium text-white truncate">
                      {item.name}
                    </span>
                  </div>
                </td>
                <td className="px-2 py-3.5 text-sm text-[#94A3B8]">
                  {item.type}
                </td>
                <td className="px-2 py-3.5 text-sm text-[#94A3B8]">
                  {item.action}
                </td>
                <td className="px-2 py-3.5 text-sm text-[#94A3B8]">
                  {item.time}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
