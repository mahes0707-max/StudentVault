import React from "react";
import { X, Check } from "lucide-react";

const PROBLEMS = [
  "Notes stored across multiple folders",
  "Important documents difficult to find",
  "Resumes and certificates getting mixed with study files",
  "Project files scattered across devices",
  "Important resources difficult to access quickly",
];

const WhyStudentVault = () => {
  return (
    <section className="bg-[var(--surface)] border-y border-[var(--border)]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 md:py-20">
        <h2 className="font-[var(--font-display)] font-bold text-3xl text-[var(--text)] text-center mb-10">
          Everything you need. Nothing scattered.
        </h2>

        <div className="max-w-lg mx-auto flex flex-col gap-3 mb-10">
          {PROBLEMS.map((problem) => (
            <div key={problem} className="flex items-start gap-3">
              <X size={16} className="text-[var(--muted)] mt-0.5 shrink-0" />
              <span className="text-sm text-[var(--muted)]">{problem}</span>
            </div>
          ))}
        </div>

        <div className="max-w-lg mx-auto flex items-center gap-3 rounded-xl bg-[var(--bg)] border border-[var(--border)] px-5 py-4">
          <Check size={18} className="text-[var(--primary)] shrink-0" />
          <p className="text-sm font-medium text-[var(--text)]">
            StudentVault brings them together in one organized workspace.
          </p>
        </div>
      </div>
    </section>
  );
};

export default WhyStudentVault;
