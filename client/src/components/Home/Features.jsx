import React from "react";
import {
  NotebookPen,
  Folder,
  Briefcase,
  FileEdit,
  Brain,
  ClipboardList,
} from "lucide-react";

const features = [
  {
    icon: NotebookPen,
    iconBg: "bg-[#8B5CF6]",
    title: "Smart Notes",
    description: "Access high-quality notes for all subjects and semesters.",
  },
  {
    icon: Folder,
    iconBg: "bg-[#3B82F6]",
    title: "Resources",
    description: "Find important books, PYQs, PPTs, and cheat sheets.",
  },
  {
    icon: Briefcase,
    iconBg: "bg-[#22C55E]",
    title: "Placement Tracker",
    description:
      "Stay updated with the latest placement drives and opportunities.",
  },
  {
    icon: FileEdit,
    iconBg: "bg-[#F59E0B]",
    title: "Resume Builder",
    description: "Create ATS-friendly resumes that get you noticed.",
  },
  {
    icon: Brain,
    iconBg: "bg-[#EC4899]",
    title: "AI Assistant",
    description: "Get AI-powered help for your doubts and study plans.",
  },
  {
    icon: ClipboardList,
    iconBg: "bg-[#3B82F6]",
    title: "Mock Tests",
    description: "Practice with mock tests and improve your performance.",
  },
];

export default function Features() {
  return (
    <section id="features" className="bg-[#1e1b4b] py-16 md:py-24">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16">
        <h2 className="text-3xl sm:text-4xl font-bold text-white text-center mb-14">
          Powerful Features to Accelerate{" "}
          <span className="text-[#8B5CF6]">Your Success</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-5 sm:gap-6">
          {features.map(({ icon: Icon, iconBg, title, description }) => (
            <div
              key={title}
              className="group bg-[#1E1B4B] border border-white/10 rounded-2xl p-6 transition-all duration-300 hover:border-[#8B5CF6]/50 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#8B5CF6]/10"
            >
              <div className={`flex items-center justify-center w-12 h-12 rounded-xl ${iconBg} mb-5`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-base font-semibold text-white mb-2">
                {title}
              </h3>
              <p className="text-sm text-[#94A3B8] leading-relaxed">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
