import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, GraduationCap, Sparkle } from "lucide-react";

const sparkles = [
  { top: "18%", left: "12%", size: "w-3 h-3", delay: "0s" },
  { top: "28%", left: "88%", size: "w-2.5 h-2.5", delay: "0.3s" },
  { top: "72%", left: "8%", size: "w-2 h-2", delay: "0.6s" },
  { top: "80%", left: "92%", size: "w-3 h-3", delay: "0.15s" },
];

export default function CTA() {
  return (
    <section className="bg-[#1e1b4b] px-4 sm:px-6 lg:px-12 xl:px-16 py-16 md:py-20">
      <div className="max-w-[1440px] mx-auto relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#1E1B4B] via-[#3B2E7A] to-[#8B5CF6]/60 px-6 sm:px-12 py-16 sm:py-20 text-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 bg-[#8B5CF6]/30 rounded-full blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -left-28 w-80 h-80 bg-black/30 rounded-full blur-3xl"
        />

        {sparkles.map((s, i) => (
          <Sparkle
            key={i}
            aria-hidden="true"
            className={`hidden sm:block absolute ${s.size} text-[#c7b3f9]/70`}
            style={{ top: s.top, left: s.left, animationDelay: s.delay }}
          />
        ))}

        <span className="relative inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#8B5CF6]/20 border border-white/10 mb-6">
          <GraduationCap className="w-8 h-8 text-[#c7b3f9]" />
        </span>

        <h2 className="relative text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-4">
          Ready to Transform Your{" "}
          <span className="text-[#c7b3f9]">Academic Journey?</span>
        </h2>

        <p className="relative text-white/80 text-base sm:text-lg max-w-xl mx-auto mb-9 leading-relaxed">
          Join thousands of students who are already learning smarter and
          building their future.
        </p>

        <div className="relative flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/register"
            className="group inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-[#8B5CF6] hover:bg-[#7c4fe0] text-white font-semibold px-7 py-3.5 rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          >
            Get Started Now
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <a
            href="#features"
            className="inline-flex items-center justify-center w-full sm:w-auto border border-white/30 hover:bg-white/10 text-white font-semibold px-7 py-3.5 rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Explore Resources
          </a>
        </div>
      </div>
    </section>
  );
}
