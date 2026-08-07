import React from "react";
import {
  NotebookPen,
  Folder,
  TrendingUp,
  FileEdit,
  Bot,
  ClipboardList,
  ArrowRight,
} from "lucide-react";

const modules = [
  { icon: NotebookPen, iconBg: "bg-[#8B5CF6]", title: "Smart Notes" },
  { icon: Folder, iconBg: "bg-[#3B82F6]", title: "Resources" },
  { icon: TrendingUp, iconBg: "bg-[#22C55E]", title: "Placement Tracker" },
  { icon: FileEdit, iconBg: "bg-[#F59E0B]", title: "Resume Builder" },
  { icon: Bot, iconBg: "bg-[#8B5CF6]", title: "AI Assistant" },
  { icon: ClipboardList, iconBg: "bg-[#3B82F6]", title: "Mock Tests" },
];

export default function Modules() {
  return (
    <section id="modules" className="bg-[#1e1b4b] py-16 md:py-24">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16">
        <h2 className="text-3xl sm:text-4xl font-bold text-white text-center mb-14">
          Explore <span className="text-[#8B5CF6]">Our Modules</span>
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
          {modules.map(({ icon: Icon, iconBg, title }) => (
            <a
              href="#"
              key={title}
              className="group flex flex-col items-center text-center bg-[#1E1B4B] border border-white/10 rounded-2xl p-6 transition-all duration-300 hover:border-[#8B5CF6]/50 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#8B5CF6]/10"
            >
              <div className={`flex items-center justify-center w-16 h-16 rounded-2xl ${iconBg} mb-4`}>
                <Icon className="w-7 h-7 text-white" />
              </div>
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-white">
                {title}
                <ArrowRight className="w-3.5 h-3.5 text-[#8B5CF6] transition-transform group-hover:translate-x-0.5" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
