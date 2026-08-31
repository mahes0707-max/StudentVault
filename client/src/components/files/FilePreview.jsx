import React, { useEffect, useState } from "react";
import { ArrowLeft, Download, FileText, Loader2 } from "lucide-react";
import axios from "axios";

const API_URL = "http://localhost:5000/api/files";

export default function FilePreview({ file, onClose }) {
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadFile = async () => {
      try {
        setLoading(true);

        const response = await axios.get(
          `${API_URL}/${file.id}/open`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            responseType: "blob",
          }
        );

        const text = await response.data.text();

        setContent(text);
      } catch (error) {
        console.error("Preview error:", error);
      } finally {
        setLoading(false);
      }
    };

    loadFile();
  }, [file]);

  return (
    <div className="fixed inset-0 z-[200] flex flex-col bg-[#0F172A]">

      {/* Header */}
      <div className="flex items-center justify-between bg-[#111827] border-b border-white/10 px-4 sm:px-6 py-3">

        <div className="flex items-center gap-3 min-w-0">

          <button
            type="button"
            onClick={onClose}
            className="
              flex
              items-center
              justify-center
              w-9
              h-9
              rounded-lg
              text-[#94A3B8]
              hover:bg-white/10
              hover:text-white
            "
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2 min-w-0">
            <FileText className="w-5 h-5 text-[#8B5CF6]" />

            <span className="text-sm font-medium text-white truncate">
              {file.name}
            </span>
          </div>

        </div>

        <button
          type="button"
          onClick={() => {
            const blob = new Blob(
              [content],
              { type: "text/plain" }
            );

            const url = window.URL.createObjectURL(blob);

            const link = document.createElement("a");

            link.href = url;
            link.download = file.name;

            document.body.appendChild(link);
            link.click();
            link.remove();

            window.URL.revokeObjectURL(url);
          }}
          className="
            flex
            items-center
            gap-2
            px-3
            py-2
            rounded-lg
            bg-[#8B5CF6]
            hover:bg-[#7C4FE0]
            text-white
            text-sm
            font-medium
          "
        >
          <Download className="w-4 h-4" />
          <span className="hidden sm:inline">
            Download
          </span>
        </button>

      </div>

      {/* Preview */}
      <div className="flex-1 overflow-auto bg-[#0B1120]">

        {loading ? (
          <div className="flex items-center justify-center h-full">

            <div className="flex items-center gap-2 text-[#94A3B8]">
              <Loader2 className="w-5 h-5 animate-spin text-[#8B5CF6]" />
              Loading preview...
            </div>

          </div>
        ) : (
          <pre
            className="
              min-h-full
              p-5
              sm:p-8
              text-sm
              leading-6
              text-[#E2E8F0]
              font-mono
              whitespace-pre-wrap
              break-words
            "
          >
            {content}
          </pre>
        )}

      </div>

    </div>
  );
}