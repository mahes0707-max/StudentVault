import React from "react";
import { Loader2 } from "lucide-react";

const VARIANT_CLASSES = {
  primary:
    "bg-[#8B5CF6] text-white hover:bg-[#7C3AED] focus-visible:ring-[#8B5CF6] disabled:hover:bg-[#8B5CF6]",
  secondary:
    "bg-[#1E1B4B] text-white hover:bg-[#27235f] focus-visible:ring-[#8B5CF6] disabled:hover:bg-[#1E1B4B]",
  outline:
    "bg-transparent text-white border border-[rgba(255,255,255,0.1)] hover:bg-white/5 focus-visible:ring-[#8B5CF6] disabled:hover:bg-transparent",
  danger:
    "bg-red-600 text-white hover:bg-red-700 focus-visible:ring-red-500 disabled:hover:bg-red-600",
  ghost:
    "bg-transparent text-[#94A3B8] hover:text-white hover:bg-white/5 focus-visible:ring-[#8B5CF6] disabled:hover:bg-transparent",
};

const SIZE_CLASSES = {
  sm: "h-9 px-3 text-sm gap-1.5",
  md: "h-11 px-4 text-sm gap-2",
  lg: "h-12 px-6 text-base gap-2",
};

const ICON_SIZE = {
  sm: 16,
  md: 18,
  lg: 20,
};

const Button = ({
  children,
  onClick,
  type = "button",
  variant = "primary",
  size = "md",
  fullWidth = false,
  disabled = false,
  loading = false,
  leftIcon = null,
  rightIcon = null,
  className = "",
  ...rest
}) => {
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={isDisabled}
      aria-busy={loading}
      aria-disabled={isDisabled}
      className={`
        inline-flex items-center justify-center
        font-medium rounded-lg
        transition-colors duration-200
        focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F172A]
        disabled:opacity-50 disabled:cursor-not-allowed
        ${fullWidth ? "w-full" : "w-auto"}
        ${VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary}
        ${SIZE_CLASSES[size] || SIZE_CLASSES.md}
        ${className}
      `.trim().replace(/\s+/g, " ")}
      {...rest}
    >
      {loading ? (
        <>
          <Loader2
            size={ICON_SIZE[size]}
            className="animate-spin"
            aria-hidden="true"
          />
          <span>{children || "Loading..."}</span>
        </>
      ) : (
        <>
          {leftIcon && (
            <span className="inline-flex shrink-0" aria-hidden="true">
              {leftIcon}
            </span>
          )}
          <span>{children}</span>
          {rightIcon && (
            <span className="inline-flex shrink-0" aria-hidden="true">
              {rightIcon}
            </span>
          )}
        </>
      )}
    </button>
  );
};

export default Button;
