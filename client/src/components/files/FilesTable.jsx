import React, { useState } from "react";
import {
  Star,
  Users,
  MoreVertical,
  ExternalLink,
  Edit3,
  Download,
  Share2,
  Trash2,
  ChevronDown,
  List,
  LayoutGrid,
} from "lucide-react";

const fileTypeStyles = {
  PDF: { label: "PDF", bg: "bg-red-500" },
  DOCX: { label: "W", bg: "bg-blue-500" },
  PPTX: { label: "P", bg: "bg-orange-500" },
  XLSX: { label: "X", bg: "bg-green-500" },
  ZIP: { label: "#", bg: "bg-[#8B5CF6]" },
};

const initialFiles = [
  {
    id: 1,
    name: "Data Structures Notes.pdf",
    type: "PDF",
    size: "2.4 MB",
    modified: "2 hours ago",
    starred: true,
    shared: true,
  },
  {
    id: 2,
    name: "Operating System Notes.docx",
    type: "DOCX",
    size: "1.8 MB",
    modified: "Yesterday",
    starred: false,
    shared: false,
  },
  {
    id: 3,
    name: "DBMS Important Questions.pptx",
    type: "PPTX",
    size: "3.2 MB",
    modified: "2 days ago",
    starred: true,
    shared: true,
  },
  {
    id: 4,
    name: "Discrete Mathematics Formula.xlsx",
    type: "XLSX",
    size: "1.2 MB",
    modified: "3 days ago",
    starred: false,
    shared: false,
  },
  {
    id: 5,
    name: "Web Development Resources.zip",
    type: "ZIP",
    size: "24.5 MB",
    modified: "5 days ago",
    starred: false,
    shared: true,
  },
];

const menuActions = [
  { icon: ExternalLink, label: "Open" },
  { icon: Edit3, label: "Rename" },
  { icon: Download, label: "Download" },
  { icon: Share2, label: "Share" },
];

export default function FilesTable() {
  const [files, setFiles] = useState(initialFiles);
  const [openMenuId, setOpenMenuId] = useState(null);
  const [viewMode, setViewMode] = useState("list");

  const toggleStar = (id) => {
    setFiles((prev) =>
      prev.map((f) => (f.id === id ? { ...f, starred: !f.starred } : f))
    );
  };

  return (
    <div className="bg-[#1E1B4B]/60 border border-white/10 rounded-[20px] p-6">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-base font-semibold text-white">Files</h2>

        <div className="flex items-center gap-2">
          <button className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-sm text-white px-3.5 py-2 rounded-xl transition-colors">
            Sort by: <span className="font-medium">Name</span>
            <ChevronDown className="w-3.5 h-3.5 text-[#94A3B8]" />
          </button>

          <div className="flex items-center gap-1 bg-white/5 border border-white/10 rounded-xl p-1">
            <button
              onClick={() => setViewMode("list")}
              aria-label="List view"
              aria-pressed={viewMode === "list"}
              className={`flex items-center justify-center w-8 h-8 rounded-lg transition-colors ${
                viewMode === "list"
                  ? "bg-[#8B5CF6] text-white"
                  : "text-[#94A3B8] hover:text-white"
              }`}
            >
              <List className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode("grid")}
              aria-label="Grid view"
              aria-pressed={viewMode === "grid"}
              className={`flex items-center justify-center w-8 h-8 rounded-lg transition-colors ${
                viewMode === "grid"
                  ? "bg-[#8B5CF6] text-white"
                  : "text-[#94A3B8] hover:text-white"
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto -mx-2">
        <table className="w-full min-w-[760px] text-left">
          <thead>
            <tr className="text-xs text-[#94A3B8] uppercase tracking-wide">
              <th className="font-medium px-2 pb-3">Name</th>
              <th className="font-medium px-2 pb-3">Type</th>
              <th className="font-medium px-2 pb-3">Size</th>
              <th className="font-medium px-2 pb-3">Modified</th>
              <th className="font-medium px-2 pb-3">Shared</th>
              <th className="font-medium px-2 pb-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {files.map((file) => {
              const style = fileTypeStyles[file.type];
              const isMenuOpen = openMenuId === file.id;

              return (
                <tr
                  key={file.id}
                  className="group hover:bg-white/[0.03] transition-colors"
                >
                  <td className="px-2 py-3.5">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex items-center justify-center w-9 h-9 rounded-lg ${style.bg} shrink-0`}
                      >
                        <span className="text-[10px] font-bold text-white tracking-tight">
                          {style.label}
                        </span>
                      </span>
                      <span className="flex items-center gap-1.5 text-sm font-medium text-white truncate max-w-[200px] sm:max-w-none">
                        {file.name}
                        {file.starred && (
                          <Star className="w-3.5 h-3.5 fill-[#8B5CF6] text-[#8B5CF6] shrink-0" />
                        )}
                      </span>
                    </div>
                  </td>
                  <td className="px-2 py-3.5 text-sm text-[#94A3B8]">
                    {file.type}
                  </td>
                  <td className="px-2 py-3.5 text-sm text-[#94A3B8]">
                    {file.size}
                  </td>
                  <td className="px-2 py-3.5 text-sm text-[#94A3B8]">
                    {file.modified}
                  </td>
                  <td className="px-2 py-3.5">
                    {file.shared ? (
                      <span
                        className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#8B5CF6]/15"
                        aria-label="Shared"
                      >
                        <Users className="w-4 h-4 text-[#8B5CF6]" />
                      </span>
                    ) : (
                      <span className="text-sm text-[#94A3B8]" aria-label="Not shared">
                        —
                      </span>
                    )}
                  </td>
                  <td className="px-2 py-3.5">
                    <div className="flex items-center justify-end">
                      <div className="relative">
                        <button
                          onClick={() =>
                            setOpenMenuId(isMenuOpen ? null : file.id)
                          }
                          aria-label="More actions"
                          aria-expanded={isMenuOpen}
                          className="flex items-center justify-center w-8 h-8 rounded-lg hover:bg-white/10 transition-colors"
                        >
                          <MoreVertical className="w-4 h-4 text-[#94A3B8]" />
                        </button>

                        {isMenuOpen && (
                          <div className="absolute right-0 top-9 w-40 bg-[#1E1B4B] border border-white/10 rounded-xl shadow-xl py-1.5 z-20">
                            {menuActions.map(({ icon: ActionIcon, label }) => (
                              <button
                                key={label}
                                className="flex items-center gap-2.5 w-full px-3.5 py-2 text-sm text-white hover:bg-white/5"
                              >
                                <ActionIcon className="w-4 h-4" />
                                {label}
                              </button>
                            ))}
                            <button
                              onClick={() => {
                                toggleStar(file.id);
                                setOpenMenuId(null);
                              }}
                              className="flex items-center gap-2.5 w-full px-3.5 py-2 text-sm text-white hover:bg-white/5"
                            >
                              <Star className="w-4 h-4" />
                              {file.starred ? "Unstar" : "Star"}
                            </button>
                            <div className="my-1 border-t border-white/10" />
                            <button className="flex items-center gap-2.5 w-full px-3.5 py-2 text-sm text-red-400 hover:bg-white/5">
                              <Trash2 className="w-4 h-4" />
                              Delete
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
