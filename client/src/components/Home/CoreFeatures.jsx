import React from "react";
import { FileStack, FolderKanban, Star, Clock, Trash2 } from "lucide-react";

const FEATURES = [
  {
    icon: FileStack,
    title: "My Files",
    description: "Store and manage your academic files.",
  },
  {
    icon: FolderKanban,
    title: "Folders",
    description: "Organize files by semester, subject, project or purpose.",
  },
  {
    icon: Star,
    title: "Starred",
    description: "Keep important files and folders easy to access.",
  },
  {
    icon: Clock,
    title: "Recent",
    description: "Quickly access files you recently worked with.",
  },
  {
    icon: Trash2,
    title: "Trash",
    description: "Temporarily manage deleted files and restore them when needed.",
  },
];

const CoreFeatures = () => {
  return (
    <section
      id="features"
      className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 md:py-20"
    >
      <h2 className="font-[var(--font-display)] font-bold text-3xl text-[var(--text)] text-center mb-12">
        Core Features
      </h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {FEATURES.map(({ icon: Icon, title, description }) => (
          <div
            key={title}
            className="flex flex-col gap-3 p-5 rounded-xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--primary)]/40 transition-colors"
          >
            <Icon size={20} className="text-[var(--primary)]" />
            <h3 className="font-[var(--font-display)] font-semibold text-sm text-[var(--text)]">
              {title}
            </h3>
            <p className="text-xs text-[var(--muted)] leading-relaxed">
              {description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CoreFeatures;
