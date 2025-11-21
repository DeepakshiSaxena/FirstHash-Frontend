import React, { useState } from "react";
import {
  LayoutDashboard,
  Link2,
  Gift,
  ShoppingBag,
  ArrowDownToLine,
  ArrowLeftRight,
  Users,
  Settings,
  Shield,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";
import notificationIcon from "./assets/images/4226663.png";
import MyLogo from './assets/images/myLogo.svg';

// Import your actual Dashboard component
import Dashboard from "./features/dashboard/Dashboard";

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [currentPage, setCurrentPage] = useState("dashboard"); // Tracks active page

  const menuItems = [
    { icon: LayoutDashboard, label: "Dashboard", page: "dashboard" },
    { icon: Link2, label: "Payment Link", page: "payment-link" },
    { icon: Gift, label: "Donation Service", page: "donation" },
    { icon: ShoppingBag, label: "Merchant Service", page: "merchant" },
    { icon: ArrowDownToLine, label: "Payout Service", page: "payout" },
    { icon: ArrowLeftRight, label: "Swap", page: "swap", badge: "New" },
    { icon: Users, label: "Referrals", page: "referrals" },
    { icon: Settings, label: "Account Settings", page: "settings" },
    { icon: Shield, label: "Profile & Security", page: "security" },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Desktop Sidebar */}
      <div
        className={`${sidebarOpen ? "w-64" : "w-0"} transition-all duration-300 overflow-hidden bg-white border-r border-gray-200 flex flex-col h-full hidden md:flex`}
      >
        {/* Logo */}
        <div className="px-6 py-8 border-b border-gray-100">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
            <span className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
  <img src={MyLogo} alt="My Logo" className="w-6 h-6" />
</span>

            </div>
            <span className="text-2xl font-bold text-gray-900">FirstHash</span>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 px-4 py-4">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.page;

            return (
              <button
                key={item.page}
                onClick={() => setCurrentPage(item.page)}
                className={`w-full flex items-center px-4 py-3 mb-1 rounded-lg transition-all group text-left
                  ${isActive
                    ? "bg-blue-50 text-blue-600 font-medium"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                  }`}
              >
                <Icon
                  className={`w-5 h-5 ${
                    isActive ? "text-blue-600" : "text-gray-500 group-hover:text-gray-700"
                  }`}
                />
                <span className="ml-3 flex-1">{item.label}</span>
                {item.badge && (
                  <span className="bg-red-500 text-white text-xs font-semibold px-2 py-0.5 rounded-full">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* User Profile */}
        <div className="border-t border-gray-200 px-4 py-4">
          <button className="w-full flex items-center justify-between px-4 py-3 rounded-lg hover:bg-gray-50">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                <span className="text-gray-700 font-semibold">D</span>
              </div>
              <div className="ml-3 text-left">
                <p className="text-sm font-medium text-gray-900 truncate w-32">
                  deepakshi201@g...
                </p>
                <p className="text-xs text-gray-500">View Profile</p>
              </div>
            </div>
            <ChevronDown className="w-4 h-4 text-gray-400" />
          </button>
        </div>
      </div>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-white z-50 transition-transform md:hidden ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Same menu as desktop — you can copy the nav here if needed */}
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="md:hidden"
            >
              {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            <h1 className="text-2xl font-bold text-gray-800">FirstHash Dashboard</h1>
          </div>
          <div className="flex items-center space-x-4">
            <button className="text-gray-600 hover:text-gray-900">Notifications</button>
            <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center overflow-hidden">
              <img src={notificationIcon} alt="Notifications" className="w-6 h-6 object-contain" />
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6">
          {currentPage === "dashboard" && <Dashboard />}
          {currentPage === "payment-link" && (
            <div className="text-center text-3xl text-gray-600">Payment Link Page</div>
          )}
          {currentPage === "swap" && (
            <div className="text-center text-3xl text-green-600 font-bold">Swap Feature Coming Soon!</div>
          )}
          {currentPage === "donation" && (
            <div className="text-center text-3xl text-gray-600">Donation Service</div>
          )}
          {/* Add more pages here as you create them */}
          {!["dashboard", "payment-link", "swap", "donation"].includes(currentPage) && (
            <div className="text-center text-3xl text-gray-500">Page Under Development</div>
          )}
        </main>
      </div>
    </div>
  );
}