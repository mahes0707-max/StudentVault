import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Folder,
  FileText,
  Loader2,
} from "lucide-react";
import axios from "axios";

const API_URL = "http://localhost:5000/api/folders";

export default function FolderDetails() {
  const { folderId } = useParams();
  const navigate = useNavigate();

  const [folder, setFolder] = useState(null);
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchFolderFiles = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        `${API_URL}/${folderId}/files`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      setFolder(response.data.folder);
      setFiles(response.data.files || []);

    } catch (error) {
      console.error(
        "Failed to fetch folder files:",
        error.response?.data || error.message
      );

      setError(
        error.response?.data?.message ||
        "Failed to load folder files"
      );

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFolderFiles();
  }, [folderId]);

  return (
    <div className="min-h-screen bg-[#0F172A] text-white">

      {/* HEADER */}
      <div className="border-b border-white/10 bg-[#111827]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">

          <div className="flex items-center gap-4">

            {/* BACK BUTTON */}
            <button
              type="button"
              onClick={() => navigate("/dashboard/folders")}
              className="
                flex
                items-center
                justify-center
                w-10
                h-10
                rounded-xl
                text-[#94A3B8]
                hover:bg-white/10
                hover:text-white
                transition
              "
            >
              <ArrowLeft className="w-5 h-5" />
            </button>

            {/* FOLDER TITLE */}
            <div className="min-w-0">

              <div className="flex items-center gap-2">

                <Folder className="w-6 h-6 text-[#8B5CF6]" />

                <h1 className="text-xl sm:text-2xl font-semibold truncate">
                  {folder?.name || "Folder"}
                </h1>

              </div>

              <p className="text-sm text-[#94A3B8] mt-1">
                {files.length} file{files.length !== 1 ? "s" : ""}
              </p>

            </div>

          </div>

        </div>
      </div>


      {/* CONTENT */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">

        {/* LOADING */}
        {loading && (
          <div className="flex items-center justify-center py-20">

            <div className="flex items-center gap-3 text-[#94A3B8]">

              <Loader2 className="w-6 h-6 animate-spin text-[#8B5CF6]" />

              Loading folder...

            </div>

          </div>
        )}


        {/* ERROR */}
        {!loading && error && (
          <div
            className="
              rounded-xl
              border
              border-red-500/20
              bg-red-500/10
              px-5
              py-4
              text-red-300
            "
          >
            {error}
          </div>
        )}


        {/* EMPTY FOLDER */}
        {!loading && !error && files.length === 0 && (
          <div
            className="
              flex
              flex-col
              items-center
              justify-center
              py-24
              border
              border-dashed
              border-white/10
              rounded-2xl
              bg-white/[0.02]
            "
          >
            <Folder className="w-12 h-12 text-[#475569] mb-4" />

            <h2 className="text-lg font-medium">
              This folder is empty
            </h2>

            <p className="text-sm text-[#94A3B8] mt-2">
              No files are available in this folder.
            </p>

          </div>
        )}


        {/* FILES */}
        {!loading && !error && files.length > 0 && (

          <div
            className="
              grid
              grid-cols-1
              sm:grid-cols-2
              lg:grid-cols-3
              xl:grid-cols-4
              gap-4
            "
          >
            {files.map((file) => (

                          <div
                            key={file._id}
                            onClick={() => {
                            if (file.fileUrl) {
                                window.open(
                                file.fileUrl,
                                "_blank",
                                "noopener,noreferrer"
                                );
                            }
                            }}
                                        className="
                                group
                                cursor-pointer
                                rounded-xl
                                border
                                border-white/10
                                bg-[#111827]
                                p-4
                                hover:border-[#8B5CF6]/50
                                hover:bg-white/[0.03]
                                transition
                            "
                            >



                <div className="flex items-start gap-3">

                  <div
                    className="
                      flex
                      items-center
                      justify-center
                      w-10
                      h-10
                      rounded-lg
                      bg-[#8B5CF6]/10
                      shrink-0
                    "
                  >
                    <FileText className="w-5 h-5 text-[#8B5CF6]" />
                  </div>


                  <div className="min-w-0 flex-1">

                    <h3 className="text-sm font-medium truncate">
                      {file.name}
                    </h3>

                    <p className="text-xs text-[#94A3B8] mt-1">
                      {file.fileType || "FILE"}
                    </p>

                  </div>

                </div>

              </div>

            ))}
          </div>

        )}

      </main>

    </div>
  );
}