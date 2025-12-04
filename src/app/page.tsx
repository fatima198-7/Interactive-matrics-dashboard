"use client";

import KPICard from "@/components/KPICard";
import ChartPanel from "@/components/ChartPanel";
import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import { useAppSelector } from "@/redux/hooks";

// Define the expected KPI structure (optional but recommended)
interface KPIState {
  revenue: number;
  users: number;
  bounce: number;
  conversion: number;
}

export default function DashboardPage() {
  // Explicitly tell TypeScript what "state.metrics.kpi" looks like
  const { kpi } = useAppSelector(
    (state: { metrics: { kpi: KPIState } }) => state.metrics
  );

  return (
    <div className="flex flex-col sm:flex-row gap-4 p-4">
      <Sidebar />

      <div className="flex-1">
        <Navbar />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <KPICard title="Total Revenue" value={kpi.revenue} />
          <KPICard title="Active Users" value={kpi.users} />
          <KPICard title="Bounce Rate" value={kpi.bounce} />
          <KPICard title="Conversion Rate" value={kpi.conversion} />
        </div>

        <ChartPanel />
      </div>
    </div>
  );
}
