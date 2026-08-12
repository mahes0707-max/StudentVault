import React from "react";
import SettingsHeader from "../components/settings/SettingsHeader";
import SettingsList from "../components/settings/SettingsList";

export default function Settings() {
  return (
    <div className="min-h-screen bg-[#0F172A] lg:flex">
      <div className="flex-1 min-w-0">
        <main className="px-4 sm:px-6 lg:px-8 py-6 space-y-6 max-w-[1600px] mx-auto">
          <SettingsHeader />
          <SettingsList />
        </main>
      </div>
    </div>
  );
}
