import React from "react";

export default function StorageBreakdown({ categories }) {
  const totalValue = categories.reduce((sum, cat) => sum + cat.value, 0);

  return (
    <div className="bg-[#1E1B4B]/60 border border-white/10 rounded-[20px] p-6">
      <h2 className="text-base font-semibold text-white mb-5">Storage Breakdown</h2>

      <div className="space-y-5">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const percent = totalValue > 0 ? (cat.value / totalValue) * 100 : 0;

          return (
            <div key={cat.name}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className="flex items-center justify-center w-8 h-8 rounded-lg shrink-0"
                    style={{ backgroundColor: `${cat.color}1A` }}
                  >
                    <Icon className="w-4 h-4" style={{ color: cat.color }} strokeWidth={1.8} />
                  </span>
                  <span className="text-sm text-white truncate">{cat.name}</span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-sm text-white font-medium">
                    {cat.value.toFixed(2)} GB
                  </span>
                  <span className="text-xs text-[#94A3B8] w-10 text-right">
                    {percent.toFixed(1)}%
                  </span>
                </div>
              </div>

              <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${percent}%`, backgroundColor: cat.color }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
