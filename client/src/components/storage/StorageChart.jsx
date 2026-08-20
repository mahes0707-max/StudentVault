import React from "react";

const RADIUS = 70;
const STROKE_WIDTH = 18;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function StorageChart({ categories, usedLabel = "8.45 GB" }) {
  const totalValue = categories.reduce((sum, cat) => sum + cat.value, 0);

  let cumulative = 0;
  const segments = categories.map((cat) => {
    const percent = totalValue > 0 ? (cat.value / totalValue) * 100 : 0;
    const length = (percent / 100) * CIRCUMFERENCE;
    const dashoffset = -cumulative;
    cumulative += length;
    return { ...cat, percent, length, dashoffset };
  });

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-52 h-52 sm:w-56 sm:h-56">
        <svg viewBox="0 0 200 200" className="w-full h-full -rotate-90">
          {/* Track */}
          <circle
            cx="100"
            cy="100"
            r={RADIUS}
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth={STROKE_WIDTH}
          />

          {/* Segments */}
          {segments.map((seg) => (
            <circle
              key={seg.name}
              cx="100"
              cy="100"
              r={RADIUS}
              fill="none"
              stroke={seg.color}
              strokeWidth={STROKE_WIDTH}
              strokeDasharray={`${seg.length} ${CIRCUMFERENCE - seg.length}`}
              strokeDashoffset={seg.dashoffset}
              strokeLinecap="butt"
            />
          ))}
        </svg>

        {/* Center label */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-semibold text-white">{usedLabel}</span>
          <span className="text-sm text-[#94A3B8] mt-0.5">Used</span>
        </div>
      </div>

      {/* Legend */}
      <div className="grid grid-cols-2 gap-x-6 gap-y-2 mt-6">
        {categories.map((cat) => (
          <div key={cat.name} className="flex items-center gap-2">
            <span
              className="w-2.5 h-2.5 rounded-full shrink-0"
              style={{ backgroundColor: cat.color }}
            />
            <span className="text-xs text-[#94A3B8] truncate">{cat.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
