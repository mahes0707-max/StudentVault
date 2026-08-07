import React from "react";
import { UploadCloud, FolderPlus, Link2, Search } from "lucide-react";

const actions = [
  {
    icon: UploadCloud,
    iconBg: "bg-gradient-to-br from-[#8B5CF6] to-[#6D4FD1]",
    title: "Upload File",
    description: "Add files to your vault",
  },
  {
    icon: FolderPlus,
    iconBg: "bg-gradient-to-br from-[#3B82F6] to-[#2563EB]",
    title: "Create Folder",
    description: "Organize your files",
  },
  {
    icon: Link2,
    iconBg: "bg-gradient-to-br from-[#22C55E] to-[#16A34A]",
    title: "Share File",
    description: "Generate shareable link",
  },
  {
    icon: Search,
    iconBg: "bg-gradient-to-br from-[#F59E0B] to-[#D97706]",
    title: "Recent Files",
    description: "View all your files",
  },
];

export default function QuickActions() {
  return (
  <div className="rounded-[20px] border border-white/10 bg-[#1E1B4B]/60 p-6">
    <h2 className="mb-5 text-lg font-semibold text-white">
      Quick Actions
    </h2>

    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
      {actions.map(({ icon: Icon, iconBg, title, description }) => (
        <button
          key={title}
          className="group rounded-2xl border border-white/10 bg-white/5 p-6 text-left transition hover:border-[#8B5CF6]/40 hover:bg-white/10"
        >
          <span
            className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl ${iconBg}`}
          >
            <Icon className="h-5 w-5 text-white" />
          </span>

          <h3 className="text-lg font-semibold text-white">
            {title}
          </h3>

          <p className="mt-2 text-sm text-[#94A3B8]">
            {description}
          </p>
        </button>
      ))}
    </div>
  </div>
);
}
