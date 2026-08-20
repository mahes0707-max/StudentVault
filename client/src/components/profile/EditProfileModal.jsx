import React, { useEffect, useRef, useState } from "react";
import { X, Camera, Trash2, User as UserIcon } from "lucide-react";

const BIO_LIMIT = 200;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function EditProfileModal({ profile, onCancel, onSave }) {
  const [form, setForm] = useState({
    name: profile.name,
    role: profile.role,
    location: profile.location,
    bio: profile.bio,
    email: profile.email,
    photo: profile.photo,
  });
  const [errors, setErrors] = useState({});
  const fileInputRef = useRef(null);
  const panelRef = useRef(null);

  // Lock background scroll while open
  useEffect(() => {
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, []);

  // Escape to close
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onCancel]);

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const validate = (data) => {
    const nextErrors = {};
    if (!data.name.trim()) nextErrors.name = "Name cannot be empty.";
    if (!data.role.trim()) nextErrors.role = "Role cannot be empty.";
    if (!EMAIL_REGEX.test(data.email.trim())) nextErrors.email = "Enter a valid email address.";
    if (data.bio.length > BIO_LIMIT) nextErrors.bio = `Bio cannot exceed ${BIO_LIMIT} characters.`;
    return nextErrors;
  };

  // Re-validate on every change so Save disables/enables live
  useEffect(() => {
    setErrors(validate(form));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [form]);

  const isValid = Object.keys(errors).length === 0;

  const handlePhotoSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => updateField("photo", reader.result);
    reader.readAsDataURL(file);
    // allow re-selecting the same file later
    e.target.value = "";
  };

  const handleRemovePhoto = () => updateField("photo", null);

  const handleSave = () => {
    const finalErrors = validate(form);
    setErrors(finalErrors);
    if (Object.keys(finalErrors).length > 0) return;
    onSave({ ...profile, ...form });
  };

  const handleOverlayClick = (e) => {
    if (panelRef.current && !panelRef.current.contains(e.target)) {
      onCancel();
    }
  };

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
        className="w-full max-w-2xl bg-[#1E1B4B] border border-white/10 rounded-2xl shadow-2xl my-8 sm:my-0"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
          <h2 className="text-lg font-semibold text-white">Edit Profile</h2>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Close"
            className="flex items-center justify-center w-8 h-8 rounded-lg text-[#94A3B8] hover:bg-white/10 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-6 space-y-8 max-h-[70vh] overflow-y-auto">
          {/* 1. Profile Photo */}
          <section>
            <h3 className="text-sm font-semibold text-white mb-3">Profile Photo</h3>
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-full bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden shrink-0">
                {form.photo ? (
                  <img src={form.photo} alt="Selected preview" className="w-full h-full object-cover" />
                ) : (
                  <UserIcon className="w-8 h-8 text-[#94A3B8]" strokeWidth={1.7} />
                )}
              </div>

              <div className="flex flex-col gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handlePhotoSelect}
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-sm text-white px-3.5 py-2 rounded-xl transition-colors w-fit"
                >
                  <Camera className="w-3.5 h-3.5" />
                  Change Photo
                </button>

                {form.photo && (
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

          {/* 2. Personal Information */}
          <section>
            <h3 className="text-sm font-semibold text-white mb-3">Personal Information</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-[#94A3B8] mb-1.5" htmlFor="edit-name">
                  Full Name
                </label>
                <input
                  id="edit-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => updateField("name", e.target.value)}
                  className={`w-full bg-white/5 border rounded-xl px-3.5 py-2.5 text-sm text-white placeholder:text-[#94A3B8]/60 focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/50 transition-colors ${
                    errors.name ? "border-red-400/60" : "border-white/10"
                  }`}
                  placeholder="Your full name"
                />
                {errors.name && <p className="text-xs text-red-400 mt-1.5">{errors.name}</p>}
              </div>

              <div>
                <label className="block text-xs text-[#94A3B8] mb-1.5" htmlFor="edit-role">
                  Professional Role
                </label>
                <input
                  id="edit-role"
                  type="text"
                  value={form.role}
                  onChange={(e) => updateField("role", e.target.value)}
                  className={`w-full bg-white/5 border rounded-xl px-3.5 py-2.5 text-sm text-white placeholder:text-[#94A3B8]/60 focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/50 transition-colors ${
                    errors.role ? "border-red-400/60" : "border-white/10"
                  }`}
                  placeholder="e.g. AI & DS Engineer"
                />
                {errors.role && <p className="text-xs text-red-400 mt-1.5">{errors.role}</p>}
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs text-[#94A3B8] mb-1.5" htmlFor="edit-location">
                  Location
                </label>
                <input
                  id="edit-location"
                  type="text"
                  value={form.location}
                  onChange={(e) => updateField("location", e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder:text-[#94A3B8]/60 focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/50 transition-colors"
                  placeholder="City, Country"
                />
              </div>
            </div>
          </section>

          {/* 3. About */}
          <section>
            <h3 className="text-sm font-semibold text-white mb-3">About</h3>
            <label className="block text-xs text-[#94A3B8] mb-1.5" htmlFor="edit-bio">
              Bio
            </label>
            <textarea
              id="edit-bio"
              rows={3}
              value={form.bio}
              onChange={(e) => updateField("bio", e.target.value.slice(0, BIO_LIMIT + 20))}
              className={`w-full bg-white/5 border rounded-xl px-3.5 py-2.5 text-sm text-white placeholder:text-[#94A3B8]/60 focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/50 transition-colors resize-none ${
                errors.bio ? "border-red-400/60" : "border-white/10"
              }`}
              placeholder="Tell us a bit about yourself"
            />
            <div className="flex items-center justify-between mt-1.5">
              {errors.bio ? (
                <p className="text-xs text-red-400">{errors.bio}</p>
              ) : (
                <span />
              )}
              <p
                className={`text-xs ${
                  form.bio.length > BIO_LIMIT ? "text-red-400" : "text-[#94A3B8]"
                }`}
              >
                {form.bio.length}/{BIO_LIMIT}
              </p>
            </div>
          </section>

          {/* 4. Contact Information */}
          <section>
            <h3 className="text-sm font-semibold text-white mb-3">Contact Information</h3>
            <label className="block text-xs text-[#94A3B8] mb-1.5" htmlFor="edit-email">
              Email
            </label>
            <input
              id="edit-email"
              type="email"
              value={form.email}
              onChange={(e) => updateField("email", e.target.value)}
              className={`w-full bg-white/5 border rounded-xl px-3.5 py-2.5 text-sm text-white placeholder:text-[#94A3B8]/60 focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/50 transition-colors ${
                errors.email ? "border-red-400/60" : "border-white/10"
              }`}
              placeholder="you@example.com"
            />
            {errors.email && <p className="text-xs text-red-400 mt-1.5">{errors.email}</p>}
          </section>

          {/* 5. Account Information */}
          <section>
            <h3 className="text-sm font-semibold text-white mb-3">Account Information</h3>
            <label className="block text-xs text-[#94A3B8] mb-1.5">Joined Date</label>
            <div className="w-full bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-[#94A3B8]">
              {profile.joined}
            </div>
          </section>
        </div>

        {/* 6. Actions */}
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
            disabled={!isValid}
            className="px-4 py-2.5 rounded-xl text-sm font-medium text-white bg-[#8B5CF6] hover:bg-[#6D4FD1] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
