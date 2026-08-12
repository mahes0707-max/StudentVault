import React from "react";
import Pagination from "../components/files/Pagination";
import RecentHeader from "../components/recent/RecentHeader";
import RecentStatsCards from "../components/recent/RecentStatsCards";
import RecentActivityTable from "../components/recent/RecentActivityTable";

export default function Recent() {
  return (
    <div className="min-h-screen bg-[#0F172A] lg:flex">
      <div className="flex-1 min-w-0">
        <main className="px-4 sm:px-6 lg:px-8 py-6 space-y-6 max-w-[1600px] mx-auto">
          <RecentHeader />

          <RecentStatsCards />

          <div className="space-y-5">
            <RecentActivityTable />
            <Pagination
              currentPage={1}
              totalPages={16}
              pageSize={8}
              totalItems={128}
              itemLabel="items"
            />
          </div>
        </main>
      </div>
    </div>
  );
}
