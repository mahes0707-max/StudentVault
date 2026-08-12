import { useState } from "react";
import { Eye, EyeOff, Lock } from "lucide-react";

export default function PasswordInput({
  label,
  placeholder = "Enter your password",
  name,
  value,
  onChange,
  error,
  autoComplete="current-password",
}) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={name}
          className="mb-2 block text-sm font-medium text-white"
        >
          {label}
        </label>
      )}

      <div className="relative">
        <Lock
          size={18}
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
        />

        <input
          id={name}
          name={name}
          type={visible ? "text" : "password"}
          value={value}
          spellCheck={false}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${name}-error` : undefined}
          className={`w-full rounded-xl border bg-[#0B1120] py-3 pl-11 pr-11 text-sm text-white placeholder:text-slate-500 outline-none transition-colors focus:ring-2 focus:ring-[#8B5CF6]
              [&:-webkit-autofill]:bg-[#0B1120]
              [&:-webkit-autofill]:text-white
              [&:-webkit-autofill]:[-webkit-text-fill-color:white]
              [&:-webkit-autofill]:[box-shadow:0_0_0px_1000px_#0B1120_inset]
              ${
                error
                  ? "border-red-500/60 focus:border-red-500"
                  : "border-white/10 focus:border-violet-500"
              }`}
        />

        <button
          type="button"
          onClick={() => setVisible((prev) => !prev)}
          aria-label={visible ? "Hide password" : "Show password"}
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 transition-all duration-200 hover:bg-violet-500/10 hover:text-slate-300"
        >
          {visible ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>

      {error && (
        <p id={`${name}-error`} className="mt-1.5 text-xs text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}
