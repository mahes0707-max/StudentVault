import React, { useState } from "react";
import {
  BadgeCheck,
  Mail,
  Calendar,
  MapPin,
  Edit3,
} from "lucide-react";

import EditProfileModal from "./EditProfileModal";
import ProfilePhotoUploader from "./ProfilePhotoUploader";

import {
  
  updateProfilePhoto,
} from "../../services/userService";

export default function ProfileBanner({
  profile,
  onProfileUpdate,
}) {
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  // ==========================================
  // BACKEND PROFILE DATA
  // ==========================================
  const currentProfile = {
    name: profile?.name || "User",

    role: profile?.role || "Student",

    email: profile?.email || "",

    joined: profile?.joinedAt
      ? new Date(profile.joinedAt).toLocaleDateString(
          "en-US",
          {
            month: "short",
            year: "numeric",
          }
        )
      : "",

    location: "India",

    photo: profile?.profileImage || null,
  };


  // ==========================================
  // EDIT PROFILE
  // ==========================================
  const handleSave = (updatedProfile) => {

    setIsEditOpen(false);

    // Update parent Profile.jsx state
   if (onProfileUpdate) {
  onProfileUpdate((prev) => ({
    ...prev,

    user: {
      ...prev.user,
      profileImage: data.user.profileImage,
    },
  }));
}

// Update localStorage
const storedUser = JSON.parse(
  localStorage.getItem("user") || "{}"
);

localStorage.setItem(
  "user",
  JSON.stringify({
    ...storedUser,
    profileImage: data.user.profileImage,
  })
);

// Tell TopNavbar to refresh profile photo
window.dispatchEvent(new Event("profileUpdated"));};


  // ==========================================
  // PROFILE PHOTO
  // ==========================================
 const handlePhotoChange = async (file) => {
  if (!file) return;

  try {
    setIsUploading(true);

    const formData = new FormData();

    formData.append("profileImage", file);

    const data = await updateProfilePhoto(formData);

    console.log("Profile photo upload response:", data);

    if (!data?.user?.profileImage) {
      throw new Error("Profile image URL not received");
    }

    // Update UI immediately
    onProfileUpdate((prev) => ({
      ...prev,
      user: {
        ...prev.user,
        profileImage: data.user.profileImage,
      },
    }));

  } catch (error) {
    console.error("Profile photo upload error:", error);

    alert(
      error.response?.data?.message ||
      error.message ||
      "Failed to update profile photo"
    );
  } finally {
    setIsUploading(false);
  }
};

  return (
    <>
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#6D4FD1] via-[#4C3A9E] to-[#1E1B4B] p-6 sm:p-8">

        {/* Decorative wave lines */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 h-full w-2/3 opacity-40"
          viewBox="0 0 500 300"
          fill="none"
          preserveAspectRatio="xMaxYMid slice"
        >
          <path
            d="M0 220 C 100 180, 150 260, 250 200 S 400 140, 500 190"
            stroke="white"
            strokeOpacity="0.25"
            strokeWidth="1.5"
          />

          <path
            d="M0 250 C 100 210, 150 290, 250 230 S 400 170, 500 220"
            stroke="white"
            strokeOpacity="0.18"
            strokeWidth="1.5"
          />

          <path
            d="M0 190 C 100 150, 150 230, 250 170 S 400 110, 500 160"
            stroke="white"
            strokeOpacity="0.15"
            strokeWidth="1.5"
          />
        </svg>


        <div className="relative flex flex-col sm:flex-row sm:items-start gap-6">

          {/* ======================================
              AVATAR
          ====================================== */}
          <div className="relative shrink-0 mx-auto sm:mx-0">

            <ProfilePhotoUploader
              photo={currentProfile.photo}
              onPhotoChange={handlePhotoChange}
            />

            {isUploading && (
              <div className="absolute inset-0 rounded-full bg-black/60 flex items-center justify-center">

                <span className="text-xs text-white">
                  Uploading...
                </span>

              </div>
            )}

          </div>


          {/* ======================================
              PROFILE INFO
          ====================================== */}
          <div className="flex-1 min-w-0 text-center sm:text-left">

            <div className="flex items-center justify-center sm:justify-start gap-2">

              <h2 className="text-xl sm:text-2xl font-bold text-white">
                {currentProfile.name}
              </h2>

              <BadgeCheck className="w-5 h-5 text-[#c7b3f9] fill-[#8B5CF6]" />

            </div>


            <p className="text-sm sm:text-base font-medium text-[#c7b3f9] mt-1">
              {currentProfile.role}
            </p>


           


            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-6 gap-y-2 mt-4 text-sm text-white/70">

              <span className="inline-flex items-center gap-2">
                <Mail className="w-4 h-4" />
                {currentProfile.email}
              </span>


              <span className="inline-flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Joined {currentProfile.joined}
              </span>


              <span className="inline-flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                {currentProfile.location}
              </span>

            </div>

          </div>


          {/* ======================================
              EDIT BUTTON
          ====================================== */}
          <button
            type="button"
            onClick={() => setIsEditOpen(true)}
            className="inline-flex items-center gap-2 self-center sm:self-start border border-white/25 hover:bg-white/10 text-white font-medium px-5 py-2.5 rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 shrink-0"
          >
            <Edit3 className="w-4 h-4" />
            Edit Profile
          </button>

        </div>

      </div>


      {/* ==========================================
          EDIT PROFILE MODAL
      ========================================== */}
      {isEditOpen && (
        <EditProfileModal
          profile={currentProfile}
          onCancel={() => setIsEditOpen(false)}
          onSave={handleSave}
        />
      )}

    </>
  );
}