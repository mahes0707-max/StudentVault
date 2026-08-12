import React from "react";
import {
  User,
  Mail,
  Phone,
  BookOpen,
  Calendar,
  Landmark,
  Edit3,
} from "lucide-react";

const fields = [
  { icon: User, label: "Full Name", value: "Maheswaran M" },
  { icon: Mail, label: "Email Address", value: "mahes@example.com" },
  { icon: Phone, label: "Phone Number", value: "+91 98765 43210" },
  { icon: BookOpen, label: "Department", value: "AI & Data Science" },
  { icon: Calendar, label: "Year / Batch", value: "Final Year (2024\u20132028)" },
  { icon: Landmark, label: "College", value: "PSRR College of Engineering" },
  {
    icon: User,
    label: "Bio",
    value:
      "Enthusiastic learner focused on AI, Data Science and Full Stack Development.",
  },
];

export default function AccountDetails() {
  return (
    <div className="bg-[#1E1B4B]/60 border border-white/10 rounded-[20px] p-6">
      <div className="flex items-center gap-2.5 mb-5">
        <User className="w-5 h-5 text-[#8B5CF6]" />
        <h2 className="text-lg font-semibold text-white">Account Details</h2>
      </div>

      <div className="divide-y divide-white/5">
        {fields.map(({ icon: Icon, label, value }) => (
          <div
            key={label}
            className="flex items-start gap-3 py-3.5 first:pt-0 last:pb-0"
          >
            <Icon className="w-4 h-4 text-[#94A3B8] mt-0.5 shrink-0" />
            <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
              <span className="text-sm text-[#94A3B8] sm:w-36 shrink-0">
                {label}
              </span>
              <span className="text-sm text-white">{value}</span>
            </div>
            <button
              aria-label={`Edit ${label}`}
              className="flex items-center justify-center w-7 h-7 rounded-lg text-[#94A3B8] hover:bg-white/10 hover:text-white transition-colors shrink-0"
            >
              <Edit3 className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
