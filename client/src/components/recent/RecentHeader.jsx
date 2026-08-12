import React from "react";
import { Clock } from "lucide-react";

export default function RecentHeader() {
  return (
    <div className="flex items-start gap-3">
      <Clock className="w-7 h-7 text-[#8B5CF6] mt-0.5 shrink-0" />
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white">Recent</h1>
        <p className="text-sm sm:text-base text-[#94A3B8] mt-1">
          Quickly access your recently viewed and edited files.
        </p>
      </div>
    </div>
  );
}
