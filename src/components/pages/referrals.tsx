'use client';

import React, { useState } from 'react';
import { Copy, Plus, Filter } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function ReferralsPage() {
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const referralCode = '65189291';
  const referralLink = `https://firsthash.in/?ref=${referralCode}`;

  const handleCopy = (text: string, type: 'code' | 'link') => {
    navigator.clipboard.writeText(text);
    if (type === 'code') setCopiedCode(true);
    if (type === 'link') setCopiedLink(true);
    setTimeout(() => {
      if (type === 'code') setCopiedCode(false);
      if (type === 'link') setCopiedLink(false);
    }, 2000);
  };

  // Sample data for charts (last 14 days referrals)
  const referralsData = [
    { date: '09 Dec', referrals: 0 },
    { date: '10 Dec', referrals: 0 },
    { date: '11 Dec', referrals: 0 },
    { date: '12 Dec', referrals: 0 },
    { date: '13 Dec', referrals: 0 },
    { date: '14 Dec', referrals: 0 },
    { date: '15 Dec', referrals: 0 },
    { date: '16 Dec', referrals: 0 },
    { date: '17 Dec', referrals: 0 },
    { date: '18 Dec', referrals: 0 },
    { date: '19 Dec', referrals: 0 },
    { date: '20 Dec', referrals: 0 },
    { date: '21 Dec', referrals: 0 },
    { date: '22 Dec', referrals: 3 },
    { date: '23 Dec', referrals: 0 },
  ];

  // Sample commission data
  const commissionData = [
    { date: '09 Dec', amount: 0 },
    { date: '10 Dec', amount: 0 },
    { date: '11 Dec', amount: 0 },
    { date: '12 Dec', amount: 1.2 },
    { date: '13 Dec', amount: 0 },
    { date: '14 Dec', amount: 0 },
    { date: '15 Dec', amount: 0 },
    { date: '16 Dec', amount: 1.6 },
    { date: '17 Dec', amount: 0 },
    { date: '18 Dec', amount: 0 },
    { date: '19 Dec', amount: 0 },
    { date: '20 Dec', amount: 1.8 },
    { date: '21 Dec', amount: 0 },
    { date: '22 Dec', amount: 2.0 },
    { date: '23 Dec', amount: 0 },
  ];

  const earnedCrypto = [
    { name: 'Bitcoin', symbol: 'BTC', amount: 0 },
    { name: 'Ethereum', symbol: 'ETH', amount: 0 },
    { name: 'Tether', symbol: 'USDT', amount: 0 },
    { name: 'USD Coin', symbol: 'USDC', amount: 0 },
    { name: 'BNB', symbol: 'BNB', amount: 0 },
    { name: 'Binance USD', symbol: 'BUSD', amount: 0 },
    { name: 'Dogecoin', symbol: 'DOGE', amount: 0 },
  ];

  return (
    <>
      <div className="min-h-screen bg-slate-50">
        <div className="max-w-7xl mx-auto p-6">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Referrals</h1>
              <p className="text-slate-600">Invite friends and earn</p>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium">En</span>
              <button className="p-2 rounded-lg hover:bg-slate-200">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </button>
              <button className="p-2 rounded-lg hover:bg-slate-200">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </button>
            </div>
          </div>

          {/* Main Referral Section */}
          <div className="bg-white rounded-2xl shadow-sm p-8 mb-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 flex items-center gap-8">
                <div className="relative">
                  <div className="w-20 h-20 bg-indigo-600 rounded-full"></div>
                  <div className="absolute top-3 left-4 w-12 h-12 bg-indigo-300 rounded-full"></div>
                </div>
                <div>
                  <h2 className="text-3xl font-bold mb-2">Refer Friends, Earn Crypto Together</h2>
                  <p className="text-slate-600 mb-6">Share up to 30% of referrals transactions fee</p>
                  <div className="flex gap-6">
                    <div className="bg-slate-50 rounded-xl px-8 py-4 text-center">
                      <div className="text-4xl font-bold">0</div>
                      <p className="text-sm text-slate-600">All Referrals</p>
                    </div>
                    <div className="bg-slate-50 rounded-xl px-8 py-4 text-center">
                      <div className="text-4xl font-bold">0</div>
                      <p className="text-sm text-slate-600">Today New Referrals</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Default Referral Box */}
              <div className="bg-slate-50 rounded-2xl p-6">
                <h3 className="text-center font-semibold mb-6">Default Referral</h3>
                <div className="flex justify-center gap-12 mb-8">
                  <div className="text-center">
                    <div className="text-5xl font-bold text-indigo-600">30%</div>
                    <p className="text-sm text-slate-600">You receive</p>
                  </div>
                  <div className="text-center">
                    <div className="text-5xl font-bold">0%</div>
                    <p className="text-sm text-slate-600">Friend receive</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <p className="font-medium mb-2">INVITE CODE</p>
                    <div className="bg-slate-100 rounded-lg px-4 py-3 flex justify-between items-center">
                      <code className="font-mono">{referralCode}</code>
                      <button
                        onClick={() => handleCopy(referralCode, 'code')}
                        className="text-slate-500 hover:text-slate-700"
                      >
                        <Copy size={20} />
                        {copiedCode && <span className="text-xs text-green-600 ml-1">Copied!</span>}
                      </button>
                    </div>
                  </div>

                  <div>
                    <p className="font-medium mb-2">INVITE LINK</p>
                    <div className="bg-slate-100 rounded-lg px-4 py-3 flex justify-between items-center">
                      <span className="text-sm truncate">{referralLink}</span>
                      <button
                        onClick={() => handleCopy(referralLink, 'link')}
                        className="text-slate-500 hover:text-slate-700"
                      >
                        <Copy size={20} />
                        {copiedLink && <span className="text-xs text-green-600 ml-1">Copied!</span>}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tables Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="font-semibold mb-1">Referrals List</h3>
              <p className="text-sm text-slate-600 mb-6">Referrals List with Details</p>
              <div className="flex flex-col items-center justify-center py-20 text-slate-400">
                <div className="bg-slate-200 border-2 border-dashed rounded-xl w-16 h-16 mb-4" />
                <p className="text-lg">No Data</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="font-semibold mb-1">Commissions List</h3>
              <p className="text-sm text-slate-600 mb-6">Commissions List with Details</p>
              <div className="flex flex-col items-center justify-center py-20 text-slate-400">
                <div className="bg-slate-200 border-2 border-dashed rounded-xl w-16 h-16 mb-4" />
                <p className="text-lg">No Data</p>
              </div>
            </div>
          </div>

          {/* Statistics & Earned Commissions */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Earned Referral Commission */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="font-semibold">Earned Referral Commission</h3>
                  <p className="text-sm text-slate-600">Your Lifetime Earned Referral Commission</p>
                </div>
                <button className="p-2 hover:bg-slate-100 rounded-lg">
                  <Filter size={20} />
                </button>
              </div>

              <div className="space-y-4">
                {earnedCrypto.map((crypto) => (
                  <div key={crypto.symbol} className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-slate-200 rounded-full" />
                    <div className="flex-1">
                      <p className="font-medium">{crypto.name}</p>
                    </div>
                    <p className="font-mono">{crypto.amount} {crypto.symbol}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Charts */}
            <div className="space-y-8">
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <h3 className="font-semibold">Referrals Statistics</h3>
                    <p className="text-sm text-slate-600">Last 14 Days New Referrals</p>
                  </div>
                  <button className="p-2 hover:bg-slate-100 rounded-lg">
                    <Filter size={20} />
                  </button>
                </div>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={referralsData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="referrals" stroke="#6366f1" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-white rounded-2xl shadow-sm p-6">
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <h3 className="font-semibold">Referral Commission Statistics</h3>
                    <p className="text-sm text-slate-600">Last 14 Days New Referral Commissions</p>
                  </div>
                  <button className="p-2 hover:bg-slate-100 rounded-lg">
                    <Filter size={20} />
                  </button>
                </div>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={commissionData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="amount" stroke="#10b981" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Referral Links Table */}
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="font-semibold">Referral Links</h3>
                <p className="text-sm text-slate-600">Remaining number of promotional links to be created: 19</p>
              </div>
              <button className="bg-indigo-600 text-white px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-indigo-700">
                <Plus size={20} />
                Add Referral Link
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4">NAME</th>
                    <th className="text-left py-3 px-4">YOUR RECEIVE / FRIEND RECEIVE</th>
                    <th className="text-left py-3 px-4">INVITE CODE</th>
                    <th className="text-left py-3 px-4">INVITE LINK</th>
                    <th className="text-left py-3 px-4">FRIENDS</th>
                    <th className="text-left py-3 px-4">CREATED DATE</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="py-4 px-4">default</td>
                    <td className="py-4 px-4">30% / 0%</td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <code className="font-mono">65189291</code>
                        <button onClick={() => handleCopy(referralCode, 'code')}>
                          <Copy size={16} className="text-slate-500" />
                        </button>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <span className="text-sm truncate max-w-xs">{referralLink}</span>
                        <button onClick={() => handleCopy(referralLink, 'link')}>
                          <Copy size={16} className="text-slate-500" />
                        </button>
                      </div>
                    </td>
                    <td className="py-4 px-4">0</td>
                    <td className="py-4 px-4">Nov 20, 2025, 11:33</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}