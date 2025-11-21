// src/components/layout/Sidebar.tsx
import React from "react";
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
  ChevronDown
} from "lucide-react";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard" },
  { icon: Link2, label: "Payment Link" },
  { icon: Gift, label: "Donation Service" },
  { icon: ShoppingBag, label: "Merchant Service" },
  { icon: ArrowDownToLine, label: "Payout Service" },
  { icon: ArrowLeftRight, label: "Swap", badge: "New" },
  { icon: Users, label: "Referrals" },
  { icon: Settings, label: "Account Settings" },
  { icon: Shield, label: "Profile & Security" },
];

const Sidebar: React.FC = () => {
  return (
    <div className="w-64 h-screen bg-white border-r border-gray-200 flex flex-col">
      {/* Logo */}
      <div className="px-6 py-8 border-b border-gray-100">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xl"></span>
          </div>
          <span className="text-2xl font-bold text-gray-900">Navigation Menu</span>
        </div>
      </div>

      {/* Menu */}
      <nav className="flex-1 px-4 py-4">
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          const isActive = item.label === "Payment Link"; // Change later with router

          return (
            <a
              key={index}
              href="#"
              className={`flex items-center px-4 py-3 mb-1 rounded-lg transition-all group relative
                ${isActive 
                  ? "bg-blue-50 text-blue-600 font-medium" 
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? "text-blue-600" : "text-gray-500 group-hover:text-gray-700"}`} />
              <span className="ml-3 flex-1">{item.label}</span>
              {item.badge && (
                <span className="bg-red-500 text-white text-xs font-semibold px-2 py-0.5 rounded-full">
                  {item.badge}
                </span>
              )}
            </a>
          );
        })}
      </nav>

      {/* User Profile */}
      <div className="border-t border-gray-200 px-4 py-4">
        <button className="w-full flex items-center justify-between px-4 py-3 rounded-lg hover:bg-gray-50 transition-all">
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
  );
};

export default Sidebar;