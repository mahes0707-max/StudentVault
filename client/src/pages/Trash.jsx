import React from "react";
import Pagination from "../components/files/Pagination";
import TrashHeader from "../components/trash/TrashHeader";
import TrashStatsCards from "../components/trash/TrashStatsCards";
import TrashInfoBanner from "../components/trash/TrashInfoBanner";
import TrashItemsTable from "../components/trash/TrashItemsTable";

export default function Trash() {
  return (
    <div className="min-h-screen bg-[#0F172A] lg:flex">
      <div className="flex-1 min-w-0">
        <main className="px-4 sm:px-6 lg:px-8 py-6 space-y-6 max-w-[1600px] mx-auto">
          <TrashHeader onEmptyTrash={() => {}} />

          <TrashStatsCards />

          <TrashInfoBanner />

          <div className="space-y-5">
            <TrashItemsTable />
            <Pagination
              currentPage={1}
              totalPages={16}
              pageSize={7}
              totalItems={128}
              itemLabel="items"
            />
          </div>
        </main>
      </div>
    </div>
  );
}
