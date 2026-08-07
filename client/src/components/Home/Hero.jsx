import React from "react";
import {
  ArrowRight,
  NotebookPen,
  FolderOpen,
  TrendingUp,
  FileUser,
} from "lucide-react";

const floatingCards = [
  {
    icon: NotebookPen,
    iconBg: "bg-[#8B5CF6]",
    title: "Smart Notes",
    subtitle: "5000+ Notes",
    position: "top-0 left-0 sm:left-4",
  },
  {
    icon: FolderOpen,
    iconBg: "bg-[#3B82F6]",
    title: "Resources",
    subtitle: "1000+ Files",
    position: "top-2 right-0 sm:right-2",
  },
  {
    icon: TrendingUp,
    iconBg: "bg-[#22C55E]",
    title: "Placement",
    subtitle: "Top Companies",
    position: "bottom-24 left-0 sm:-left-2",
  },
  {
    icon: FileUser,
    iconBg: "bg-[#F59E0B]",
    title: "Resume Builder",
    subtitle: "Create ATS Resume",
    position: "bottom-6 right-0 sm:right-0",
  },
];

const avatarColors = ["#8B5CF6", "#3B82F6", "#22C55E", "#F59E0B"];

export default function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden bg-[#1e1b4b] pt-14 pb-16 md:pt-20 md:pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-8 items-center">
          {/* Left: copy */}
          <div>
            <p className="text-sm font-semibold text-[#8B5CF6] mb-3">
              StudentVault
            </p>

            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.15] mb-5">
              Study Smarter.
              <br />
              Build Your <span className="text-[#8B5CF6]">Future.</span>
            </h1>

            <p className="text-base text-[#94A3B8] max-w-md mb-8 leading-relaxed">
              Your one-stop platform for notes, resources, placement
              preparation, and career growth.
            </p>

            <div className="flex flex-col sm:flex-row items-start gap-4 mb-9">
              <a
                href="#modules"
                className="group inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-[#8B5CF6] hover:bg-[#7c4fe0] text-white font-semibold px-6 py-3 rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                Get Started
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href="#features"
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto border border-white/20 hover:border-white/40 hover:bg-white/5 text-white font-semibold px-6 py-3 rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
              >
                Explore Resources
              </a>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex -space-x-3">
                {avatarColors.map((color, i) => (
                  <span
                    key={i}
                    className="w-9 h-9 rounded-full border-2 border-[#0F172A] flex items-center justify-center text-xs font-semibold text-white"
                    style={{ backgroundColor: color }}
                  >
                    {String.fromCharCode(65 + i)}
                  </span>
                ))}
              </div>
              <p className="text-sm text-[#94A3B8]">
                Join 10,000+ students
                <br className="hidden sm:block" /> already learning smarter
              </p>
            </div>
          </div>

          {/* Right: illustration placeholder with floating cards */}
          <div className="relative flex items-center justify-center py-6">
            <div className="relative w-full max-w-sm aspect-[4/5] rounded-[2rem] bg-gradient-to-b from-[#1E1B4B] to-[#0F172A] border border-white/10 flex items-center justify-center overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(139,92,246,0.25),transparent_60%)]"
              />
              {/* Illustration placeholder — swap for the student-with-laptop artwork */}
              <div className="relative flex flex-col items-center gap-3 text-[#94A3B8]">
                <div className="w-24 h-24 rounded-3xl bg-[#8B5CF6]/20 border border-[#8B5CF6]/30 flex items-center justify-center">
                  <NotebookPen className="w-10 h-10 text-[#8B5CF6]" />
                </div>
                <span className="text-xs uppercase tracking-widest text-center px-6">
                  Student illustration goes here
                </span>
              </div>
            </div>

            {/* Floating feature cards */}
            {floatingCards.map(({ icon: Icon, iconBg, title, subtitle, position }) => (
              <div
                key={title}
                className={`hidden sm:flex absolute ${position} bg-[#1E1B4B] border border-white/10 shadow-xl rounded-2xl px-4 py-3 items-center gap-3`}
              >
                <span className={`flex items-center justify-center w-9 h-9 rounded-xl ${iconBg}`}>
                  <Icon className="w-4 h-4 text-white" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-white leading-none">
                    {title}
                  </p>
                  <p className="text-xs text-[#94A3B8] mt-1">{subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
