import React from "react";
import { Star } from "lucide-react";

export default function StarredHeader({ onRemoveAll }) {
  return (
    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
      <div className="flex items-start gap-3">
        <Star className="w-7 h-7 fill-[#F59E0B] text-[#F59E0B] mt-0.5 shrink-0" />
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">Starred</h1>
          <p className="text-sm sm:text-base text-[#94A3B8] mt-1">
            Quick access to your important files and folders.
          </p>
        </div>
      </div>
    </div>
  );
}
