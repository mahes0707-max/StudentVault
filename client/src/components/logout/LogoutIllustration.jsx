import React from "react";
import { DoorOpen, ArrowRight, Leaf, Plus, Circle } from "lucide-react";

const decorations = [
  { icon: Plus, top: "6%", left: "30%", size: "w-4 h-4" },
  { icon: Plus, top: "8%", left: "68%", size: "w-4 h-4" },
  { icon: Circle, top: "22%", left: "68%", size: "w-4 h-4" },
  { icon: Circle, top: "24%", left: "12%", size: "w-3 h-3" },
  { icon: Plus, top: "36%", left: "5%", size: "w-3.5 h-3.5" },
  { icon: Plus, top: "26%", left: "88%", size: "w-3.5 h-3.5" },
  { icon: Plus, top: "40%", left: "92%", size: "w-3.5 h-3.5" },
];

export default function LogoutIllustration() {
  return (
    <div className="relative w-full max-w-xs mx-auto aspect-square flex items-center justify-center">
      {/* Concentric glow rings */}
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-full border border-[#8B5CF6]/10"
      />
      <div
        aria-hidden="true"
        className="absolute inset-[12%] rounded-full border border-[#8B5CF6]/10"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.18),transparent_65%)]"
      />

      {/* Scattered decorative shapes */}
      {decorations.map(({ icon: Icon, top, left, size }, i) => (
        <Icon
          key={i}
          aria-hidden="true"
          className={`absolute ${size} text-[#8B5CF6]/40`}
          style={{ top, left }}
        />
      ))}

      {/* Door + arrow */}
      <div className="relative flex items-center justify-center">
        <div className="relative flex items-center justify-center w-36 h-36 rounded-3xl bg-gradient-to-br from-[#1E1B4B] to-[#0F172A] border border-[#8B5CF6]/20 shadow-[0_0_60px_-15px_rgba(139,92,246,0.5)]">
          <DoorOpen className="w-16 h-16 text-white" strokeWidth={1.5} />
        </div>
        <span className="absolute -right-5 flex items-center justify-center w-10 h-10 rounded-full bg-[#8B5CF6] shadow-lg shadow-[#8B5CF6]/40">
          <ArrowRight className="w-5 h-5 text-white" />
        </span>
      </div>

      {/* Plant */}
      <span className="absolute bottom-[14%] right-[16%] flex items-center justify-center w-9 h-9 rounded-xl bg-[#1E1B4B] border border-white/10">
        <Leaf className="w-4 h-4 text-[#22C55E]" />
      </span>
    </div>
  );
}
