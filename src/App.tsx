// src/App.tsx
import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

// Assets
import MyLogo from "./assets/images/myLogo.svg";

// Pages & Components
import Dashboard from "./features/dashboard/Dashboard";
import Login from "./features/auth/login";
import Sidebar from "./components/layout/Sidebar";

// Page Components
import PaymentLink from "./components/pages/paymentLink";

import DonationService from "./components/pages/donation";
import MerchantService from "./components/pages/merchantService";
import PayoutService from "./components/pages/payoutService";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(true);
  const [currentPage, setCurrentPage] = useState<string>("dashboard");

  // Check authentication on mount
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setIsLoggedIn(true);
    }
  }, []);

  // Show Login Screen if not authenticated
  if (!isLoggedIn) {
    return <Login setIsLoggedIn={setIsLoggedIn} />;
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Desktop Sidebar */}
      <div className="hidden md:block">
        <Sidebar
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
        />
      </div>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-black bg-opacity-60 transition-opacity"
            onClick={() => setSidebarOpen(false)}
          />
          <div className="absolute left-0 top-0 h-full w-64 bg-white shadow-2xl overflow-y-auto">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <img src={MyLogo} alt="Logo" className="h-10" />
              <button
                onClick={() => setSidebarOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <Sidebar
              currentPage={currentPage}
              setCurrentPage={setCurrentPage}
              sidebarOpen={sidebarOpen}
              setSidebarOpen={setSidebarOpen}
            />
          </div>
        </div>
      )}

      {/* Main Layout */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile Header */}
        <header className="md:hidden bg-white shadow-sm border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 hover:bg-gray-100 rounded-lg transition"
          >
            <Menu className="w-6 h-6" />
          </button>
          <img src={MyLogo} alt="Logo" className="h-8" />
          <div className="w-10" /> {/* Spacer */}
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto bg-gray-50">
          <div className="max-w-7xl mx-auto w-full p-4 md:p-6 lg:p-8">
            {currentPage === "dashboard" && <Dashboard />}
            {currentPage === "paymentLink" && <PaymentLink />}
            {currentPage === "donation" && <DonationService />}
            {currentPage === "merchantService" && <MerchantService />}
            {currentPage === "payoutService" && <PayoutService />}
          </div>
        </main>
      </div>
    </div>
  );
}