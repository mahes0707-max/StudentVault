import React from "react";
import { Layers, Award, Target, Heart } from "lucide-react";
import whyChooseStudent from "../../assets/images/why-choose-student.png";

const advantages = [
  {
    icon: Layers,
    iconBg: "bg-[#8B5CF6]/20",
    iconColor: "text-[#8B5CF6]",
    title: "All-in-One Platform",
    description: "Notes, resources, placements, and more – everything in one place.",
  },
  {
    icon: Award,
    iconBg: "bg-[#3B82F6]/20",
    iconColor: "text-[#3B82F6]",
    title: "Quality Content",
    description: "Curated and high-quality study materials by experts and top students.",
  },
  {
    icon: Target,
    iconBg: "bg-[#22C55E]/20",
    iconColor: "text-[#22C55E]",
    title: "Placement Focused",
    description: "Get placement updates, drive preparation, and interview resources.",
  },
  {
    icon: Heart,
    iconBg: "bg-[#EF4444]/20",
    iconColor: "text-[#EF4444]",
    title: "Student First",
    description: "Built by students, for students – we understand your needs.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-[#1E1B4B] py-16 md:py-24 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-16 items-center">
          {/* Left illustration */}
          <div className="relative flex items-center justify-center">
            <div className="relative w-full max-w-sm aspect-square rounded-[2rem] bg-gradient-to-br from-[#0F172A] to-[#1E1B4B] overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,rgba(139,92,246,0.25),transparent_60%)]"
              />
              {/*
                Drop your generated "student with backpack, thumbs up"
                illustration at src/assets/illustrations/why-choose-student.png
              */}
              <img
                src={whyChooseStudent}
                alt="Student with a backpack and book giving a thumbs up"
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
            </div>
          </div>

          {/* Right content */}
          <div className="text-center lg:text-left">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Why Choose <span className="text-[#8B5CF6]">StudentVault?</span>
            </h2>
            <p className="text-[#94A3B8] text-base leading-relaxed mb-10 max-w-lg mx-auto lg:mx-0">
              We provide everything you need to excel in your academic
              journey and build a successful career.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8 text-left">
              {advantages.map(({ icon: Icon, iconBg, iconColor, title, description }) => (
                <div key={title}>
                  <div className={`flex items-center justify-center w-11 h-11 rounded-xl ${iconBg} mb-3`}>
                    <Icon className={`w-5 h-5 ${iconColor}`} />
                  </div>
                  <h3 className="text-base font-semibold text-white mb-1">
                    {title}
                  </h3>
                  <p className="text-sm text-[#94A3B8] leading-relaxed">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
