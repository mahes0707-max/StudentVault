import React, { useEffect, useRef, useState } from "react";
import {
  FileText,
  Presentation,
  FileSpreadsheet,
  File,
  Star,
  Download,
  Share2,
  Trash2,
  MoreVertical,
  Link2,
} from "lucide-react";

const fileTypeStyles = {
  PDF: { icon: FileText, bg: "bg-red-500/15", color: "text-red-400" },
  PPTX: { icon: Presentation, bg: "bg-orange-500/15", color: "text-orange-400" },
  XLSX: { icon: FileSpreadsheet, bg: "bg-green-500/15", color: "text-green-400" },
  DOCX: { icon: FileText, bg: "bg-blue-500/15", color: "text-blue-400" },
  Other: { icon: File, bg: "bg-[#8B5CF6]/15", color: "text-[#8B5CF6]" },
};

const initialFiles = [
  {
    id: 1,
    name: "Operating Systems Notes.pdf",
    type: "PDF",
    size: "2.4 MB",
    modified: "2 hours ago",
    starred: false,
  },
  {
    id: 2,
    name: "DBMS PPT.pptx",
    type: "PPTX",
    size: "3.2 MB",
    modified: "Yesterday",
    starred: true,
  },
  {
    id: 3,
    name: "Resume.pdf",
    type: "PDF",
    size: "0.6 MB",
    modified: "2 days ago",
    starred: false,
  },
  {
    id: 4,
    name: "DSA Sheet.xlsx",
    type: "XLSX",
    size: "1.2 MB",
    modified: "3 days ago",
    starred: false,
  },
  {
    id: 5,
    name: "Python Notes.pdf",
    type: "PDF",
    size: "1.8 MB",
    modified: "5 days ago",
    starred: false,
  },
];

export default function RecentFilesTable() {
  const [files, setFiles] = useState(initialFiles);
  const [openMenuId, setOpenMenuId] = useState(null);
  const menuRef = useRef(null);
  const toggleStar = (id) => {
    setFiles((prev) =>
      prev.map((f) => (f.id === id ? { ...f, starred: !f.starred } : f))
    );
  };

  const handleDelete = (id) => {
  setFiles((prev) => prev.filter((file) => file.id !== id));
  setOpenMenuId(null);
};

useEffect(() => {
  const handleOutsideClick = (event) => {
    if (
      menuRef.current &&
      !menuRef.current.contains(event.target)
    ) {
      setOpenMenuId(null);
    }
  };

  document.addEventListener("mousedown", handleOutsideClick);

  return () => {
    document.removeEventListener("mousedown", handleOutsideClick);
  };
}, []);

  return (
    <div className="bg-[#1E1B4B]/60 border border-white/10 rounded-[20px] p-4 sm:p-6 overflow-hidden">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-base font-semibold text-white">Recent Files</h2>
        <a href="/dashboard/recent" className="text-sm font-medium text-[#8B5CF6] hover:text-[#c7b3f9] transition-colors">
          View all
        </a>
      </div>

      <div className="w-full overflow-x-auto scrollbar-thin scrollbar-thumb-[#8B5CF6]/50 scrollbar-track-transparent">
        <table className="min-w-[720px] w-full text-left">
          <thead>
            <tr className="text-xs text-[#94A3B8] uppercase tracking-wide">
              <th className="font-medium px-2 pb-3">Name</th>
              <th className="font-medium px-2 pb-3">Type</th>
              <th className="font-medium px-2 pb-3">Size</th>
              <th className="font-medium px-2 pb-3">Modified</th>
              <th className="font-medium px-2 pb-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {files.map((file) => {
              const style = fileTypeStyles[file.type] || fileTypeStyles.Other;
              const Icon = style.icon;
              const isMenuOpen = openMenuId === file.id;

              return (
                <tr key={file.id} className="group hover:bg-white/[0.03] transition-colors">
                  <td className="px-2 py-3.5">
                    <div className="flex items-center gap-3">
                      <span className={`flex items-center justify-center w-9 h-9 rounded-lg ${style.bg} shrink-0`}>
                        <Icon className={`w-4 h-4 ${style.color}`} />
                      </span>
                      <span className="text-sm font-medium text-white whitespace-nowrap">
                        {file.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-2 py-3.5 text-sm text-[#94A3B8]">{file.type}</td>
                  <td className="px-2 py-3.5 text-sm text-[#94A3B8]">{file.size}</td>
                  <td className="px-2 py-3.5 text-sm text-[#94A3B8]">{file.modified}</td>
                  <td className="px-2 py-3.5">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => toggleStar(file.id)}
                        aria-label={file.starred ? "Remove from starred" : "Add to starred"}
                        aria-pressed={file.starred}
                        className="flex items-center justify-center w-8 h-8 rounded-lg hover:bg-white/10 transition-colors"
                      >
                        <Star
                          className={`w-4 h-4 ${
                            file.starred ? "fill-[#F59E0B] text-[#F59E0B]" : "text-[#94A3B8]"
                          }`}
                        />
                      </button>

                      <div
                            ref={isMenuOpen ? menuRef : null}
                            className="relative"
                          >
                        <button
                          type="button"
                          onClick={() => setOpenMenuId(isMenuOpen ? null : file.id)}
                          aria-label="More actions"
                          aria-expanded={isMenuOpen}
                          className="flex items-center justify-center w-8 h-8 rounded-lg hover:bg-white/10 transition-colors"
                        >
                          <MoreVertical className="w-4 h-4 text-[#94A3B8]" />
                        </button>

                        {isMenuOpen && (
                          <div className="absolute right-0 top-9 w-40 bg-[#1E1B4B] border border-white/10 rounded-xl shadow-xl py-1.5 z-20">
                            <button className="flex items-center gap-2.5 w-full px-3.5 py-2 text-sm text-white hover:bg-white/5">
                              <Download className="w-4 h-4" />
                              Download
                            </button>
                            <button className="flex items-center gap-2.5 w-full px-3.5 py-2 text-sm text-white hover:bg-white/5">
                              <Share2 className="w-4 h-4" />
                              Copy Link
                            </button>
                            <button
                                type="button"
                                onClick={() => handleDelete(file.id)}
                                className="flex items-center gap-2.5 w-full px-3.5 py-2 text-sm text-red-400 hover:bg-white/5"
                              >
                                <Trash2 className="w-4 h-4" />
                                Delete
                              </button>
                            <button className="flex items-center gap-2.5 w-full px-3.5 py-2 text-sm text-white hover:bg-white/5">
                              <Link2 className="w-4 h-4" />
                              Rename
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
