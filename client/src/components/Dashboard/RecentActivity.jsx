import React from "react";
import { Link } from "react-router-dom";
import { UploadCloud, Folder, Share2, Trash2, Link2 } from "lucide-react";
import RecentActivityFullView from "../RecentActivity/RecentActivityFullView";
const activities = [
  {
    icon: UploadCloud,
    iconBg: "bg-[#22C55E]/20",
    iconColor: "text-[#22C55E]",
    text: "You uploaded",
    highlight: "Operating Systems Notes.pdf",
    time: "2 hours ago",
  },
  {
    icon: Folder,
    iconBg: "bg-[#3B82F6]/20",
    iconColor: "text-[#3B82F6]",
    text: 'You created folder',
    highlight: '"Semester 5 Notes"',
    time: "Yesterday",
  },
  {
    icon: Share2,
    iconBg: "bg-[#22C55E]/20",
    iconColor: "text-[#22C55E]",
    text: "You shared",
    highlight: "Resume.pdf",
    time: "2 days ago",
  },
  {
    icon: Trash2,
    iconBg: "bg-red-500/20",
    iconColor: "text-red-400",
    text: "You deleted",
    highlight: "Old Assignment.docx",
    time: "3 days ago",
  },
  {
    icon: Link2,
    iconBg: "bg-[#8B5CF6]/20",
    iconColor: "text-[#8B5CF6]",
    text: "You generated a",
    highlight: "secure share link",
    time: "5 days ago",
  },
];

export default function RecentActivity() {
  return (
    <div className="bg-[#1E1B4B]/60 border border-white/10 rounded-[20px] p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-base font-semibold text-white">Recent Activity</h2>
        <Link
          to="/dashboard/recent-activity"
          className="text-sm font-medium text-[#8B5CF6] hover:text-[#c7b3f9] transition-colors"
        >
          View all
        </Link>
      </div>

      <ol className="relative space-y-6 before:absolute before:left-[17px] before:top-2 before:bottom-2 before:w-px before:bg-white/10">
        {activities.map(({ icon: Icon, iconBg, iconColor, text, highlight, time }, index) => (
          <li key={index} className="relative flex items-start gap-4 pl-0">
            <span className={`relative z-10 flex items-center justify-center w-9 h-9 rounded-full ${iconBg} shrink-0`}>
              <Icon className={`w-4 h-4 ${iconColor}`} />
            </span>
            <div className="flex-1 flex items-center justify-between gap-3 pt-1.5">
              <p className="text-sm text-[#94A3B8] leading-snug">
                {text} <span className="text-white font-medium">{highlight}</span>
              </p>
              <span className="text-xs text-[#94A3B8] whitespace-nowrap shrink-0">
                {time}
              </span>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
