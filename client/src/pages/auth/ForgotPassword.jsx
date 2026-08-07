import { useState } from "react";
import { Link } from "react-router-dom";
import {Mail, ArrowLeft } from "lucide-react";
import Input from "../../components/common/ui/Input";
import Button from "../../components/common/ui/Button";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");

  return (
    
      <div className="w-full rounded-2xl border border-white/10 bg-[#111827] p-8 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-10">
        <h2 className="text-2xl font-bold text-white">Reset Password</h2>
        <p className="mt-2 text-sm text-slate-400">
          Enter your registered email address and we'll send you a verification code.
        </p>

        <form className="mt-8 flex flex-col gap-5" noValidate>
          <Input
              label="Email"
              name="email"
              type="email"
              placeholder="Enter your email"
              icon={Mail}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

          <Button
              type="submit"
              variant="primary"
              fullWidth
            >
              Send Verification Code
            </Button>
        </form>

        <Link to="/login"
          className="mt-8 flex items-center justify-center gap-1.5 text-sm font-medium text-violet-400 transition-colors hover:text-violet-300"
        >
          <ArrowLeft size={16} />
          Back to Login
        </Link>
      </div>
    
  );
}
