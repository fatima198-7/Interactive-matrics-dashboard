"use client";

import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setFilter, FilterKey } from "@/redux/slices/uiSlice";

export default function Filters() {
  const dispatch = useAppDispatch();
  const filters = useAppSelector((state) => state.ui.filters);

  const handleChange = (key: FilterKey, value: string) => {
    dispatch(setFilter({ key, value }));
  };

  return (
    <div className="flex flex-wrap gap-2">
      {/* Time Range */}
      <select
        value={filters.timeRange}
        onChange={(e) => handleChange("timeRange", e.target.value)}
        className="shadow shadow-amber-600 rounded-md px-2 py-1"
      >
        <option>Today</option>
        <option>7 Days</option>
        <option>30 Days</option>
      </select>

      {/* Category */}
      <select
        value={filters.category}
        onChange={(e) => handleChange("category", e.target.value)}
        className="shadow shadow-amber-600 rounded-md px-2 py-1"
      >
        <option>All</option>
        <option>Electronics</option>
        <option>Clothing</option>
        <option>Others</option>
      </select>

      {/* Region */}
      <select
        value={filters.region}
        onChange={(e) => handleChange("region", e.target.value)}
        className="shadow shadow-amber-600 rounded-md px-2 py-1"
      >
        <option>Global</option>
        <option>US</option>
        <option>EU</option>
        <option>Asia</option>
      </select>
    </div>
  );
}
