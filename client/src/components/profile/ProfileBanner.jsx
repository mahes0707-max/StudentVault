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

const initialProfile = {
  name: "Maheswaran M",
  role: "AI & DS Engineer",
  bio: "Passionate about learning, building real-world solutions and exploring new technologies.",
  email: "mahes@example.com",
  joined: "Feb 2024",
  location: "India",
  photo: null,
};

export default function ProfileBanner() {
  const [profile, setProfile] = useState(initialProfile);
  const [isEditOpen, setIsEditOpen] = useState(false);

  const handleSave = (updatedProfile) => {
    setProfile(updatedProfile);
    setIsEditOpen(false);
  };

  const handlePhotoChange = (newPhoto) => {
    setProfile((prev) => ({
      ...prev,
      photo: newPhoto,
    }));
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
          {/* Avatar */}
          <div className="relative shrink-0 mx-auto sm:mx-0">
            <ProfilePhotoUploader
              photo={profile.photo}
              onPhotoChange={handlePhotoChange}
              
            />
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0 text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                {profile.name}
              </h2>

              <BadgeCheck className="w-5 h-5 text-[#c7b3f9] fill-[#8B5CF6]" />
            </div>

            <p className="text-sm sm:text-base font-medium text-[#c7b3f9] mt-1">
              {profile.role}
            </p>

            <p className="text-sm text-white/70 mt-3 max-w-xl">
              {profile.bio}
            </p>

            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-6 gap-y-2 mt-4 text-sm text-white/70">
              <span className="inline-flex items-center gap-2">
                <Mail className="w-4 h-4" />
                {profile.email}
              </span>

              <span className="inline-flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Joined {profile.joined}
              </span>

              <span className="inline-flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                {profile.location}
              </span>
            </div>
          </div>

          {/* Edit button */}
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

      {/* Edit Profile Modal */}
      {isEditOpen && (
        <EditProfileModal
          profile={profile}
          onCancel={() => setIsEditOpen(false)}
          onSave={handleSave}
        />
      )}
    </>
  );
}