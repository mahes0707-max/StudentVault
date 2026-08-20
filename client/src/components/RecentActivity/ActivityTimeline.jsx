import React, { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import ActivityItem from "./ActivityItem";

const ALL_FILTER = "All Activity";

export default function ActivityTimeline({ activities, onRemove }) {
  const [filterOpen, setFilterOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const [filterType, setFilterType] = useState(ALL_FILTER);
  const [sortOrder, setSortOrder] = useState("newest");

  const filterRef = useRef(null);
  const sortRef = useRef(null);

  const activityTypes = useMemo(
    () => [ALL_FILTER, ...Array.from(new Set(activities.map((a) => a.type)))],
    [activities]
  );

  const visibleActivities = useMemo(() => {
    let list = activities;
    if (filterType !== ALL_FILTER) {
      list = list.filter((a) => a.type === filterType);
    }
    // Sample data is stored newest-first; "Oldest" simply reverses it.
    return sortOrder === "newest" ? list : [...list].reverse();
  }, [activities, filterType, sortOrder]);


  useEffect(() => {
  const handleOutsideClick = (event) => {
    if (
      filterRef.current &&
      !filterRef.current.contains(event.target)
    ) {
      setFilterOpen(false);
    }

    if (
      sortRef.current &&
      !sortRef.current.contains(event.target)
    ) {
      setSortOpen(false);
    }
  };

  document.addEventListener("mousedown", handleOutsideClick);

  return () => {
    document.removeEventListener("mousedown", handleOutsideClick);
  };
}, []);

  return (
    <div className="w-full min-w-0 overflow-visible bg-[#1E1B4B]/60 border border-white/10 rounded-[20px] p-4 sm:p-6">
      {/* Controls */}
      <div className="flex flex-col gap-3 mb-6">
        <h2 className="text-base font-semibold text-white">Activity History</h2>

       <div className="flex items-center justify-end gap-2 min-w-0 max-w-full w-full">
          {/* Filter */}
          <div ref={filterRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setFilterOpen((prev) => !prev);
                setSortOpen(false);
              }}
              className="inline-flex items-center gap-2 max-w-full bg-white/5 hover:bg-white/10 border border-white/10 text-sm text-white px-3.5 py-2 rounded-xl transition-colors whitespace-nowrap"
            >
              <span className="font-medium">{filterType}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-[#94A3B8] transition-transform ${
                  filterOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {filterOpen && (
            <div className="absolute right-0 top-11 w-48 bg-[#1E1B4B] border border-white/10 rounded-xl shadow-2xl py-1.5 z-[100] max-h-64 overflow-y-auto custom-scrollbar">
                {activityTypes.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => {
                      setFilterType(type);
                      setFilterOpen(false);
                    }}
                    className={`flex items-center justify-between w-full px-3.5 py-2.5 text-sm rounded-lg ${
                      filterType === type
                        ? "bg-[#8B5CF6]/15 text-[#c7b3f9]"
                        : "text-white hover:bg-white/5"
                    }`}
                  >
                    <span className="truncate">{type}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Sort */}
          <div ref={sortRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setSortOpen((prev) => !prev);
                setFilterOpen(false);
              }}
              className="inline-flex items-center gap-2 max-w-full bg-white/5 hover:bg-white/10 border border-white/10 text-sm text-white px-3.5 py-2 rounded-xl transition-colors whitespace-nowrap"
            >
              <span className="font-medium">{sortOrder === "newest" ? "Newest" : "Oldest"}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-[#94A3B8] transition-transform ${
                  sortOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {sortOpen && (
              <div className="absolute right-0 top-11 w-36 bg-[#1E1B4B] border border-white/10 rounded-xl shadow-2xl py-1.5 z-[100]">
                <button
                  type="button"
                  onClick={() => {
                    setSortOrder("newest");
                    setSortOpen(false);
                  }}
                  className={`flex items-center w-full px-3.5 py-2.5 text-sm rounded-lg ${
                    sortOrder === "newest"
                      ? "bg-[#8B5CF6]/15 text-[#c7b3f9]"
                      : "text-white hover:bg-white/5"
                  }`}
                >
                  Newest
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSortOrder("oldest");
                    setSortOpen(false);
                  }}
                  className={`flex items-center w-full px-3.5 py-2.5 text-sm rounded-lg ${
                    sortOrder === "oldest"
                      ? "bg-[#8B5CF6]/15 text-[#c7b3f9]"
                      : "text-white hover:bg-white/5"
                  }`}
                >
                  Oldest
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Timeline */}
      {visibleActivities.length === 0 ? (
        <p className="text-sm text-[#94A3B8] py-6 text-center">No activity to show.</p>
      ) : (
        <div className="min-w-0">
  {visibleActivities.map((activity, idx) => (
            <div
  key={activity.id}
  className="relative min-w-0 pb-6 last:pb-0"
>
              {idx !== visibleActivities.length - 1 && (
                <span className="absolute left-5 top-10 bottom-0 w-px bg-white/10" />
              )}
              <ActivityItem activity={activity} onRemove={onRemove} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
