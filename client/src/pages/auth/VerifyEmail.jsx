import { useRef, useState } from "react";
import { ArrowLeft, MailCheck } from "lucide-react";
import Button from "../../components/common/ui/Button";
import { Link } from "react-router-dom";

const OTP_LENGTH = 6;
const RESEND_SECONDS = 30;

export default function VerifyEmail() {
  const [otp, setOtp] = useState(Array(OTP_LENGTH).fill(""));
  const [countdown] = useState(RESEND_SECONDS);
  const inputsRef = useRef([]);

  const handleChange = (index, value) => {
    if (!/^[0-9]?$/.test(value)) return;

    const next = [...otp];
    next[index] = value;
    setOtp(next);

    if (value && index < OTP_LENGTH - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  return (
    
      <div className="w-full rounded-2xl border border-white/10 bg-[#111827] p-8 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-10">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-600/15 text-violet-400">
          <MailCheck size={22} />
        </div>

        <h2 className="mt-5 text-2xl font-bold text-white">Verify Your Account</h2>
        <p className="mt-2 text-sm text-slate-400">
          We&apos;ve sent a 6-digit code to your email address.
        </p>

        <div className="mt-8 flex justify-between gap-2 sm:gap-3">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => (inputsRef.current[index] = el)}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              aria-label={`OTP Digit ${index+1}`}
              className="h-12 w-full max-w-12 rounded-xl border border-white/10 bg-white/5 text-center text-lg font-semibold text-white outline-none transition-colors focus:border-violet-500 focus:ring-2 focus:ring-violet-500/60"
            />
          ))}
        </div>

        <Button
            type="button"
            variant="primary"
            fullWidth
            >
            Verify Account
            </Button>

        <p className="mt-6 text-center text-sm text-slate-400">
          Didn&apos;t receive the code?{" "}
          {countdown > 0 ? (
            <span className="font-medium text-slate-500">
              Resend in {countdown}s
            </span>
          ) : (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              >
              Resend Code
              </Button>
          )}
        </p>

       <Link to="/login"
          className="mt-6 flex items-center justify-center gap-1.5 text-sm font-medium text-violet-400 transition-colors hover:text-violet-300"
        >
          <ArrowLeft size={16} />
          Back to Login
        </Link>
      </div>
    
  );
}
