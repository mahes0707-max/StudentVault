import { BookOpen, FolderKanban, Briefcase, FileText, Sparkles, GraduationCap } from "lucide-react";
import { Outlet } from "react-router-dom";
const floatingCards = [
  { icon: <BookOpen size={18} />, label: "5000+ Notes", position: "left-[-10%] top-[12%]" },
  { icon: <FolderKanban size={18} />, label: "1000+ Resources", position: "right-[-8%] top-[28%]" },
  { icon: <Briefcase size={18} />, label: "120+ Companies", position: "left-[-6%] top-[52%]" },
  { icon: <FileText size={18} />, label: "50+ Templates", position: "right-[-10%] top-[68%]" },
  { icon: <Sparkles size={18} />, label: "AI Study Assistant", position: "left-[4%] top-[82%]" },
];

export default function AuthLayout() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-[#0F172A] lg:flex-row">
      <div className="relative flex w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#1E1B4B] via-[#312E81] to-[#0F172A] px-8 py-10 lg:w-[45%] lg:px-14 lg:py-14">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.15),transparent_55%)]" />

        <div className="relative z-10 flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/15 backdrop-blur-sm">
            <GraduationCap size={20} className="text-white" />
          </div>
          <span className="text-lg font-semibold tracking-tight text-white">
            StudentVault
          </span>
        </div>

        <div className="relative z-10 my-14 hidden max-w-sm md:block">
          <div className="relative mx-auto h-72 w-72">
            <div className="absolute inset-0 rounded-[2rem] border border-white/20 bg-white/10 backdrop-blur-md" />
            <div className="absolute inset-6 rounded-2xl border border-white/10 bg-white/5" />

            {floatingCards.map((card) => (
              <div
                key={card.label}
                className={`absolute ${card.position} flex items-center gap-2 rounded-xl border border-white/20 bg-white/15 px-3 py-2 text-xs font-medium text-white shadow-lg backdrop-blur-md`}
              >
                {card.icon}
                <span className="whitespace-nowrap">{card.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 max-w-md">
          <h1 className="text-3xl font-bold leading-tight text-white lg:text-4xl">
            Study Smarter.<br></br>
            Build Your Career.

          </h1>
          <p className="mt-4 text-sm leading-relaxed text-violet-100/90 lg:text-base">
            Access notes, learning resources,
            placement updates, resume builder
            and AI-powered tools — all in one place.
          </p>
        </div>
      </div>

      <div className="flex w-full flex-1 items-center justify-center px-6 py-12 lg:w-[55%] lg:px-16">
        <div className="w-full max-w-lg">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
