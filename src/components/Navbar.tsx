"use client";
import Filters from "./Filters";
import ModeToggle from "./ModeToggle";

export default function Navbar() {
  return (
    <nav className="w-full flex justify-between items-center p-4 shadow-md shadow-amber-700  rounded-2xl  mb-4">
      <h1 className="text-lg font-bold">PulseBoard Dashboard</h1>
      <div className="flex items-center space-x-4">
        <Filters />
        <ModeToggle />
      </div>
    </nav>
  );
}
