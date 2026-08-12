import { useState } from "react";

import StatsCards from "../components/dashboard/StatsCards";
import PageHeader from "../components/files/PageHeader";
import FoldersSection from "../components/files/FoldersSection";
import FilesTable from "../components/files/FilesTable";
import FilesGrid from "../components/files/FilesGrid";
import Pagination from "../components/files/Pagination";
import UploadModal from "../components/files/UploadModal";
export default function MyFiles() {
  const [viewMode, setViewMode] = useState("list");
  const [uploadOpen, setUploadOpen] = useState(false);
  return (
    <div className="space-y-6">
      <PageHeader
        onUpload={() => setUploadOpen(true)}
        onCreateFolder={() => {}}
      />

      <StatsCards />

      <FoldersSection />

      {viewMode === "list" ? (
        <FilesTable
          viewMode={viewMode}
          onViewChange={setViewMode}
        />
      ) : (
        <FilesGrid
          viewMode={viewMode}
          onViewChange={setViewMode}
        />
      )}

      <Pagination
        currentPage={1}
        totalPages={26}
        pageSize={5}
        totalItems={128}
      />

      <UploadModal
        isOpen={uploadOpen}
        onClose={() => setUploadOpen(false)}
      />
    </div>
  );
}