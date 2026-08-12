import { useState } from "react";
import { User, Mail, School, BookMarked, CalendarDays } from "lucide-react";
import PasswordInput from "./PasswordInput";
import SocialLogin from "./SocialLogin";
import { Link } from "react-router-dom";

const yearOptions = [
  { value: "1", label: "First Year" },
  { value: "2", label: "Second Year" },
  { value: "3", label: "Third Year" },
  { value: "4", label: "Fourth Year" },
];

const departmentOptions = [
  { value: "", label: "Select Department" },
  { value: "AI&DS", label: "Artificial Intelligence & Data Science" },
  { value: "CSE", label: "Computer Science & Engineering" },
  { value: "IT", label: "Information Technology" },
  { value: "ECE", label: "Electronics & Communication Engineering" },
  { value: "EEE", label: "Electrical & Electronics Engineering" },
  { value: "MECH", label: "Mechanical Engineering" },
  { value: "CIVIL", label: "Civil Engineering" },
  { value: "AERO", label: "Aeronautical Engineering" },
  { value: "AGRI", label: "Agricultural Engineering" },
  { value: "BME", label: "Biomedical Engineering" },
  { value: "CHEM", label: "Chemical Engineering" },
  { value: "MBA", label: "MBA" },
  { value: "MCA", label: "MCA" },
];

const fieldConfig = [
  { name: "fullName", label: "Full Name", type: "text", placeholder: "Enter your full name", icon: User, autoComplete: "name" },
  { name: "collegeName", label: "College Name", type: "text", placeholder: "Enter your college name", icon: School, autoComplete: "organization" },
];

export default function RegisterForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    collegeName: "",
    department: "",
    year: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};

    if (!formData.fullName) nextErrors.fullName = "Full name is required";
    if (!formData.collegeName) nextErrors.collegeName = "College name is required";
    if (!formData.department) nextErrors.department = "Department is required";
    if (!formData.year) nextErrors.year = "Please select your year";
    if (!formData.email) nextErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      nextErrors.email = "Enter a valid email";
          if (!formData.password) {
        nextErrors.password="Password required";
      }
      else if(formData.password.length<8){
        nextErrors.password="Minimum 8 characters";
      }
    if (!formData.confirmPassword) nextErrors.confirmPassword = "Please confirm your password";
    if (formData.confirmPassword !== formData.password)
      nextErrors.confirmPassword = "Passwords do not match";
    if (!agreed) nextErrors.terms = "Please accept the terms to continue";

    setErrors(nextErrors);
  };

  return (
    <div className="w-full rounded-2xl border border-white/10 bg-[#111827] p-8 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-10">
      <p className="mb-2 text-xs font-semibold tracking-[0.3em] uppercase text-violet-400">STUDENTVAULT</p>
      <h2 className="text-2xl font-bold text-white">Create Your Account</h2>
      <p className="mt-2 text-sm text-slate-400">
        Start your StudentVault journey today.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-5" noValidate>
        {fieldConfig.map(({ name, label, type, placeholder, icon: Icon, autoComplete }) => (
          <div key={name}>
            <label htmlFor={name} className="mb-2 block text-sm font-medium text-white">
              {label}
            </label>
            <div className="relative">
              <Icon
                size={18}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
              />
              <input
                id={name}
                name={name}
                type={type}
                value={formData[name]}
                onChange={handleChange}
                placeholder={placeholder}
                autoComplete={autoComplete}
                aria-invalid={Boolean(errors[name])}
                className={`w-full rounded-xl border bg-[#0B1120] py-3 pl-11 pr-4 text-sm text-white placeholder:text-slate-500 outline-none transition-colors focus:ring-2 focus:ring-violet-500/60
                  [&:-webkit-autofill]:bg-[#0B1120]
                  [&:-webkit-autofill]:text-white
                  [&:-webkit-autofill]:[-webkit-text-fill-color:white]
                  [&:-webkit-autofill]:[box-shadow:0_0_0px_1000px_#0B1120_inset]
                  ${
                    errors[name]
                      ? "border-red-500/60 focus:border-red-500"
                      : "border-white/10 focus:border-violet-500"
                  }`}
              />
            </div>
            {errors[name] && (
              <p className="mt-1.5 text-xs text-red-400">{errors[name]}</p>
            )}
          </div>
        ))}

        <div>
                <label
                  htmlFor="department"
                  className="mb-2 block text-sm font-medium text-white"
                >
                  Department
                </label>

                <div className="relative">
                  <BookMarked
                    size={18}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                  />

                  <select
                    id="department"
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    className={`w-full appearance-none rounded-xl border bg-[#0B1120] py-3 pl-11 pr-4 text-sm text-white outline-none ${
                      errors.department
                        ? "border-red-500/60"
                        : "border-white/10"
                    }`}
                  >
                    {departmentOptions.map((dept) => (
                      <option
                        key={dept.value}
                        value={dept.value}
                        className="bg-[#111827]"
                      >
                        {dept.label}
                      </option>
                    ))}
                  </select>
                </div>

                {errors.department && (
                  <p className="mt-1.5 text-xs text-red-400">
                    {errors.department}
                  </p>
                )}
              </div>


        <div>
          <label htmlFor="year" className="mb-2 block text-sm font-medium text-white">
            Year
          </label>
          <div className="relative">
            <CalendarDays
              size={18}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
            />
            <select
              id="year"
              name="year"
              value={formData.year}
              onChange={handleChange}
              aria-invalid={Boolean(errors.year)}
              className={`w-full appearance-none rounded-xl border bg-[#0B1120] py-3 pl-11 pr-4 text-sm text-white outline-none  transition-colors focus:ring-2 focus:ring-violet-500/60 ${
                errors.year
                  ? "border-red-500/60 focus:border-red-500"
                  : "border-white/10 focus:border-violet-500"
              }`}
            >
              <option value="" disabled className="bg-[#111827]">
                Select your year
              </option>
              {yearOptions.map((year) => (
                <option
                  key={year.value}
                  value={year.value}
                  className="bg-[#111827]"
                >
                  {year.label}
                </option>
              ))}
            </select>
          </div>
          {errors.year && (
            <p className="mt-1.5 text-xs text-red-400">{errors.year}</p>
          )}
        </div>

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
             className={`w-full rounded-xl border bg-[#0B1120] py-3 pl-11 pr-4 text-sm text-white placeholder:text-slate-500 outline-none transition-colors focus:ring-2 focus:ring-violet-500/60
                      [&:-webkit-autofill]:bg-[#0B1120]
                      [&:-webkit-autofill]:text-white
                      [&:-webkit-autofill]:[-webkit-text-fill-color:white]
                      [&:-webkit-autofill]:[box-shadow:0_0_0px_1000px_#0B1120_inset]
                      ${
                        errors[name]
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
          autoComplete="new-password"
        />

        <PasswordInput
          label="Confirm Password"
          name="confirmPassword"
          placeholder="Re-enter your password"
          value={formData.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
          autoComplete="new-password"
        />

        <div>
          <label className="flex cursor-pointer items-start gap-2.5 text-sm text-slate-400">
            <input
              type="checkbox"
              checked={agreed}
              onChange={() => setAgreed((prev) => !prev)}
              className="mt-0.5 h-4 w-4 shrink-0 rounded border-white/20 bg-white/5 text-violet-600 focus:ring-violet-500/60"
            />
            <span>
              I agree to the{" "}
              <Link to="/terms" className="font-medium text-violet-400 hover:text-violet-300">
                Terms & Conditions
              </Link>{" "}
              and{" "}
              <Link to="/privacy" className="font-medium text-violet-400 hover:text-violet-300">
                Privacy Policy
              </Link>
            </span>
          </label>
          {errors.terms && (
            <p className="mt-1.5 text-xs text-red-400">{errors.terms}</p>
          )}
        </div>

        <button
          type="submit"
          className="mt-2 w-full rounded-xl bg-gradient-to-r from-violet-600 to-indigo-700 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-950/50 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-violet-900/50 active:translate-y-0"
        >
          Create Account
        </button>
      </form>

      <div className="my-7 flex items-center gap-4">
        <div className="h-px flex-1 bg-white/10" />
        <span className="text-xs font-medium uppercase tracking-wide text-slate-500">
          Or Continue with
        </span>
        <div className="h-px flex-1 bg-white/10" />
      </div>

      <SocialLogin />

      <p className="mt-8 text-center text-sm text-slate-400">
        Already have an account?{" "}
        <Link
          to="/login"
          className="font-semibold text-violet-400 hover:text-violet-300"
        >
          Sign In
        </Link>
      </p>
    </div>
  );
}
