import React from "react";
import Pagination from "../components/files/Pagination";
import StarredHeader from "../components/starred/StarredHeader";
import StarredStatsCards from "../components/starred/StarredStatsCards";
import StarredFoldersSection from "../components/starred/StarredFoldersSection";
import StarredFilesTable from "../components/starred/StarredFilesTable";
export default function Starred() {
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-[#0F172A] lg:flex">
      <div className="flex-1 min-w-0">
        <main className="px-4 sm:px-6 lg:px-8 py-6 space-y-6 max-w-[1600px] mx-auto">
          <StarredHeader onRemoveAll={() => {}} />

          <StarredStatsCards />

          <div className="space-y-5">
            <StarredFoldersSection />
            <StarredFilesTable />
            <Pagination
              currentPage={1}
              totalPages={3}
              pageSize={5}
              totalItems={15}
              itemLabel="items"
            />
          </div>
        </main>
      </div>
    </div>
  );
}
