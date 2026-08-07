import React, { useId } from "react";
import { Check } from "lucide-react";

const Checkbox = ({
  checked,
  onChange,
  label,
  name,
  error = "",
  disabled = false,
  required = false,
  className = "",
  ...rest
}) => {
  const generatedId = useId();
  const checkboxId = name || generatedId;
  const errorId = `${checkboxId}-error`;

  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={checkboxId}
        className={`
          inline-flex items-center gap-2.5 select-none
          ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
        `.trim().replace(/\s+/g, " ")}
      >
        <span className="relative inline-flex items-center justify-center shrink-0">
          <input
            id={checkboxId}
            name={name}
            type="checkbox"
            checked={checked}
            onChange={onChange}
            disabled={disabled}
            required={required}
            aria-invalid={!!error}
            aria-describedby={error ? errorId : undefined}
            className="peer sr-only"
            {...rest}
          />
          <span
            className={`
              w-5 h-5 rounded-md border
              flex items-center justify-center
              transition-colors duration-200
              ${error ? "border-red-500" : "border-[rgba(255,255,255,0.1)]"}
              bg-[#111827]
              peer-checked:bg-[#8B5CF6] peer-checked:border-[#8B5CF6]
              peer-focus-visible:ring-2 peer-focus-visible:ring-[#8B5CF6]/50 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-[#0F172A]
            `.trim().replace(/\s+/g, " ")}
            aria-hidden="true"
          >
            <Check
              size={14}
              strokeWidth={3}
              className="text-white opacity-0 peer-checked:opacity-100 scale-0 peer-checked:scale-100 transition-all duration-150"
            />
          </span>
        </span>

        {label && (
          <span className="text-sm text-white">
            {label}
            {required && <span className="text-red-500 ml-0.5">*</span>}
          </span>
        )}
      </label>

      {error && (
        <p id={errorId} role="alert" className="text-xs text-red-500 ml-7">
          {error}
        </p>
      )}
    </div>
  );
};

export default Checkbox;
