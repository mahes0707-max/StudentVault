import React from "react";
import { useNavigate } from "react-router-dom";
import { XCircle, LogOut, ShieldCheck } from "lucide-react";
import LogoutIllustration from "../../components/logout/LogoutIllustration";


export default function Logout() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-[#0F172A] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md text-center">
        <LogoutIllustration />

        <h1 className="text-4xl sm:text-5xl font-extrabold text-white mt-6">
          Logout
        </h1>

        <p className="text-base text-[#94A3B8] leading-relaxed mt-4">
          Are you sure you want to logout from your account? You&rsquo;ll
          need to login again to access your files.
        </p>

        {/* Divider with center dot */}
        <div className="relative flex items-center justify-center my-8">
          <div className="w-full h-px bg-gradient-to-r from-transparent via-[#8B5CF6]/50 to-transparent" />
          <span
            aria-hidden="true"
            className="absolute w-2 h-2 rounded-full bg-[#8B5CF6]"
          />
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => navigate("/dashboard")}
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto sm:flex-1 border border-white/15 hover:border-white/30 hover:bg-white/5 text-white font-semibold px-6 py-3.5 rounded-2xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
          >
            <XCircle className="w-5 h-5" />
            Cancel
          </button>
          <button
           onClick={() => navigate("/")}
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto sm:flex-1 bg-gradient-to-r from-[#8B5CF6] to-[#6D4FD1] hover:from-[#7c4fe0] hover:to-[#5f3fc9] text-white font-semibold px-6 py-3.5 rounded-2xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>

        <p className="inline-flex items-center gap-2 text-sm text-[#94A3B8] mt-8">
          <ShieldCheck className="w-4 h-4 text-[#8B5CF6]" />
          Your session will be securely closed.
        </p>
      </div>
    </div>
  );
}
