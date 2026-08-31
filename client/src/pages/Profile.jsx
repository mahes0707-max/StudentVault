import React, { useEffect, useState } from "react";

import ProfileHeader from "../components/profile/ProfileHeader";
import ProfileBanner from "../components/profile/ProfileBanner";
import AccountDetails from "../components/profile/AccountDetails";
import ProfileOverview from "../components/profile/ProfileOverview";

import { getProfile } from "../services/userService";

export default function Profile() {

  const [profile, setProfile] = useState({
  user: null,
  overview: {},
});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProfile = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getProfile();

      setProfile(data);

    } catch (error) {
      console.error("Profile fetch error:", error);

      setError(
        error.response?.data?.message ||
        "Failed to load profile"
      );

    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    fetchProfile();
  }, []);


  // Loading
  if (loading) {
    return (
      <div className="min-h-screen bg-[#0F172A] flex items-center justify-center">
        <p className="text-[#94A3B8]">
          Loading profile...
        </p>
      </div>
    );
  }


  // Error
  if (error) {
    return (
      <div className="min-h-screen bg-[#0F172A] flex items-center justify-center">
        <div className="text-center">

          <p className="text-red-400 mb-4">
            {error}
          </p>

          <button
            onClick={fetchProfile}
            className="px-4 py-2 rounded-xl bg-[#8B5CF6] text-white"
          >
            Try Again
          </button>

        </div>
      </div>
    );
  }


  if (!profile) {
    return null;
  }


  return (
    <div className="min-h-screen bg-[#0F172A] lg:flex">

      <div className="flex-1 min-w-0">

        <main className="px-4 sm:px-6 lg:px-8 py-6 space-y-6 max-w-[1600px] mx-auto">

          <ProfileHeader />

          <ProfileBanner
            profile={profile.user}
            onProfileUpdate={setProfile}
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">

            <AccountDetails
              profile={profile.user}
              onProfileUpdate={setProfile}
            />

            <ProfileOverview
              overview={profile.overview}
            />

          </div>

        </main>

      </div>

    </div>
  );
}