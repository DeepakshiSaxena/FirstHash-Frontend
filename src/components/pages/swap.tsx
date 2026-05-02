'use client';

import React, { useState } from 'react';
import {
  ArrowDown,
  Bell,
  Search,
  Sun,
  Moon,
  ChevronDown,
  ArrowUpDown,
} from 'lucide-react';

export default function SwapPage() {
  const [darkMode, setDarkMode] = useState(false);
  const [fromAmount, setFromAmount] = useState('');
  const [toAmount, setToAmount] = useState('');

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      {/* Header */}
      <div className="flex justify-between items-center p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="text-2xl font-bold">Swap</div>
        <div className="flex items-center space-x-4">
          <span className="text-sm">En</span>
          <Bell className="h-6 w-6 cursor-pointer" />
          {darkMode ? (
            <Moon className="h-6 w-6 cursor-pointer" onClick={() => setDarkMode(false)} />
          ) : (
            <Sun className="h-6 w-6 cursor-pointer" onClick={() => setDarkMode(true)} />
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto p-6">
        {/* Left Side - Info Section */}
        <div className="space-y-8">
          {/* Big Arrow Logo */}
          <div className="flex justify-center">
            <svg width="200" height="200" viewBox="0 0 100 100" className="text-blue-600">
              <path d="M 10 50 L 90 10 L 70 50 L 90 90 L 10 50" fill="currentColor" />
            </svg>
          </div>

          {/* API Info Card */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8">
            <h2 className="text-xl font-semibold mb-4">Can I Swap Using API?</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              Sure! You can definitely use our API to swap assets. We have different tools, like endpoints, that you find swap pairs, swap rates, and calculate swap amounts. To start, you'll need a General API Key (You can generate it in Account Settings Page). Once you have that, you can use the swap request endpoint to actually make the swap.
            </p>
            <button className="mt-6 text-blue-600 dark:text-blue-400 font-medium hover:underline">
              Read More
            </button>
          </div>

          {/* Swap List Table */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold">Swap List</h3>
              <span className="text-sm text-gray-500">Swaps List With Detail</span>
              <button className="bg-gray-100 dark:bg-gray-700 px-4 py-2 rounded-lg text-sm">
                Filter
              </button>
            </div>
            <table className="w-full">
              <thead>
                <tr className="text-left text-gray-500 border-b dark:border-gray-700">
                  <th className="pb-4">FROM</th>
                  <th className="pb-4">TO</th>
                  <th className="pb-4">SWAP TYPE</th>
                  <th className="pb-4">RATE</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b dark:border-gray-700">
                  <td className="py-4">ETH</td>
                  <td className="py-4">USDT</td>
                  <td className="py-4">Market</td>
                  <td className="py-4">1 ETH = 2500 USDT</td>
                </tr>
                {/* Add more rows as needed */}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Side - Swap Interface */}
        <div className="space-y-8">
          {/* Tabs */}
          <div className="flex justify-center space-x-4 bg-gray-100 dark:bg-gray-800 rounded-full p-1">
            <button className="px-8 py-3 rounded-full bg-white dark:bg-gray-700 shadow font-medium">
              Swap
            </button>
            <button className="px-8 py-3 rounded-full relative font-medium">
              Limit
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
                New
              </span>
            </button>
            <button className="px-8 py-3 rounded-full font-medium">Orders</button>
          </div>

          {/* Swap Card */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8">
            {/* From Section */}
            <div className="mb-6">
              <div className="flex justify-between text-sm text-gray-500 mb-2">
                <span>FROM</span>
                <span>Min . Max</span>
              </div>
              <div className="flex items-center justify-between bg-gray-100 dark:bg-gray-700 rounded-xl p-4">
                <input
                  type="text"
                  value={fromAmount}
                  onChange={(e) => setFromAmount(e.target.value)}
                  placeholder="Amount"
                  className="text-2xl bg-transparent outline-none w-full"
                />
                <button className="bg-gray-200 dark:bg-gray-600 px-4 py-2 rounded-lg flex items-center space-x-2">
                  <ArrowUpDown className="h-5 w-5" />
                  <span>Choose</span>
                  <ChevronDown className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Swap Arrow */}
            <div className="flex justify-center my-4">
              <ArrowDown className="h-10 w-10 text-gray-400" />
            </div>

            {/* To Section */}
            <div className="mb-6">
              <div className="flex justify-between text-sm text-gray-500 mb-2">
                <span>TO</span>
              </div>
              <div className="flex items-center justify-between bg-gray-100 dark:bg-gray-700 rounded-xl p-4">
                <input
                  type="text"
                  value={toAmount}
                  onChange={(e) => setToAmount(e.target.value)}
                  placeholder="To amount"
                  className="text-2xl bg-transparent outline-none w-full"
                />
                <button className="bg-gray-200 dark:bg-gray-600 px-4 py-2 rounded-lg flex items-center space-x-2">
                  <span>Choose</span>
                  <ChevronDown className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-4 top-4 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search"
                className="w-full pl-12 pr-4 py-4 bg-gray-100 dark:bg-gray-700 rounded-xl outline-none"
              />
            </div>

            {/* Popular Tokens */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              {[
                { name: 'Tether', symbol: 'USDT', color: 'bg-green-500' },
                { name: 'Bitcoin', symbol: 'BTC', color: 'bg-orange-500' },
                { name: 'Ethereum', symbol: 'ETH', color: 'bg-blue-500' },
                { name: 'BNB', symbol: 'BNB', color: 'bg-yellow-500' },
              ].map((token) => (
                <div
                  key={token.symbol}
                  className="flex items-center space-x-3 bg-gray-100 dark:bg-gray-700 rounded-xl p-4 cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600 transition"
                >
                  <div className={`w-10 h-10 ${token.color} rounded-full`} />
                  <div>
                    <div className="font-medium">{token.name}</div>
                    <div className="text-sm text-gray-500">{token.symbol}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Swap Button */}
            <button className="w-full mt-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white text-xl font-bold rounded-b-3xl">
              Swap
            </button>
            <div className="text-center text-sm text-gray-500 -mt-4 pb-4">0xA LIGHT</div>
          </div>
        </div>
      </div>
    </div>
  );
}