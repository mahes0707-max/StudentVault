import React, { useState } from "react";
import {
  User,
  Mail,
  Phone,
  BookOpen,
  Calendar,
  Landmark,
  Pencil,
} from "lucide-react";

import EditAccountDetailsModal from "./EditAccountDetailsModal";

export default function AccountDetails({
  profile,
  onProfileUpdate,
}) {
  const [isEditOpen, setIsEditOpen] = useState(false);

  const account = {
    fullName: profile?.name || "",
    email: profile?.email || "",
    phone: profile?.phone || "",
    department: profile?.department || "",
    yearBatch: profile?.yearBatch || "",
    college: profile?.college || "",
    bio: profile?.bio || "",
  };

  const fields = [
    {
      icon: User,
      label: "Full Name",
      value: account.fullName,
    },
    {
      icon: Mail,
      label: "Email Address",
      value: account.email,
    },
    {
      icon: Phone,
      label: "Phone Number",
      value: account.phone,
    },
    {
      icon: BookOpen,
      label: "Department",
      value: account.department,
    },
    {
      icon: Calendar,
      label: "Year / Batch",
      value: account.yearBatch,
    },
    {
      icon: Landmark,
      label: "College",
      value: account.college,
    },
    {
      icon: User,
      label: "Bio",
      value: account.bio,
    },
  ];

  // ==========================================
  // HANDLE ACCOUNT UPDATE
  // ==========================================
  const handleSave = (updatedAccount) => {
    setIsEditOpen(false);

    if (onProfileUpdate) {
      onProfileUpdate((prev) => ({
        ...prev,

        user: {
          ...prev.user,

          name: updatedAccount.fullName,
          email: updatedAccount.email,
          phone: updatedAccount.phone,
          department: updatedAccount.department,
          yearBatch: updatedAccount.yearBatch,
          college: updatedAccount.college,
          bio: updatedAccount.bio,
        },
      }));
    }
  };

  return (
    <div className="bg-[#1E1B4B]/60 border border-white/10 rounded-[20px] p-6">

      {/* Header */}
      <div className="flex items-center justify-between mb-5">

        <div className="flex items-center gap-2.5">

          <User className="w-5 h-5 text-[#8B5CF6]" />

          <h2 className="text-lg font-semibold text-white">
            Account Details
          </h2>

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

      {/* Account Fields */}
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

              <span className="text-sm text-white break-words">
                {value || "Not provided"}
              </span>

            </div>

          </div>

        ))}

      </div>

      {/* Edit Modal */}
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