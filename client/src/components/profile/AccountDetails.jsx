import React, { useState } from "react";
import { User, Mail, Phone, BookOpen, Calendar, Landmark, Pencil } from "lucide-react";
import EditAccountDetailsModal from "./EditAccountDetailsModal";

const initialAccount = {
  fullName: "Maheswaran M",
  email: "mahes@example.com",
  phone: "+91 98765 43210",
  department: "AI & Data Science",
  yearBatch: "Final Year (2024\u20132028)",
  college: "PSRR College of Engineering",
  bio: "Enthusiastic learner focused on AI, Data Science and Full Stack Development.",
};

export default function AccountDetails() {
  const [account, setAccount] = useState(initialAccount);
  const [isEditOpen, setIsEditOpen] = useState(false);

  const fields = [
    { icon: User, label: "Full Name", value: account.fullName },
    { icon: Mail, label: "Email Address", value: account.email },
    { icon: Phone, label: "Phone Number", value: account.phone },
    { icon: BookOpen, label: "Department", value: account.department },
    { icon: Calendar, label: "Year / Batch", value: account.yearBatch },
    { icon: Landmark, label: "College", value: account.college },
    { icon: User, label: "Bio", value: account.bio },
  ];

  const handleSave = (updatedAccount) => {
    setAccount(updatedAccount);
    setIsEditOpen(false);
  };

  return (
    <div className="bg-[#1E1B4B]/60 border border-white/10 rounded-[20px] p-6">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2.5">
          <User className="w-5 h-5 text-[#8B5CF6]" />
          <h2 className="text-lg font-semibold text-white">Account Details</h2>
        </div>

              <button
        type="button"
        onClick={() => setIsEditOpen(true)}
        className="flex items-center gap-2 text-sm text-white bg-white/5 hover:bg-white/10 border border-white/10 px-3.5 py-2 rounded-xl transition-colors"
      >
        <Pencil className="w-3.5 h-3.5" />

        <span className="hidden sm:inline">
          Edit Account Details
        </span>

        <span className="inline sm:hidden">
          Edit
        </span>
      </button>
      </div>

      <div className="divide-y divide-white/5">
        {fields.map(({ icon: Icon, label, value }) => (
          <div key={label} className="flex items-start gap-3 py-3.5 first:pt-0 last:pb-0">
            <Icon className="w-4 h-4 text-[#94A3B8] mt-0.5 shrink-0" />
            <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
              <span className="text-sm text-[#94A3B8] sm:w-36 shrink-0">{label}</span>
              <span className="text-sm text-white">{value}</span>
            </div>
          </div>
        ))}
      </div>

      {isEditOpen && (
        <EditAccountDetailsModal
          account={account}
          onCancel={() => setIsEditOpen(false)}
          onSave={handleSave}
        />
      )}
    </div>
  );
}
