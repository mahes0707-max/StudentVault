import React from "react";
import {
  ArrowLeft,
  HardDrive,
  FileText,
  StickyNote,
  Presentation,
  FileSpreadsheet,
  FileArchive,
  File,
} from "lucide-react";
import StorageBreakdown from "./StorageBreakdown";
import StorageChart from "./StorageChart";

const TOTAL_STORAGE_GB = 20;
const USED_STORAGE_GB = 8.45;
const AVAILABLE_STORAGE_GB = 11.55;
const USAGE_PERCENT = 42.25;

const categories = [
  {
    name: "Documents",
    value: 2.4,
    icon: FileText,
    color: "#8B5CF6",
    count: 24,
  },
  {
    name: "Notes",
    value: 1.85,
    icon: StickyNote,
    color: "#60A5FA",
    count: 38,
  },
  {
    name: "Presentations",
    value: 1.2,
    icon: Presentation,
    color: "#FB923C",
    count: 12,
  },
  {
    name: "Spreadsheets",
    value: 0.95,
    icon: FileSpreadsheet,
    color: "#34D399",
    count: 9,
  },
  {
    name: "ZIP / Archives",
    value: 1.75,
    icon: FileArchive,
    color: "#C084FC",
    count: 6,
  },
  {
    name: "Other Files",
    value: 0.3,
    icon: File,
    color: "#94A3B8",
    count: 15,
  },
];

export default function Storage({ onBack, onManageFiles }) {
  const handleBack = () => {
    if (onBack) onBack();
    else if (typeof window !== "undefined") window.history.back();
  };

  return (
    <div className="min-h-screen bg-[#0F172A] px-4 py-6 sm:px-8 sm:py-8">
      <div className="max-w-5xl mx-auto">
        {/* Page Header */}
        <div className="mb-6">
          <button
            type="button"
            onClick={handleBack}
            className="inline-flex items-center gap-2 text-sm text-[#94A3B8] hover:text-white transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>

          <h1 className="text-2xl font-semibold text-white">Storage</h1>
          <p className="text-sm text-[#94A3B8] mt-1">
            View your storage usage and manage your files
          </p>
        </div>

        {/* Main Storage Summary Card */}
        <div className="bg-[#1E1B4B]/60 border border-white/10 rounded-[20px] p-6 sm:p-8 mb-6">
          <div className="flex items-center gap-3 mb-5">
            <span className="flex items-center justify-center w-11 h-11 rounded-xl bg-[#8B5CF6]/15">
              <HardDrive className="w-5 h-5 text-[#8B5CF6]" strokeWidth={1.8} />
            </span>
            <div>
              <h2 className="text-base font-semibold text-white">Storage Used</h2>
              <p className="text-sm text-[#94A3B8]">
                {USED_STORAGE_GB.toFixed(2)} GB of {TOTAL_STORAGE_GB} GB used
              </p>
            </div>
          </div>

          <div className="w-full h-3 rounded-full bg-white/5 overflow-hidden mb-3">
            <div
              className="h-full rounded-full bg-[#8B5CF6]"
              style={{ width: `${USAGE_PERCENT}%` }}
            />
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-white font-medium">{USAGE_PERCENT}% used</span>
            <span className="text-[#94A3B8]">
              {AVAILABLE_STORAGE_GB.toFixed(2)} GB available
            </span>
          </div>
        </div>

        {/* Breakdown + Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <StorageBreakdown categories={categories} />

          <div className="bg-[#1E1B4B]/60 border border-white/10 rounded-[20px] p-6 flex flex-col items-center justify-center">
            <h2 className="text-base font-semibold text-white self-start mb-5">
              Storage Distribution
            </h2>
            <StorageChart categories={categories} usedLabel={`${USED_STORAGE_GB.toFixed(2)} GB`} />
          </div>
        </div>

        {/* File Type Summary */}
        <div className="bg-[#1E1B4B]/60 border border-white/10 rounded-[20px] p-6 mb-6">
          <h2 className="text-base font-semibold text-white mb-5">File Type Summary</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <div
                  key={cat.name}
                  className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl p-4 hover:bg-white/[0.08] transition-colors"
                >
                  <span
                    className="flex items-center justify-center w-10 h-10 rounded-lg shrink-0"
                    style={{ backgroundColor: `${cat.color}1A` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: cat.color }} strokeWidth={1.8} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm text-white font-medium truncate">{cat.name}</p>
                    <p className="text-xs text-[#94A3B8] mt-0.5">
                      {cat.count} files &bull; {cat.value.toFixed(2)} GB
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Storage Information */}
        <div className="bg-[#1E1B4B]/60 border border-white/10 rounded-[20px] p-6 mb-6">
          <h2 className="text-base font-semibold text-white mb-5">Storage Information</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-center justify-between border-b border-white/5 sm:border-b-0 pb-3 sm:pb-0">
              <span className="text-sm text-[#94A3B8]">Total Storage</span>
              <span className="text-sm text-white font-medium">{TOTAL_STORAGE_GB} GB</span>
            </div>
            <div className="flex items-center justify-between border-b border-white/5 sm:border-b-0 pb-3 sm:pb-0">
              <span className="text-sm text-[#94A3B8]">Used Storage</span>
              <span className="text-sm text-white font-medium">
                {USED_STORAGE_GB.toFixed(2)} GB
              </span>
            </div>
            <div className="flex items-center justify-between border-b border-white/5 sm:border-b-0 pb-3 sm:pb-0">
              <span className="text-sm text-[#94A3B8]">Available Storage</span>
              <span className="text-sm text-white font-medium">
                {AVAILABLE_STORAGE_GB.toFixed(2)} GB
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#94A3B8]">Usage</span>
              <span className="text-sm text-white font-medium">{USAGE_PERCENT}%</span>
            </div>
          </div>
        </div>

       
      </div>
    </div>
  );
}
