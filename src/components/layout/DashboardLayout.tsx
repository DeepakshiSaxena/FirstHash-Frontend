import React, { useState } from "react";
import Sidebar from "../../components/layout/Sidebar";
import Dashboard from "../../features/dashboard/Dashboard";

const DashboardLayout = () => {
  // ✅ Default page should match sidebar item id
  const [currentPage, setCurrentPage] = useState("dashboard");

  const [sidebarOpen, setSidebarOpen] = useState(true);

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return <Dashboard />;

      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        sidebarOpen={sidebarOpen}
      />

      <div className="flex-1 overflow-y-auto">
        <div className="p-8">{renderPage()}</div>
      </div>
    </div>
  );
};

export default DashboardLayout;