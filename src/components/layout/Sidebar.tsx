// src/components/layout/Sidebar.tsx

import React, { useState } from "react";
import {
  Grid,
  CreditCard,
  Gift,
  Store,
  Wallet,
  Repeat,
  Users,
  Settings,
  Shield,
  LogOut,
} from "lucide-react";

import MyLogo from "../../assets/images/logoWithName.svg";

interface Props {
  currentPage: string;
  setCurrentPage: (page: string) => void;

  // ⭐ FIXED — Added missing props below
  sidebarOpen?: boolean;
  setSidebarOpen?: React.Dispatch<React.SetStateAction<boolean>>;
  onClose?: () => void;
}

export default function Sidebar({
  currentPage,
  setCurrentPage,
  sidebarOpen,
  setSidebarOpen,
  onClose,
}: Props) {
  const [openSettings, setOpenSettings] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.reload();
  };

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: <Grid className="w-5 h-5" /> },
    { id: "paymentLink", label: "Payment Link", icon: <CreditCard className="w-5 h-5" /> },
    { id: "donation", label: "Donation Service", icon: <Gift className="w-5 h-5" /> },
    { id: "merchantService", label: "Merchant Service", icon: <Store className="w-5 h-5" /> },
    { id: "payoutService", label: "Payout Service", icon: <Wallet className="w-5 h-5" /> },
    { id: "swap", label: "Swap", icon: <Repeat className="w-5 h-5" />, badge: "New" },
    { id: "referrals", label: "Referrals", icon: <Users className="w-5 h-5" /> },
    { id: "accountSettings", label: "Account Settings", icon: <Settings className="w-5 h-5" /> },
    { id: "security", label: "Profile & Security", icon: <Shield className="w-5 h-5" /> },
  ];

  return (
    <div className="h-full w-72 bg-[#F8F9FB] rounded-r-3xl shadow-sm flex flex-col overflow-hidden border-r border-gray-200">
      {/* Top Logo */}
      <div className="p-6 flex items-center gap-3 border-b">
        <img src={MyLogo} className="h-10" alt="Logo" />
      </div>

      {/* Scrollable Menu */}
      <div className="flex-1 overflow-y-auto px-4 py-4 custom-scrollbar">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setCurrentPage(item.id)}
            className={`w-full flex items-center justify-between px-3 py-3 rounded-xl mb-1 transition ${
              currentPage === item.id
                ? "bg-white text-blue-600 font-semibold shadow-sm"
                : "text-gray-700 hover:bg-white"
            }`}
          >
            <div className="flex items-center gap-3">
              <span className={`${currentPage === item.id ? "text-blue-600" : "text-gray-600"}`}>
                {item.icon}
              </span>
              <span>{item.label}</span>
            </div>
            {item.badge && (
              <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-md">
                {item.badge}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Bottom Profile */}
      <div className="p-4 border-t relative">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center">
              <span className="text-gray-700 font-bold text-sm">👤</span>
            </div>
            <div className="text-sm font-medium text-gray-800">deepakshi0201@gmail.com</div>
          </div>

          <button onClick={() => setOpenSettings(!openSettings)}>
            <Settings className="w-5 h-5 text-gray-600 hover:text-gray-900" />
          </button>
        </div>

        {openSettings && (
          <div className="absolute right-4 bottom-16 bg-white border shadow-xl rounded-lg w-40 p-2 z-50">
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-3 py-2 w-full text-left text-red-600 hover:bg-gray-100 rounded-lg"
            >
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
