// src/features/dashboard/Dashboard.tsx   ← Keep this file here

import React from "react";
import { StatsCard } from "./StatsCard";
import { PortfolioCard } from "./PortfolioCard";

const Dashboard: React.FC = () => {
  return (
    <div className="p-8">
      {/* Welcome */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Welcome Back, deepakshi</h1>
        <p className="text-gray-500 mt-1">Your dashboard</p>
      </div>

      {/* Revenue Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatsCard title="Today revenue" value="$0" />
        <StatsCard title="This week revenue" value="$0" />
        <StatsCard title="This month revenue" value="$0" />
        <StatsCard title="All time revenue" value="$0" />
      </div>

      {/* Main Content: Wallet + Chart + Assets */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Revenue Chart + Stats */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="text-lg font-semibold">Statistics</h3>
                <p className="text-xs text-gray-500">Last 14 days Revenue Statistics</p>
              </div>
              <button className="flex items-center gap-2 px-4 py-2 border rounded-lg text-sm">
                Filter
              </button>
            </div>
            {/* Your Chart Component Here Later */}
            <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400">
              Chart Coming Soon
            </div>
          </div>
        </div>

        {/* Right: Wallet Card */}
        <div className="lg:col-span-4">
          <PortfolioCard />
        </div>
      </div>

      {/* Assets Table */}
      <div className="mt-8 bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b">
          <h3 className="text-lg font-semibold">Assets Balance</h3>
        </div>
        <div className="p-6">
          <p className="text-gray-500">Bitcoin • Ethereum • USDT • etc. (Coming soon)</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;