import React, { useState } from "react";
import Pagination from "../components/files/Pagination";
import TrashHeader from "../components/trash/TrashHeader";
import TrashStatsCards from "../components/trash/TrashStatsCards";
import TrashInfoBanner from "../components/trash/TrashInfoBanner";
import TrashItemsTable from "../components/trash/TrashItemsTable";

const initialTrashItems = [
  {
    id: 1,
    kind: "file",
    name: "Data Structures Notes.pdf",
    type: "PDF",
    location: "Semester 4 Notes",
    deletedOn: "2 hours ago",
    size: "2.4 MB",
  },
  {
    id: 2,
    kind: "file",
    name: "Operating System Notes.docx",
    type: "DOCX",
    location: "Operating System",
    deletedOn: "Yesterday",
    size: "1.8 MB",
  },
 {
    id: 3,
    kind: "file",
    name: "DBMS Important Questions.pptx",
    type: "PPTX",
    location: "DBMS",
    deletedOn: "2 days ago",
    size: "3.2 MB",
  },
  {
    id: 4,
    kind: "file",
    name: "Discrete Mathematics Formula.xlsx",
    type: "XLSX",
    location: "Mathematics",
    deletedOn: "3 days ago",
    size: "1.2 MB",
  },
  {
    id: 5,
    kind: "folder",
    name: "Projects",
    type: "Folder",
    location: null,
    deletedOn: "3 days ago",
    size: null,
  },
  {
    id: 6,
    kind: "file",
    name: "Web Development Resources.zip",
    type: "ZIP",
    location: "Resources",
    deletedOn: "5 days ago",
    size: "24.5 MB",
  },
  {
    id: 7,
    kind: "file",
    name: "Aptitude Shortcuts.docx",
    type: "DOCX",
    location: "Aptitude",
    deletedOn: "6 days ago",
    size: "1.1 MB",
  },
];

export default function Trash() {
  const [trashItems, setTrashItems] = useState(initialTrashItems);

    const handleEmptyTrash = () => {
    if (trashItems.length === 0) return;

    const confirmed = window.confirm(
      "Are you sure you want to permanently delete all items in Trash?"
    );

    if (!confirmed) return;

    setTrashItems([]);
  };

  return (
    <div className="min-h-screen bg-[#0F172A] lg:flex">
      <div className="flex-1 min-w-0">
        <main className="px-4 sm:px-6 lg:px-8 py-6 space-y-6 max-w-[1600px] mx-auto">

          <TrashHeader
            onEmptyTrash={handleEmptyTrash}
          />

          <TrashStatsCards />

          <TrashInfoBanner />

          <div className="space-y-5">
            <TrashItemsTable
              items={trashItems}
              setItems={setTrashItems}
            />

            <Pagination
              currentPage={1}
              totalPages={16}
              pageSize={7}
              totalItems={trashItems.length}
              itemLabel="items"
            />
          </div>

        </main>
      </div>
    </div>
  );
}