// src/App.tsx
import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

// Assets
import MyLogo from "./assets/images/myLogo.svg";

// Pages & Components
import Dashboard from "./features/dashboard/Dashboard";
import Login from "./features/auth/login";
import Register from "./features/auth/register";
import Sidebar from "./components/layout/Sidebar";

// Page Components
import PaymentLink from "./components/pages/paymentLink";
import DonationService from "./components/pages/donation";
import MerchantService from "./components/pages/merchantService";
import PayoutService from "./components/pages/payoutService";
import SwapPage from "./components/pages/swap";
import ReferralsPage from "./components/pages/referrals";
import AccountSettingsPage from "./components/pages/accountSettings";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [showRegister, setShowRegister] = useState<boolean>(false);
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false); // Mobile: closed by default
  const [currentPage, setCurrentPage] = useState<string>("Dashboard");

  // Check for token on app load
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setIsLoggedIn(true);
    }
  }, []);

  // Auto-close mobile sidebar when page changes
  useEffect(() => {
    if (sidebarOpen) {
      setSidebarOpen(false);
    }
  }, [currentPage]);

  // If not logged in → Show Login or Register
  if (!isLoggedIn) {
    return showRegister ? (
      <Register
        setIsLoggedIn={setIsLoggedIn}
        onSwitchToLogin={() => setShowRegister(false)}
      />
    ) : (
      <Login
        setIsLoggedIn={setIsLoggedIn}
        onSwitchToRegister={() => setShowRegister(true)}
      />
    );
  }

  // Authenticated Layout
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Desktop Sidebar - Always visible */}
      <div className="hidden md:block">
        <Sidebar
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
      </div>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-black bg-opacity-60"
            onClick={() => setSidebarOpen(false)}
          />
          <div className="absolute left-0 top-0 h-full w-72 bg-[#F8F9FB] shadow-2xl overflow-y-auto">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <img src={MyLogo} alt="Logo" className="h-10" />
              <button
                onClick={() => setSidebarOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition"
              >
                <X className="w-6 h-6 text-gray-600" />
              </button>
            </div>

            <Sidebar
              currentPage={currentPage}
              setCurrentPage={setCurrentPage}
            />
          </div>
        </div>
      )}

      {/* Main Content Layout */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile Header */}
        <header className="md:hidden bg-white shadow-sm border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 hover:bg-gray-100 rounded-lg transition"
          >
            <Menu className="w-6 h-6 text-gray-700" />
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
            {currentPage === "swap" && <SwapPage />}
            {currentPage === "referrals" && <ReferralsPage />}
            {currentPage === "accountSettings" && <AccountSettingsPage />}
          </div>
        </main>
      </div>
    </div>
  );
}