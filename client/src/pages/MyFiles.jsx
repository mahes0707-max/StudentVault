import React from "react";
import StatsCards from "../components/dashboard/StatsCards";
import PageHeader from "../components/files/PageHeader";
import FoldersSection from "../components/files/FoldersSection";
import FilesTable from "../components/files/FilesTable";
import Pagination from "../components/files/Pagination";

export default function MyFiles() {
  

  return (
  <div className="space-y-6">
    <PageHeader />

    <StatsCards />

    <FoldersSection />

    <PageHeader />

    <FilesTable />

    <Pagination
      currentPage={1}
      totalPages={26}
      pageSize={5}
      totalItems={128}
    />
  </div>
);
}
