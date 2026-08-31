import React, { useEffect, useRef, useState } from "react";
import {
  X,
  Camera,
  Trash2,
  User as UserIcon,
} from "lucide-react";

import {
  updateProfile,
  updateProfilePhoto,
} from "../../services/userService";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function EditProfileModal({
  profile,
  onCancel,
  onSave,
}) {
  const [form, setForm] = useState({
    name: profile?.name || "",
    role: profile?.role || "",
    profileImage: profile?.profileImage || "",
  });

  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const [errors, setErrors] = useState({});
  const [isSaving, setIsSaving] = useState(false);
  const fileInputRef = useRef(null);
  const panelRef = useRef(null);


  // ==========================================
  // LOCK BACKGROUND SCROLL
  // ==========================================
  useEffect(() => {
    const original = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = original;
    };
  }, []);


  // ==========================================
  // ESCAPE TO CLOSE
  // ==========================================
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


  // ==========================================
  // UPDATE FIELD
  // ==========================================
  const updateField = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };


  // ==========================================
  // VALIDATION
  // ==========================================
  const validate = (data) => {
    const nextErrors = {};

    if (!data.name.trim()) {
      nextErrors.name = "Name cannot be empty.";
    }

    if (!data.role.trim()) {
      nextErrors.role = "Role cannot be empty.";
    }

    if (
      profile?.email &&
      !EMAIL_REGEX.test(profile.email.trim())
    ) {
      nextErrors.email = "Invalid email address.";
    }

    return nextErrors;
  };


  // ==========================================
  // LIVE VALIDATION
  // ==========================================
  useEffect(() => {
    setErrors(validate(form));

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [form]);


  const isValid = Object.keys(errors).length === 0;


  // ==========================================
  // SELECT PHOTO
  // ==========================================
  const handlePhotoSelect = (e) => {
  const file = e.target.files?.[0];

  if (!file) return;

  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/webp",
  ];

  if (!allowedTypes.includes(file.type)) {
    alert("Please select JPG, PNG or WEBP image.");
    e.target.value = "";
    return;
  }

  if (file.size > 5 * 1024 * 1024) {
    alert("Image must be smaller than 5 MB.");
    e.target.value = "";
    return;
  }

  // Store actual File
  setSelectedPhoto(file);

  // Preview only
  const previewUrl = URL.createObjectURL(file);

  updateField("profileImage", previewUrl);

  e.target.value = "";
};

  // ==========================================
  // REMOVE PHOTO
  // ==========================================
  const handleRemovePhoto = () => {
  setSelectedPhoto(null);
  updateField("profileImage", null);
};


  // ==========================================
  // SAVE
  // ==========================================
  const handleSave = async () => {
  const finalErrors = validate(form);

  setErrors(finalErrors);

  if (Object.keys(finalErrors).length > 0) return;

  try {
    setIsSaving(true);

    const data = await updateProfile({
      name: form.name,
      role: form.role,
    });

    onSave(data.user);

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

  // ==========================================
  // OVERLAY CLICK
  // ==========================================
  const handleOverlayClick = (e) => {
    if (
      panelRef.current &&
      !panelRef.current.contains(e.target)
    ) {
      onCancel();
    }
  };


  // ==========================================
  // INPUT CLASS
  // ==========================================
  const inputClass = (hasError) =>
    `w-full bg-white/5 border rounded-xl px-3.5 py-2.5 text-sm text-white placeholder:text-[#94A3B8]/60 focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/50 transition-colors ${
      hasError
        ? "border-red-400/60"
        : "border-white/10"
    }`;


  return (
    <div
      className="fixed inset-0 z-50 flex items-start sm:items-center justify-center bg-black/60 backdrop-blur-sm overflow-y-auto p-4 sm:p-6"
      onMouseDown={handleOverlayClick}
    >

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Edit Profile"
        className="w-full max-w-lg bg-[#1E1B4B] border border-white/10 rounded-2xl shadow-2xl my-8 sm:my-0"
      >

        {/* ======================================
            HEADER
        ====================================== */}

        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">

          <h2 className="text-lg font-semibold text-white">
            Edit Profile
          </h2>

          <button
            type="button"
            onClick={onCancel}
            aria-label="Close"
            className="flex items-center justify-center w-8 h-8 rounded-lg text-[#94A3B8] hover:bg-white/10 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

        </div>


        {/* ======================================
            BODY
        ====================================== */}

        <div className="px-6 py-6 space-y-6">


          {/* ======================================
              1. PROFILE PHOTO
          ====================================== */}

          <section>

            <h3 className="text-sm font-semibold text-white mb-3">
              Profile Photo
            </h3>

            <div className="flex items-center gap-4">

              <div className="w-20 h-20 rounded-full bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden shrink-0">

                {form.profileImage ? (

                  <img
                    src={form.profileImage}
                    alt="Profile preview"
                    className="w-full h-full object-cover"
                  />

                ) : (

                  <UserIcon
                    className="w-8 h-8 text-[#94A3B8]"
                    strokeWidth={1.7}
                  />

                )}

              </div>


              <div className="flex flex-col gap-2">

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  className="hidden"
                  onChange={handlePhotoSelect}
                />


                <button
                  type="button"
                  onClick={() =>
                    fileInputRef.current?.click()
                  }
                  className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-sm text-white px-3.5 py-2 rounded-xl transition-colors w-fit"
                >
                  <Camera className="w-3.5 h-3.5" />
                  Change Photo
                </button>


                {form.profileImage && (

                  <button
                    type="button"
                    onClick={handleRemovePhoto}
                    className="inline-flex items-center gap-2 text-sm text-red-400 hover:text-red-300 px-1 w-fit transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Remove photo
                  </button>

                )}

              </div>

            </div>

          </section>


          {/* ======================================
              2. NAME
          ====================================== */}

          <section>

            <label
              className="block text-xs text-[#94A3B8] mb-1.5"
              htmlFor="edit-name"
            >
              Full Name
            </label>

            <input
              id="edit-name"
              type="text"
              value={form.name}
              onChange={(e) =>
                updateField(
                  "name",
                  e.target.value
                )
              }
              className={inputClass(errors.name)}
              placeholder="Your full name"
            />

            {errors.name && (
              <p className="text-xs text-red-400 mt-1.5">
                {errors.name}
              </p>
            )}

          </section>


          {/* ======================================
              3. ROLE
          ====================================== */}

          <section>

            <label
              className="block text-xs text-[#94A3B8] mb-1.5"
              htmlFor="edit-role"
            >
              Professional Role
            </label>

            <input
                  id="edit-role"
                  type="text"
                  value={form.role}
                  onChange={(e) =>
                    updateField("role", e.target.value)
                  }
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder:text-[#94A3B8]/60 focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/50"
                  placeholder="e.g. AI & DS Engineer"
                />

            {errors.role && (
              <p className="text-xs text-red-400 mt-1.5">
                {errors.role}
              </p>
            )}

          </section>


          {/* ======================================
              4. EMAIL
          ====================================== */}

          <section>

            <label className="block text-xs text-[#94A3B8] mb-1.5">
              Email Address
            </label>

            <input
              type="email"
              value={profile?.email || ""}
              disabled
              className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-[#94A3B8] cursor-not-allowed"
            />

          </section>


          {/* ======================================
              5. DATE OF JOINING
          ====================================== */}

          <section>

            <label className="block text-xs text-[#94A3B8] mb-1.5">
              Date of Joining
            </label>

            <div className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-[#94A3B8]">
              {profile?.joined || "Not available"}
            </div>

          </section>


          {/* ======================================
              6. LOCATION
          ====================================== */}

          <section>

            <label className="block text-xs text-[#94A3B8] mb-1.5">
              Location
            </label>

            <div className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-[#94A3B8]">
              India
            </div>

          </section>

        </div>


        {/* ======================================
            ACTIONS
        ====================================== */}

        <div className="flex items-center justify-end gap-3 px-6 py-5 border-t border-white/10">

          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2.5 rounded-xl text-sm font-medium text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
          >
            Cancel
          </button>


          <button
                  type="button"
                  onClick={handleSave}
                  disabled={!isValid || isSaving}
                  className="px-4 py-2.5 rounded-xl text-sm font-medium text-white bg-[#8B5CF6] hover:bg-[#6D4FD1] disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
                >
                  {isSaving ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Saving...
                    </>
                  ) : (
                    "Save Changes"
                  )}
                </button>

        </div>

      </div>

    </div>
  );
}