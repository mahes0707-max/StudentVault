import React from "react";
import { FileText, Folder, GraduationCap, Cloud } from "lucide-react";

export default function WelcomeCard({ name = "Maheswaran", totalFiles = 128, totalFolders = 24 }) {
  return (
    <div className="relative overflow-hidden rounded-[20px] bg-gradient-to-br from-[#312a6b] via-[#241f52] to-[#1E1B4B] border border-white/10 p-4 sm:p-5 lg:p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -right-10 w-64 h-64 bg-[#8B5CF6]/25 rounded-full blur-3xl"
      />

      <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="flex-1">
          <p className="text-sm text-[#c7b3f9] mb-1.5">Welcome back,</p>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            {name}! <span aria-hidden="true">👋</span>
          </h1>
          <p className="text-sm sm:text-base text-[#94A3B8] max-w-sm leading-relaxed mb-6">
            Organize, access and share your study materials in one secure
            place.
          </p>

          <div className="flex items-wrap gap-3">
            <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl px-4 py-3">
              <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-[#8B5CF6]/20">
                <FileText className="w-4 h-4 text-[#8B5CF6]" />
              </span>
              <div>
                <p className="text-base font-bold text-white leading-none">
                  {totalFiles}
                </p>
                <p className="text-xs text-[#94A3B8] mt-1">Total Files</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl px-4 py-3">
              <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-[#F59E0B]/20">
                <Folder className="w-4 h-4 text-[#F59E0B]" />
              </span>
              <div>
                <p className="text-base font-bold text-white leading-none">
                  {totalFolders}
                </p>
                <p className="text-xs text-[#94A3B8] mt-1">Folders</p>
              </div>
            </div>
          </div>
        </div>

        {/* Illustration */}
        <div className="hidden lg:flex items-center justify-center shrink-0 w-40 h-40 xl:w-44 xl:h-44 relative">
          <Cloud className="absolute top-2 left-2 w-10 h-10 text-white/20" />
          <div className="relative w-32 h-28 rounded-2xl bg-gradient-to-br from-[#8B5CF6] to-[#6D4FD1] shadow-xl shadow-[#8B5CF6]/30 flex items-center justify-center">
            <FileText className="w-10 h-10 text-white/90" />
            <span className="absolute -top-3 -right-3 flex items-center justify-center w-11 h-11 rounded-xl bg-[#F59E0B] shadow-lg">
              <GraduationCap className="w-5 h-5 text-white" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
