"use client";

import React, { ChangeEvent } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setFilter } from "@/redux/slices/uiSlice";
import type { FiltersState } from "@/redux/slices/uiSlice";

export default function Filters(): React.ReactNode {
  const dispatch = useAppDispatch();
  const filters = useAppSelector((state) => state.ui.filters) as FiltersState;

  const handleChange = <K extends keyof FiltersState>(
    key: K,
    value: FiltersState[K]
  ) => {
    dispatch(setFilter({ key, value }));
  };

  const handleSelectChange =
    (key: keyof FiltersState) => (e: ChangeEvent<HTMLSelectElement>) => {
      handleChange(key, e.target.value as FiltersState[typeof key]);
    };

  return (
    <div className="flex flex-wrap gap-2">
      {/* Time Range */}
      <select
        value={filters.timeRange}
        onChange={handleSelectChange("timeRange")}
        className="shadow shadow-amber-600 rounded-md px-2 py-1"
      >
        <option value="Today">Today</option>
        <option value="7 Days">7 Days</option>
        <option value="30 Days">30 Days</option>
      </select>

      {/* Category */}
      <select
        value={filters.category}
        onChange={handleSelectChange("category")}
        className="shadow shadow-amber-600 rounded-md px-2 py-1"
      >
        <option value="All">All</option>
        <option value="Electronics">Electronics</option>
        <option value="Clothing">Clothing</option>
        <option value="Others">Others</option>
      </select>

      {/* Region */}
      <select
        value={filters.region}
        onChange={handleSelectChange("region")}
        className="shadow shadow-amber-600 rounded-md px-2 py-1"
      >
        <option value="Global">Global</option>
        <option value="US">US</option>
        <option value="EU">EU</option>
        <option value="Asia">Asia</option>
      </select>
    </div>
  );
}
