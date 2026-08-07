import React from "react";

const SIZE_CLASSES = {
  sm: "w-4 h-4 border-2",
  md: "w-8 h-8 border-2",
  lg: "w-12 h-12 border-[3px]",
};

const Spinner = ({ size = "md", className = "" }) => (
  <div
    role="status"
    aria-label="Loading"
    className={`
      ${SIZE_CLASSES[size] || SIZE_CLASSES.md}
      rounded-full
      border-[#1E1B4B] border-t-[#8B5CF6]
      animate-spin
      ${className}
    `.trim().replace(/\s+/g, " ")}
  />
);

const Loader = ({
  size = "md",
  fullScreen = false,
  card = false,
  buttonLoader = false,
  label = "",
  className = "",
}) => {
  if (buttonLoader) {
    return <Spinner size={size === "md" ? "sm" : size} className={className} />;
  }

  if (fullScreen) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-3 bg-[#0F172A]/80 backdrop-blur-sm"
      >
        <Spinner size="lg" />
        {label && <p className="text-sm text-[#94A3B8]">{label}</p>}
      </div>
    );
  }

  if (card) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="w-full flex flex-col items-center justify-center gap-3 py-10 rounded-xl bg-[#111827] border border-[rgba(255,255,255,0.1)]"
      >
        <Spinner size="md" />
        {label && <p className="text-sm text-[#94A3B8]">{label}</p>}
      </div>
    );
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className={`inline-flex items-center justify-center gap-2 ${className}`}
    >
      <Spinner size={size} />
      {label && <p className="text-sm text-[#94A3B8]">{label}</p>}
    </div>
  );
};

export default Loader;
