"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import ModeToggle from "./ModeToggle";

export default function Sidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Top bar for mobile */}
      <div className="sm:hidden flex justify-between items-center mb-4">
        <button
          onClick={() => setOpen(!open)}
          className="p-2 rounded-md cursor-pointer bg-gray-200 dark:bg-blue-700"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
        {/* <ModeToggle /> */}
      </div>

      {/* Sidebar */}
      <aside
        className={`
          sm:w-60 w-52 bg-white dark:bg-[#fff0] p-4 rounded-2xl shadow-md shadow-amber-700
          fixed sm:static left-0 top-0 sm:h-auto h-full z-20
          transform transition-transform duration-300
          sm:translate-x-0 ${open ? "translate-x-0" : "-translate-x-64"}
        `}
      >
        {/* Header with cross (only for mobile) */}
        <div className="flex justify-between items-center mb-4 sm:mb-6">
          <h2 className="text-lg font-bold">PulseBoard</h2>
          <button
            onClick={() => setOpen(false)}
            className="p-2 rounded-md bg-gray-200 dark:bg-gray-700 sm:hidden"
          >
            <X size={20} />
          </button>
        </div>

        {/* Sidebar Menu */}
        <ul className="space-y-3">
          <li className="hover:text-blue-500 cursor-pointer">Dashboard</li>
          <li className="hover:text-blue-500 cursor-pointer">Reports</li>
          <li className="hover:text-blue-500 cursor-pointer">Settings</li>
        </ul>

        {/* Theme Toggle (Desktop only) */}
        <div className="mt-6 hidden sm:block">
          <ModeToggle />
        </div>
      </aside>
    </>
  );
}
