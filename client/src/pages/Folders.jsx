import React from "react";
import PageHeader from "../components/folders/PageHeader";
import Pagination from "../components/files/Pagination";
import FolderStatsCards from "../components/folders/FolderStatsCards";
import FoldersGrid from "../components/folders/FoldersGrid";
import StatsCards from "../components/dashboard/StatsCards";
export default function Folders() {
  return (
    <div className="min-h-screen bg-[#0F172A] lg:flex">
      <div className="flex-1 min-w-0">
        <main className="px-4 sm:px-6 lg:px-8 py-6 space-y-6 max-w-[1600px] mx-auto">
          <PageHeader
            title="Folders"
            subtitle="Browse and manage all your folders in one place"
            onUpload={() => {}}
            onCreateFolder={() => {}}
          />

          <FolderStatsCards />
          <StatsCards />
          <div className="space-y-5">
            <FoldersGrid />
            <Pagination
              currentPage={1}
              totalPages={3}
              pageSize={10}
              totalItems={24}
              itemLabel="folders"
            />
          </div>
        </main>
      </div>
    </div>
  );
}
