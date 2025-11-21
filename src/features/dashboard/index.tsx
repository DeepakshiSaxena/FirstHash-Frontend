// src/pages/dashboard/index.tsx

import React from "react";
import Sidebar from "../../components/layout/Sidebar";
import Dashboard from "../../features/dashboard/Dashboard";  // ← Your main dashboard content

// This layout wraps ALL dashboard pages (Sidebar appears only once)
const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 overflow-y-auto">
        <div className="p-8">
          {children}
        </div>
      </div>
    </div>
  );
};

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <Dashboard />
    </DashboardLayout>
  );
}