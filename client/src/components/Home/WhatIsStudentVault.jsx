import React from "react";
import { HardDrive, FolderTree, Search } from "lucide-react";

const POINTS = [
  {
    icon: HardDrive,
    title: "Store",
    description: "Keep important academic files in one place.",
  },
  {
    icon: FolderTree,
    title: "Organize",
    description: "Arrange notes, documents and resources using folders.",
  },
  {
    icon: Search,
    title: "Access",
    description:
      "Quickly find recent, starred and important files whenever you need them.",
  },
];

const WhatIsStudentVault = () => {
  return (
    <section
      id="about"
      className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 md:py-20"
    >
      <div className="max-w-2xl mx-auto text-center flex flex-col gap-3 mb-12">
        <h2 className="font-[var(--font-display)] font-bold text-3xl text-[var(--text)]">
          What is StudentVault?
        </h2>
        <p className="text-[var(--muted)] text-base">
          StudentVault is a digital workspace designed for students to keep
          their academic files organized and easily accessible.
        </p>
      </div>

      <div className="grid sm:grid-cols-3 gap-8 sm:gap-6">
        {POINTS.map(({ icon: Icon, title, description }) => (
          <div
            key={title}
            className="flex flex-col items-center text-center gap-3 px-4"
          >
            <div className="w-12 h-12 rounded-xl bg-[var(--surface)] border border-[var(--border)] flex items-center justify-center">
              <Icon size={22} className="text-[var(--primary)]" />
            </div>
            <h3 className="font-[var(--font-display)] font-semibold text-[var(--text)]">
              {title}
            </h3>
            <p className="text-sm text-[var(--muted)]">{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhatIsStudentVault;
