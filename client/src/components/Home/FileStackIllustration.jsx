import React from "react";
import { Folder, FileText } from "lucide-react";

const FILE_TAGS = [
  { label: "PDF", position: "top-[12%] left-[12%] -rotate-6" },
  { label: "DOCX", position: "top-[18%] right-[12%] rotate-3" },
  { label: "PPTX", position: "bottom-[18%] left-[10%] -rotate-3" },
];

const FileStackIllustration = () => {
  return (
    <div
      className="
        relative
        w-full
        min-h-[360px]
        sm:min-h-[420px]
        lg:min-h-[500px]
        flex
        items-center
        justify-center
      "
      aria-hidden="true"
    >
      {/* Main folder card */}
      <div
        className="
          relative
          w-48
          h-36
          sm:w-56
          sm:h-40
          lg:w-64
          lg:h-48
          rounded-2xl
          bg-[var(--surface)]
          border border-[var(--border)]
          shadow-xl
          flex
          items-center
          justify-center
        "
      >
        <Folder
          size={52}
          className="text-[var(--primary)] sm:w-16 sm:h-16"
          strokeWidth={1.5}
        />
      </div>

      {/* File tags */}
      {FILE_TAGS.map((tag) => (
        <div
          key={tag.label}
          className={`
            absolute
            ${tag.position}
            flex
            items-center
            gap-1.5
            px-3
            py-2
            rounded-lg
            bg-[var(--bg)]
            border border-[var(--border)]
            shadow-lg
          `}
        >
          <FileText
            size={13}
            className="text-[var(--secondary)]"
          />

          <span
            className="
              font-[var(--font-mono)]
              text-[10px]
              sm:text-xs
              tracking-wide
              text-[var(--muted)]
            "
          >
            .{tag.label}
          </span>
        </div>
      ))}
    </div>
  );
};

export default FileStackIllustration;