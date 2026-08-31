import { useState } from "react";

import StatsCards from "../components/dashboard/StatsCards";
import PageHeader from "../components/files/PageHeader";
import FilesTable from "../components/files/FilesTable";
import Pagination from "../components/files/Pagination";
import UploadModal from "../components/files/UploadModal";
export default function MyFiles() {
  const [viewMode, setViewMode] = useState("list");
  const [uploadOpen, setUploadOpen] = useState(false);
  const [refreshFiles, setRefreshFiles] = useState(0);
  return (
    <div className="space-y-6">
      <PageHeader
        onUpload={() => setUploadOpen(true)}
        onCreateFolder={() => {}}
        onCreateSuccess={() => setRefreshFiles((prev) => prev + 1)}
      />

      <StatsCards />

     

      <FilesTable
    viewMode={viewMode}
    onViewChange={setViewMode}
    refreshTrigger={refreshFiles}
  />
        <Pagination
        currentPage={1}
        totalPages={26}
        pageSize={5}
        totalItems={128}
      />

      <UploadModal
        isOpen={uploadOpen}
        onClose={() => setUploadOpen(false)}
        onUploadSuccess={() => setRefreshFiles((prev) => prev + 1)}
      />
    </div>
  );
}