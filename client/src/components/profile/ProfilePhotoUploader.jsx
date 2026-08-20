import React, { useRef, useState } from "react";
import { Camera, User as UserIcon } from "lucide-react";

const ACCEPTED_TYPES = ["image/png", "image/jpeg", "image/webp"];
const MAX_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

export default function ProfilePhotoUploader({
  photo,
  onPhotoChange,
}) {
  const fileInputRef = useRef(null);
  const [error, setError] = useState("");

  const handleCameraClick = () => {
    setError("");
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];

    // Allow selecting the same file again
    e.target.value = "";

    if (!file) return;

    if (!ACCEPTED_TYPES.includes(file.type)) {
      setError("Please select a JPG, PNG, or WEBP image.");
      return;
    }

    if (file.size > MAX_SIZE_BYTES) {
      setError("Image must be smaller than 5 MB.");
      return;
    }

    setError("");

    const reader = new FileReader();

    reader.onload = () => {
      onPhotoChange(reader.result);
    };

    reader.onerror = () => {
      setError("Couldn't read that file. Please try again.");
    };

    reader.readAsDataURL(file);
  };

  return (
    <div className="flex flex-col items-center sm:items-start gap-1.5">
      <div className="relative w-20 h-20 sm:w-24 sm:h-24 shrink-0">
        <div className="w-full h-full rounded-full bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden">
          {photo ? (
            <img
              src={photo}
              alt="Profile"
              className="w-full h-full object-cover"
            />
          ) : (
            <UserIcon
              className="w-9 h-9 text-[#94A3B8]"
              strokeWidth={1.7}
            />
          )}
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          className="hidden"
          onChange={handleFileChange}
        />

        {/* Camera / Change Photo */}
        <button
          type="button"
          onClick={handleCameraClick}
          aria-label="Change profile photo"
          className="absolute bottom-0 right-0 flex items-center justify-center w-7 h-7 rounded-full bg-[#8B5CF6] hover:bg-[#6D4FD1] border-2 border-[#1E1B4B] text-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#8B5CF6] focus:ring-offset-2 focus:ring-offset-[#1E1B4B]"
        >
          <Camera className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Validation error */}
      {error && (
        <p className="text-xs text-red-400 max-w-[10rem] text-center sm:text-left">
          {error}
        </p>
      )}
    </div>
  );
}