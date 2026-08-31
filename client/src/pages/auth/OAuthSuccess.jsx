import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

export default function OAuthSuccess() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const token = searchParams.get("token");

    if (!token) {
      navigate("/login", { replace: true });
      return;
    }

    // Save Google JWT token
    localStorage.setItem("token", token);

    // Go to dashboard
    navigate("/dashboard", { replace: true });
  }, [navigate, searchParams]);

  return (
    <div className="min-h-screen bg-[#0F172A] flex items-center justify-center">
      <div className="text-center">
        <div className="w-10 h-10 border-4 border-violet-500/30 border-t-violet-500 rounded-full animate-spin mx-auto mb-4" />

        <p className="text-white font-medium">
          Signing you in...
        </p>

        <p className="text-sm text-[#94A3B8] mt-1">
          Please wait
        </p>
      </div>
    </div>
  );
}