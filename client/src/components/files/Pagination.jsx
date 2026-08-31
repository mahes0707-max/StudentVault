import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination({
  currentPage = 1,
  totalPages = 26,
  pageSize = 5,
  totalItems = 128,
}) {
  const start = (currentPage - 1) * pageSize + 1;
  const end = Math.min(currentPage * pageSize, totalItems);

  const pages =
  totalPages <= 4
    ? Array.from({ length: totalPages }, (_, i) => i + 1)
    : [1, 2, 3, "...", totalPages];

  return (
    <div
  className="relative flex flex-col sm:flex-row items-center justify-between gap-4 px-1 group"
  title="Pagination — Coming Soon"
>
      <p className="text-sm text-[#94A3B8]">
        Showing {start} to {end} of {totalItems} files
      </p>

      <nav
  className="flex items-center gap-1.5 opacity-60"
  aria-label="Pagination coming soon"
>
        <button
          disabled={currentPage === 1}
          aria-label="Previous page"
          className="flex items-center justify-center w-9 h-9 rounded-lg text-[#94A3B8] hover:bg-white/10 hover:text-white disabled:opacity-40 disabled:hover:bg-transparent transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {pages.map((page, index) =>
          page === "..." ? (
            <span
              key={`ellipsis-${index}`}
              className="w-9 h-9 flex items-center justify-center text-sm text-[#94A3B8]"
            >
              …
            </span>
          ) : (
            <button
              key={page}
              aria-current={page === currentPage ? "page" : undefined}
              className={`w-9 h-9 rounded-lg text-sm font-medium transition-colors ${
                page === currentPage
                  ? "bg-[#8B5CF6] text-white shadow-lg shadow-[#8B5CF6]/25"
                  : "text-[#94A3B8] hover:bg-white/10 hover:text-white"
              }`}
            >
              {page}
            </button>
          )
        )}

        <button
          disabled={currentPage === totalPages}
          aria-label="Next page"
          className="flex items-center justify-center w-9 h-9 rounded-lg text-[#94A3B8] hover:bg-white/10 hover:text-white disabled:opacity-40 disabled:hover:bg-transparent transition-colors"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </nav>
    </div>
  );
}
