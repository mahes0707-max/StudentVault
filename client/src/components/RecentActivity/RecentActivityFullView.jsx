import React, { useState } from "react";
import {
  UploadCloud,
  FolderPlus,
  Share2,
  Trash2,
  Link2,
  Download,
  Pencil,
  Star,
  RotateCcw,
} from "lucide-react";
import ActivityTimeline from "./ActivityTimeline";

const initialActivities = [
  {
    id: 1,
    icon: UploadCloud,
    color: "#8B5CF6",
    description: "You uploaded",
    fileName: "Operating Systems Notes.pdf",
    type: "Upload",
    location: "Operating System folder",
    time: "2 hours ago",
    dateLabel: "Today",
  },
  {
    id: 2,
    icon: FolderPlus,
    color: "#60A5FA",
    description: "You created folder",
    fileName: "Semester 5 Notes",
    type: "Folder Created",
    location: "",
    time: "Yesterday",
    dateLabel: "Yesterday",
  },
  {
    id: 3,
    icon: Share2,
    color: "#34D399",
    description: "You shared",
    fileName: "Resume.pdf",
    type: "Shared",
    location: "",
    time: "2 days ago",
    dateLabel: "2 days ago",
  },
  {
    id: 4,
    icon: Trash2,
    color: "#F87171",
    description: "You deleted",
    fileName: "Old Assignment.docx",
    type: "Deleted",
    location: "",
    time: "3 days ago",
    dateLabel: "3 days ago",
  },
  {
    id: 5,
    icon: Link2,
    color: "#FB923C",
    description: "You generated a secure share link for",
    fileName: "DBMS Important Questions.pptx",
    type: "Share Link",
    location: "",
    time: "5 days ago",
    dateLabel: "5 days ago",
  },
  {
    id: 6,
    icon: Download,
    color: "#22D3EE",
    description: "You downloaded",
    fileName: "Discrete Mathematics Formula.xlsx",
    type: "Downloaded",
    location: "",
    time: "6 days ago",
    dateLabel: "6 days ago",
  },
  {
    id: 7,
    icon: Pencil,
    color: "#C084FC",
    description: "You renamed",
    fileName: "notes_final_v2.docx to Operating System Notes.docx",
    type: "Renamed",
    location: "",
    time: "1 week ago",
    dateLabel: "1 week ago",
  },
  {
    id: 8,
    icon: Star,
    color: "#FACC15",
    description: "You starred",
    fileName: "Data Structures Notes.pdf",
    type: "Starred",
    location: "",
    time: "1 week ago",
    dateLabel: "1 week ago",
  },
  {
    id: 9,
    icon: RotateCcw,
    color: "#94A3B8",
    description: "You restored",
    fileName: "Web Development Resources.zip",
    type: "Restored",
    location: "",
    time: "2 weeks ago",
    dateLabel: "2 weeks ago",
  },
];

export default function RecentActivityFullView() {
  const [activities, setActivities] = useState(initialActivities);

  const handleRemove = (id) => {
    setActivities((prev) => prev.filter((activity) => activity.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#0F172A] px-4 py-6 sm:px-8 sm:py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-white">Recent Activity</h1>
          <p className="text-sm text-[#94A3B8] mt-1">
            Track everything you've done in StudentVault
          </p>
        </div>

        {/* Activity Card */}
        <ActivityTimeline activities={activities} onRemove={handleRemove} />
      </div>
    </div>
  );
}
