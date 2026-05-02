'use client';

import React, { useState } from 'react';
import { Copy, Search, Filter } from 'lucide-react';

export default function AccountSettingsPage() {
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  // Mock data - in real app, fetch from API
  const apiKeys = []; // Empty, so "No Data" shows

  return (
    <>
      <div className="min-h-screen bg-slate-50">
        <div className="max-w-7xl mx-auto p-6">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Account Settings</h1>
              <p className="text-slate-600">Generate General API Key or Set Address List</p>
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

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left: Generate General API Key + 2FA */}
            <div className="space-y-8">
              {/* Generate Section */}
              <div className="bg-white rounded-2xl shadow-sm p-8">
                <h2 className="text-2xl font-semibold mb-4">Generate General API Key</h2>
                <p className="text-slate-600 mb-8">Fill the form and generate a General API Key</p>
                
                <div className="flex justify-center mb-8">
                  <div className="relative">
                    <img 
                      src="https://via.placeholder.com/150?text=Lock+Key" 
                      alt="Lock and Key"
                      className="w-48 h-48"
                    />
                    {/* Placeholder for lock & key icon - you can replace with actual SVG */}
                  </div>
                </div>

                {/* 2FA Section */}
                <div className="bg-slate-50 rounded-2xl p-6">
                  <h3 className="text-xl font-semibold mb-4">Enable Two-Factor Authentication</h3>
                  <p className="text-slate-600 mb-8">
                    For enhanced security, it is required to enable Two-Factor Authentication to generate a General API Key.
                  </p>
                  
                  <button className="bg-slate-900 text-white px-8 py-4 rounded-lg font-medium hover:bg-slate-800 w-full">
                    Enable Two-Factor
                  </button>
                </div>
              </div>
            </div>

            {/* Right: General API Keys List */}
            <div className="bg-white rounded-2xl shadow-sm p-8">
              <h2 className="text-2xl font-semibold mb-4">General API Keys List</h2>
              <p className="text-slate-600 mb-8">Your Generated General API Keys</p>

              {/* Search & Filters */}
              <div className="flex flex-wrap gap-4 mb-8">
                <div className="flex-1 min-w-64">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 text-slate-400" size={20} />
                    <input
                      type="text"
                      placeholder="Search"
                      className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>
                <select className="px-4 py-3 border border-slate-200 rounded-lg">
                  <option>All</option>
                </select>
                <select className="px-4 py-3 border border-slate-200 rounded-lg">
                  <option>General API Documentation</option>
                </select>
              </div>

              {/* Table Header */}
              <div className="grid grid-cols-5 gap-4 font-medium text-slate-600 pb-4 border-b">
                <div>NAME ↑</div>
                <div>OPTIONS</div>
                <div>API KEY</div>
                <div>CREATED DATE ↑</div>
                <div>ACTIONS</div>
              </div>

              {/* No Data State */}
              {apiKeys.length === 0 && (
                <div className="flex flex-col items-center justify-center py-20 text-slate-400">
                  <div className="bg-slate-200 border-2 border-dashed rounded-xl w-16 h-16 mb-4" />
                  <p className="text-lg">No Data</p>
                </div>
              )}

              {/* Pagination (if data exists) */}
              {apiKeys.length === 0 && (
                <div className="flex justify-center mt-8">
                  <select className="px-4 py-2 border border-slate-200 rounded-lg">
                    <option>10 / page</option>
                  </select>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}