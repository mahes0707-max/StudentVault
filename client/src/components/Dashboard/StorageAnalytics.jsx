import React from "react";
import Stoarge from "../storage/Storage";
export default function StorageAnalytics({ usedGB = 8.45, totalGB = 20 }) {
  const freeGB = +(totalGB - usedGB).toFixed(2);
  const percent = Math.round((usedGB / totalGB) * 100);

  const radius = 62;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percent / 100) * circumference;

  return (
    <div className="bg-[#1E1B4B]/60 border border-white/10 rounded-[20px] p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-base font-semibold text-white">Storage Usage</h2>
        <a href="/storage" className="text-sm font-medium text-[#8B5CF6] hover:text-[#c7b3f9] transition-colors">
          View details
        </a>
      </div>

      <div className="flex flex-col items-center lg:flex-row lg:items-center gap-8">
        <div className="relative w-36 h-36 sm:w-40 sm:h-40 shrink-0">
          <svg viewBox="0 0 144 144" className="w-36 h-36 sm:w-40 sm:h-40 -rotate-90">
            <circle
              cx="72"
              cy="72"
              r={radius}
              fill="none"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="14"
            />
            <circle
              cx="72"
              cy="72"
              r={radius}
              fill="none"
              stroke="url(#storage-gradient)"
              strokeWidth="14"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
            />
            <defs>
              <linearGradient id="storage-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#8B5CF6" />
                <stop offset="100%" stopColor="#c7b3f9" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-bold text-white">{percent}%</span>
            <span className="text-xs text-[#94A3B8] mt-0.5">Used</span>
          </div>
        </div>

        <div className="w-full grid grid-cols-3 lg:grid-cols-1 gap-4">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-[#8B5CF6]" />
            <div>
              <p className="text-xs text-[#94A3B8]">Used Space</p>
              <p className="text-sm font-semibold text-white">{usedGB} GB</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
            <div>
              <p className="text-xs text-[#94A3B8]">Free Space</p>
              <p className="text-sm font-semibold text-white">{freeGB} GB</p>
            </div>
          </div>
          <div className="pt-3 border-t border-white/10">
            <p className="text-xs text-[#94A3B8]">Total Storage</p>
            <p className="text-sm font-semibold text-white">{totalGB} GB</p>
          </div>
        </div>
      </div>
    </div>
  );
}
