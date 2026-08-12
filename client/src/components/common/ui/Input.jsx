import React, { useId } from "react";

const Input = ({
  label,
  name,
  type = "text",
  placeholder = "",
  value,
  onChange,
  error = "",
  icon = null,
  required = false,
  disabled = false,
  readOnly = false,
  autoComplete = "off",
  className = "",
  ...rest
}) => {
  const generatedId = useId();
  const inputId = name || generatedId;
  const errorId = `${inputId}-error`;
  const Icon = icon;

  return (
    <div className="w-full flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="text-sm font-medium text-[#94A3B8]"
        >
          {label}
          {required && <span className="text-red-500 ml-0.5">*</span>}
        </label>
      )}

      <div className="relative flex items-center">
        {Icon && (
            <span
              className="absolute left-3 flex items-center justify-center text-[#94A3B8] pointer-events-none"
              aria-hidden="true"
            >
              <Icon size={18} />
            </span>
          )}
        <input
          id={inputId}
          name={name}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
          disabled={disabled}
          readOnly={readOnly}
          autoComplete={autoComplete}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
          className={`
                  w-full
                  h-11
                  rounded-xl
                  bg-[#1F2937]
                  text-white
                  placeholder:text-[#94A3B8]
                  border
                  ${error ? "border-red-500" : "border-white/10"}
                  ${icon ? "pl-10" : "pl-4"}
                  pr-4
                  text-sm
                  transition-all duration-200
                  focus:outline-none
                  focus:border-[#8B5CF6]
                  focus:ring-2
                  focus:ring-[#8B5CF6]/30
                  disabled:opacity-50
                  disabled:cursor-not-allowed
                   [&:-webkit-autofill]:bg-[#0B1120]
                      [&:-webkit-autofill]:text-white
                      [&:-webkit-autofill]:[-webkit-text-fill-color:white]
                      [&:-webkit-autofill]:[box-shadow:0_0_0px_1000px_#0B1120_inset]
                  ${className}
                  `}
        />
      </div>

      {error && (
        <p id={errorId} role="alert" className="text-xs text-red-500">
          {error}
        </p>
      )}
    </div>
  );
};

export default Input;
