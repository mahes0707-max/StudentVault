import { useState } from "react";
import { Mail } from "lucide-react";
import PasswordInput from "./PasswordInput";
import SocialLogin from "./SocialLogin";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../../services/authService";

export default function LoginForm() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

      const handleSubmit = async (e) => {
      e.preventDefault();

      const nextErrors = {};

      // Email validation
      if (!formData.email) {
        nextErrors.email = "Email is required";
      } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        nextErrors.email = "Enter a valid email";
      }

      // Password validation
      if (!formData.password) {
        nextErrors.password = "Password is required";
      } else if (formData.password.length < 8) {
        nextErrors.password = "Password must be at least 8 characters";
      }

      // Stop if validation fails
      if (Object.keys(nextErrors).length > 0) {
        setErrors(nextErrors);
        return;
      }

      try {
        // Login API
        const data = await loginUser(
          formData.email,
          formData.password
        );

        console.log("Login successful:", data);

        localStorage.setItem("user", JSON.stringify(data.user));
        localStorage.setItem("token", data.token);

        // Remember me
        if (rememberMe) {
          localStorage.setItem("rememberMe", "true");
        } else {
          localStorage.removeItem("rememberMe");
        }

        // Go to dashboard only after successful login
        navigate("/dashboard");

      } catch (error) {
        console.error("Login error:", error);

        const message =
          error.response?.data?.message ||
          "Invalid email or password";

        setErrors({
          general: message,
        });
      }
    };

  return (
    <div className="w-full rounded-2xl border border-white/10 bg-[#111827] p-8 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-10">
      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-violet-400">STUDENTVAULT</p>
      <h2 className="text-2xl font-bold text-white">Welcome Back!</h2>
      <p className="mt-2 text-sm text-slate-400">
        Sign in to access your notes, resources, placement tracker, and resume builder.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-5" noValidate>
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium text-white">
            Email
          </label>
          <div className="relative">
            <Mail
              size={18}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
            />
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              autoComplete="email"
              aria-invalid={Boolean(errors.email)}
              className={`w-full rounded-xl border bg-white/5 py-3 pl-11 pr-4 text-sm text-white placeholder:text-slate-500 outline-none transition-colors focus:ring-2 focus:ring-violet-500/60 autofill:bg-[#111827] ${
                errors.email
                  ? "border-red-500/60 focus:border-red-500"
                  : "border-white/10 focus:border-violet-500"
              }`}
            />
          </div>
          {errors.email && (
            <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>
          )}
        </div>

        <PasswordInput
          label="Password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          error={errors.password}
        />

        {errors.general && (
            <p className="text-sm text-center text-red-400">
              {errors.general}
            </p>
          )}

        <div className="flex items-center justify-between text-sm">
          <label className="flex cursor-pointer items-center gap-2 text-slate-400">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={() => setRememberMe((prev) => !prev)}
              className="h-4 w-4 rounded border-white/20 bg-white/5 text-violet-600 focus:ring-violet-500/60"
            />
            Remember me
          </label>

          <Link
            to="/forgot-password"
            className="font-medium text-violet-400 transition-colors hover:text-violet-300"
          >
            Forgot password?
          </Link>
        </div>

        <button
            type="submit"
            className="mt-2 w-full rounded-xl bg-gradient-to-r from-violet-600 to-indigo-700 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-950/50 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-violet-900/50 active:translate-y-0"
          >
            Sign In
          </button>
      </form>

      <div className="my-7 flex items-center gap-4">
        <div className="h-px flex-1 bg-white/10" />
        <span className="text-xs font-medium uppercase tracking-wide text-slate-500">
          Or
        </span>
        <div className="h-px flex-1 bg-white/10" />
      </div>

      <SocialLogin />

      <p className="mt-8 text-center text-sm text-slate-400">
        Don&apos;t have an account?{" "}
        <Link
                to="/register"
                className="font-semibold text-violet-400 transition-colors hover:text-violet-300"
              >
                Register
        </Link>
      </p>
    </div>
  );
}
