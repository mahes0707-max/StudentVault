import React, { useId } from "react";
import { ChevronDown } from "lucide-react";

const Select = ({
  label,
  name,
  value,
  onChange,
  options = [],
  error = "",
  icon = null,
  placeholder = "Select an option",
  required = false,
  disabled = false,
  className = "",
  ...rest
}) => {
  const generatedId = useId();
  const selectId = name || generatedId;
  const errorId = `${selectId}-error`;

  return (
    <div className="w-full flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={selectId}
          className="text-sm font-medium text-[#94A3B8]"
        >
          {label}
          {required && <span className="text-red-500 ml-0.5">*</span>}
        </label>
      )}

      <div className="relative flex items-center">
        {icon && (
          <span
            className="absolute left-3 flex items-center justify-center text-[#94A3B8] pointer-events-none"
            aria-hidden="true"
          >
            {icon}
          </span>
        )}

        <select
          id={selectId}
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          disabled={disabled}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
          className={`
            w-full h-11 rounded-lg appearance-none
            bg-[#1F2937] text-white
            border ${error ? "border-red-500" : "border-[rgba(255,255,255,0.1)]"}
            ${icon ? "pl-10" : "pl-4"} pr-10
            text-sm
            transition-colors duration-200
            focus:outline-none focus:border-[#8B5CF6] focus:ring-2 focus:ring-[#8B5CF6]/30
            disabled:opacity-50 disabled:cursor-not-allowed
            ${!value ? "text-[#94A3B8]" : "text-white"}
            ${className}
          `}
        >
          <option value="" disabled hidden>
                  {placeholder}
                </option>
          {options.map((option) => {
            const optValue = typeof option === "object" ? option.value : option;
            const optLabel = typeof option === "object" ? option.label : option;
            return (
              <option key={optValue} value={optValue} className="bg-[#111827] text-white">
                {optLabel}
              </option>
            );
          })}
        </select>

        <span
          className="absolute right-3 flex items-center justify-center text-[#94A3B8] pointer-events-none"
          aria-hidden="true"
        >
          <ChevronDown size={18} />
        </span>
      </div>

      {error && (
        <p id={errorId} role="alert" className="text-xs text-red-500">
          {error}
        </p>
      )}
    </div>
  );
};

export default Select;
