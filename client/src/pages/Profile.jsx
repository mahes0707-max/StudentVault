import React from "react";
import ProfileHeader from "../components/profile/ProfileHeader";
import ProfileBanner from "../components/profile/ProfileBanner";
import AccountDetails from "../components/profile/AccountDetails";
import ProfileOverview from "../components/profile/ProfileOverview";
import ProfileActivity from "../components/profile/ProfileActivity";
import ProfilePreferences from "../components/profile/ProfilePreferences";

export default function Profile() {


  return (
    <div className="min-h-screen bg-[#0F172A] lg:flex">
      

      <div className="flex-1 min-w-0">
      

        <main className="px-4 sm:px-6 lg:px-8 py-6 space-y-6 max-w-[1600px] mx-auto">
          <ProfileHeader />

          <ProfileBanner onEditProfile={() => {}} onChangePhoto={() => {}} />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            <AccountDetails />
            <ProfileOverview />
          </div>

          <ProfileActivity />

          <ProfilePreferences />
        </main>
      </div>
    </div>
  );
}
