import React, { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { updateProfile } from "../../services/userService";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function EditAccountDetailsModal({
  account,
  onCancel,
  onSave,
}) {
  const [form, setForm] = useState({
    fullName: account?.fullName || "",
    email: account?.email || "",
    phone: account?.phone || "",
    department: account?.department || "",
    yearBatch: account?.yearBatch || "",
    college: account?.college || "",
    bio: account?.bio || "",
  });

  const [errors, setErrors] = useState({});
  const [isSaving, setIsSaving] = useState(false);

  const panelRef = useRef(null);

  useEffect(() => {
    const original = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = original;
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onCancel();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onCancel]);

  const updateField = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const validate = (data) => {
    const nextErrors = {};

    if (!data.fullName.trim()) {
      nextErrors.fullName = "Full name is required.";
    }

    if (!EMAIL_REGEX.test(data.email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (!data.phone.trim()) {
      nextErrors.phone = "Phone number is required.";
    }

    if (!data.department.trim()) {
      nextErrors.department = "Department is required.";
    }

    if (!data.yearBatch.trim()) {
      nextErrors.yearBatch = "Year / Batch is required.";
    }

    if (!data.college.trim()) {
      nextErrors.college = "College is required.";
    }

    if (!data.bio.trim()) {
      nextErrors.bio = "Bio is required.";
    }

    return nextErrors;
  };

  useEffect(() => {
    setErrors(validate(form));
  }, [form]);

  const isValid = Object.keys(errors).length === 0;

  const handleSave = async () => {
    const finalErrors = validate(form);

    setErrors(finalErrors);

    if (Object.keys(finalErrors).length > 0) {
      return;
    }

    try {
      setIsSaving(true);

      const data = await updateProfile({
        name: form.fullName,
        email: form.email,
        phone: form.phone,
        department: form.department,
        yearBatch: form.yearBatch,
        college: form.college,
        bio: form.bio,
      });

      console.log("Profile updated successfully:", data);

      // Send updated account data back to AccountDetails
      onSave({
        fullName: data.user.name,
        email: data.user.email,
        phone: data.user.phone,
        department: data.user.department,
        yearBatch: data.user.yearBatch,
        college: data.user.college,
        bio: data.user.bio,
      });

    } catch (error) {
      console.error("Profile update error:", error);

      alert(
        error.response?.data?.message ||
        "Failed to update profile"
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleOverlayClick = (e) => {
    if (
      panelRef.current &&
      !panelRef.current.contains(e.target)
    ) {
      onCancel();
    }
  };

  const inputClass = (hasError) =>
    `w-full bg-white/5 border rounded-xl px-3.5 py-2.5 text-sm text-white placeholder:text-[#94A3B8]/60 focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/50 transition-colors ${
      hasError
        ? "border-red-400/60"
        : "border-white/10"
    }`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start sm:items-center justify-center bg-black/55 backdrop-blur-sm overflow-y-auto p-4 sm:p-6"
      onMouseDown={handleOverlayClick}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Edit Account Details"
        className="w-full max-w-lg bg-[#1E1B4B] border border-white/10 rounded-[20px] shadow-2xl my-8 sm:my-0"
      >

        {/* Header */}
        <div className="flex items-start justify-between px-6 py-5 border-b border-white/10">

          <div>
            <h2 className="text-lg font-semibold text-white">
              Edit Account Details
            </h2>

            <p className="text-sm text-[#94A3B8] mt-1">
              Update your personal and academic information.
            </p>
          </div>

          <button
            type="button"
            onClick={onCancel}
            aria-label="Close"
            className="flex items-center justify-center w-8 h-8 rounded-lg text-[#94A3B8] hover:bg-white/10 hover:text-white transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>

        </div>

        {/* Body */}
        <div className="px-6 py-6 space-y-4 max-h-[70vh] overflow-y-auto">

          {/* Full Name */}
          <div>
            <label
              className="block text-xs text-[#94A3B8] mb-1.5"
              htmlFor="acc-fullname"
            >
              Full Name
            </label>

            <input
              id="acc-fullname"
              type="text"
              value={form.fullName}
              onChange={(e) =>
                updateField("fullName", e.target.value)
              }
              className={inputClass(errors.fullName)}
              placeholder="Your full name"
            />

            {errors.fullName && (
              <p className="text-xs text-red-400 mt-1.5">
                {errors.fullName}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label
              className="block text-xs text-[#94A3B8] mb-1.5"
              htmlFor="acc-email"
            >
              Email Address
            </label>

            <input
              id="acc-email"
              type="email"
              value={form.email}
              onChange={(e) =>
                updateField("email", e.target.value)
              }
              className={inputClass(errors.email)}
              placeholder="you@example.com"
            />

            {errors.email && (
              <p className="text-xs text-red-400 mt-1.5">
                {errors.email}
              </p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label
              className="block text-xs text-[#94A3B8] mb-1.5"
              htmlFor="acc-phone"
            >
              Phone Number
            </label>

            <input
              id="acc-phone"
              type="tel"
              value={form.phone}
              onChange={(e) =>
                updateField("phone", e.target.value)
              }
              className={inputClass(errors.phone)}
              placeholder="+91 98765 43210"
            />

            {errors.phone && (
              <p className="text-xs text-red-400 mt-1.5">
                {errors.phone}
              </p>
            )}
          </div>

          {/* Department */}
          <div>
            <label
              className="block text-xs text-[#94A3B8] mb-1.5"
              htmlFor="acc-department"
            >
              Department
            </label>

            <input
              id="acc-department"
              type="text"
              value={form.department}
              onChange={(e) =>
                updateField("department", e.target.value)
              }
              className={inputClass(errors.department)}
              placeholder="e.g. AI & Data Science"
            />

            {errors.department && (
              <p className="text-xs text-red-400 mt-1.5">
                {errors.department}
              </p>
            )}
          </div>

          {/* Year / Batch */}
          <div>
            <label
              className="block text-xs text-[#94A3B8] mb-1.5"
              htmlFor="acc-yearbatch"
            >
              Year / Batch
            </label>

            <input
              id="acc-yearbatch"
              type="text"
              value={form.yearBatch}
              onChange={(e) =>
                updateField("yearBatch", e.target.value)
              }
              className={inputClass(errors.yearBatch)}
              placeholder="e.g. Final Year (2024-2028)"
            />

            {errors.yearBatch && (
              <p className="text-xs text-red-400 mt-1.5">
                {errors.yearBatch}
              </p>
            )}
          </div>

          {/* College */}
          <div>
            <label
              className="block text-xs text-[#94A3B8] mb-1.5"
              htmlFor="acc-college"
            >
              College
            </label>

            <input
              id="acc-college"
              type="text"
              value={form.college}
              onChange={(e) =>
                updateField("college", e.target.value)
              }
              className={inputClass(errors.college)}
              placeholder="Your college name"
            />

            {errors.college && (
              <p className="text-xs text-red-400 mt-1.5">
                {errors.college}
              </p>
            )}
          </div>

          {/* Bio */}
          <div>
            <label
              className="block text-xs text-[#94A3B8] mb-1.5"
              htmlFor="acc-bio"
            >
              Bio
            </label>

            <textarea
              id="acc-bio"
              rows={3}
              value={form.bio}
              onChange={(e) =>
                updateField("bio", e.target.value)
              }
              className={`${inputClass(errors.bio)} resize-none`}
              placeholder="Tell us a bit about yourself"
            />

            {errors.bio && (
              <p className="text-xs text-red-400 mt-1.5">
                {errors.bio}
              </p>
            )}
          </div>

        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 px-6 py-5 border-t border-white/10">

          <button
            type="button"
            onClick={onCancel}
            disabled={isSaving}
            className="px-4 py-2.5 rounded-xl text-sm font-medium text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-colors disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleSave}
            disabled={!isValid || isSaving}
            className="px-4 py-2.5 rounded-xl text-sm font-medium text-white bg-[#8B5CF6] hover:bg-[#6D4FD1] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            {isSaving ? "Saving..." : "Save Changes"}
          </button>

        </div>

      </div>
    </div>
  );
}8