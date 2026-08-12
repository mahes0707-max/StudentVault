import React from "react";
import { Info } from "lucide-react";

export default function TrashInfoBanner() {
  return (
    <div className="flex items-center justify-between gap-4 bg-[#8B5CF6]/10 border border-[#8B5CF6]/25 rounded-2xl px-5 py-4">
      <div className="flex items-center gap-3">
        <Info className="w-5 h-5 text-[#8B5CF6] shrink-0" />
        <p className="text-sm text-white/90">
          Items in trash will be automatically deleted after 30 days.
        </p>
      </div>
    
    </div>
  );
}
