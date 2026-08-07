import React, { useEffect, useRef, useState } from "react";
import { Users, FileText, Folder, Briefcase } from "lucide-react";

const stats = [
  {
    icon: Users,
    iconBg: "bg-[#8B5CF6]",
    value: 10000,
    suffix: "+",
    label: "Happy Students",
  },
  {
    icon: FileText,
    iconBg: "bg-[#3B82F6]",
    value: 5000,
    suffix: "+",
    label: "Notes Available",
  },
  {
    icon: Folder,
    iconBg: "bg-[#22C55E]",
    value: 1000,
    suffix: "+",
    label: "Resources",
  },
  {
    icon: Briefcase,
    iconBg: "bg-[#F59E0B]",
    value: 200,
    suffix: "+",
    label: "Placements",
  },
];

function useCountUp(target, isVisible, duration = 1400) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };

    const frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [isVisible, target, duration]);

  return count;
}

function StatCard({ icon: Icon, iconBg, value, suffix, label, isVisible }) {
  const count = useCountUp(value, isVisible);

  return (
    <div className="bg-[#1E1B4B] border border-white/10 rounded-2xl p-6 sm:p-7 text-center hover:border-[#8B5CF6]/40 transition-colors">
      <div className={`flex items-center justify-center w-14 h-14 rounded-full ${iconBg} mx-auto mb-4`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      <p className="text-3xl sm:text-4xl font-extrabold text-white tabular-nums">
        {count.toLocaleString()}
        {suffix}
      </p>
      <p className="text-sm text-[#94A3B8] mt-2">{label}</p>
    </div>
  );
}

export default function Stats() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="stats"
      className="bg-[#1e1b4b] py-16 md:py-20 border-y border-white/5"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16">
        <h2 className="text-2xl sm:text-3xl font-bold text-white text-center mb-10">
          Trusted by Thousands of Students
        </h2>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat) => (
            <StatCard key={stat.label} {...stat} isVisible={isVisible} />
          ))}
        </div>
      </div>
    </section>
  );
}
