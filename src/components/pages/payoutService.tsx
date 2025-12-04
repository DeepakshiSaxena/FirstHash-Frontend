// src/components/pages/payoutService.tsx
import React, { useState } from "react";

interface PayoutServiceProps {
  // We don't need these props here, but defining interface fixes IntrinsicAttributes error
}

const PayoutService: React.FC<PayoutServiceProps> = () => {
  const [show2FAModal, setShow2FAModal] = useState(false);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [activeTab, setActiveTab] = useState<"links" | "payments">("links");

  // Filter states
  const [filterSearch, setFilterSearch] = useState("");
  const [filterTime, setFilterTime] = useState("Last 14 days");

  const coins = [
    { symbol: "BTC", name: "Bitcoin (BTC)", icon: "₿", color: "from-orange-400 to-orange-600" },
    { symbol: "ETH", name: "Ethereum (ETH)", icon: "Ξ", color: "from-blue-500 to-blue-700" },
    { symbol: "USDT", name: "Tether (USDT)", icon: "₮", color: "from-green-400 to-green-600" },
    { symbol: "USDC", name: "USD Coin (USDC)", icon: "$", color: "from-blue-400 to-blue-600" },
    { symbol: "BNB", name: "BNB (BNB)", icon: "BNB", color: "from-yellow-400 to-yellow-600" },
    { symbol: "XMR", name: "Monero (XMR)", icon: "M", color: "from-orange-500 to-red-600" },
    { symbol: "DOGS", name: "Dogs (DOGS)", icon: "D", color: "from-gray-700 to-black" },
    { symbol: "BUSD", name: "Binance USD (BUSD)", icon: "B", color: "from-yellow-500 to-yellow-700" },
  ];

  const [selectedFilterCoins, setSelectedFilterCoins] = useState<string[]>(
    coins.map(c => c.symbol)
  );

  const filteredFilterCoins = coins.filter(c =>
    c.name.toLowerCase().includes(filterSearch.toLowerCase()) ||
    c.symbol.toLowerCase().includes(filterSearch.toLowerCase())
  );

  const chartData = {
    dates: ["10 Nov", "11 Nov", "12 Nov", "13 Nov", "14 Nov", "15 Nov", "16 Nov", "17 Nov", "18 Nov", "19 Nov", "20 Nov", "21 Nov", "22 Nov", "23 Nov", "24 Nov"],
    revenues: [0.4, 0.8, 1.2, 1.6, 1.8, 2.0, 1.8, 1.44, 1.0, 0.8, 1.2, 1.6, 1.8, 1.4, 1.6]
  };

  const generatedLinks = [
    {
      id: 1,
      name: "Deepakshi",
      amount: "0.1 USD",
      link: "pay.firsthash.com/1701288",
      createdAt: "Nov 27, 2025",
    },
  ];

  const copyLink = () => {
    navigator.clipboard.writeText("pay.firsthash.com/1701288");
    alert("Link copied!");
  };

  const handleGenerate = () => {
    setShowCreateModal(false);
    setShowSuccessModal(true);
  };

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Payout Service</h1>
              <p className="text-sm text-gray-500">Generate Payout API Key</p>
            </div>
            <div className="flex items-center gap-4">
              <button className="px-4 py-2 bg-gray-100 rounded-lg text-sm font-medium">En</button>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </button>
            </div>
          </div>
        </header>

        <div className="p-6 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left: Summary + Chart */}
            <div className="lg:col-span-8 space-y-8">
              {/* Summary Cards */}
              <div className="bg-white rounded-3xl shadow-sm border border-gray-200 p-8">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Payout Service Summary</h2>
                <p className="text-sm text-gray-500 -mt-4 mb-8">Your Payout Summary</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {["Today revenue", "This week revenue", "This month revenue", "All time revenue"].map((label) => (
                    <div key={label} className="bg-gray-50 rounded-2xl p-5 text-center hover:bg-gray-100 transition">
                      <div className="text-3xl font-bold text-gray-900">$0</div>
                      <div className="text-xs text-gray-500 mt-2">{label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Chart */}
              <div className="bg-white rounded-3xl shadow-sm border border-gray-200 p-8">
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">Payout Service Statistics</h3>
                    <p className="text-sm text-gray-500">Last 14 days payout statistics</p>
                  </div>
                  <button
                    onClick={() => setShowFilterModal(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg text-sm font-medium hover:bg-gray-200 transition"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Filter
                  </button>
                </div>

                <div className="relative h-80">
                  <svg className="w-full h-full" viewBox="0 0 800 300" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="grad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.3} />
                        <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <polygon
                      fill="url(#grad)"
                      points={`0,300 ${chartData.revenues.map((v, i) => `${(i / (chartData.revenues.length - 1)) * 800},${300 - (v / 2.2) * 300}`).join(" ")} 800,300`}
                    />
                    <polyline
                      fill="none"
                      stroke="#8b5cf6"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      points={chartData.revenues.map((v, i) => `${(i / (chartData.revenues.length - 1)) * 800},${300 - (v / 2.2) * 300}`).join(" ")}
                    />
                  </svg>
                  <div className="absolute bottom-4 left-0 right-0 flex justify-between px-8 text-xs text-gray-500">
                    {chartData.dates.map(date => <span key={date}>{date}</span>)}
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Generate Payout API Key Card */}
            <div className="lg:col-span-4">
              <div className="bg-white rounded-3xl shadow-2xl border border-gray-200 p-10 flex flex-col items-center text-center h-full justify-between">
                <div className="mt-8">
                  <h2 className="text-3xl font-bold text-gray-900 mb-3">Generate Payout API Key</h2>
                  <p className="text-gray-500 text-lg">Fill the form and get your Payout API key</p>
                </div>
                <div className="my-12 text-9xl">Lock + Key</div>
                <div className="space-y-5 mb-12">
                  <h3 className="text-2xl font-bold text-gray-900">Enable Two-Factor Authentication</h3>
                  <p className="text-gray-600 max-w-xs mx-auto leading-relaxed">
                    For enhanced security, it is required to enable Two-Factor Authentication to generate a payout API key.
                  </p>
                </div>
                <button
                  onClick={() => setShow2FAModal(true)}
                  className="w-full max-w-md bg-black text-white text-xl font-bold rounded-full py-5 hover:bg-gray-900 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1"
                >
                  Enable Two-Factor
                </button>
                <div className="h-8" />
              </div>
            </div>
          </div>

          {/* Tabs & Table Section */}
          <div className="mt-12">
            <div className="flex gap-8 border-b border-gray-200 mb-6">
              <button
                onClick={() => setActiveTab("links")}
                className={`pb-4 px-1 text-lg font-medium transition ${activeTab === "links" ? "text-black border-b-2 border-black" : "text-gray-500 hover:text-gray-700"}`}
              >
                Payout API Keys List
              </button>
              <button
                onClick={() => setActiveTab("payments")}
                className={`pb-4 px-1 text-lg font-medium transition ${activeTab === "payments" ? "text-black border-b-2 border-black" : "text-gray-500 hover:text-gray-700"}`}
              >
                Payout List
              </button>
            </div>

            {/* === Payout API Keys Table === */}
            {activeTab === "links" && (
              <div className="bg-white rounded-3xl shadow-sm border border-gray-200">
                <div className="p-6 border-b border-gray-200">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">Payout API Keys List</h2>
                      <p className="text-sm text-gray-500">Your Generated Payout API Keys</p>
                    </div>
                    <div className="flex gap-3">
                      <div className="relative">
                        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                        <input
                          type="text"
                          placeholder="Search"
                          className="pl-10 pr-4 py-3 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 w-full sm:w-64"
                        />
                      </div>
                      <select className="px-4 py-3 border border-gray-300 rounded-xl text-sm bg-white">
                        <option>All</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Table Header */}
                <div className="grid grid-cols-12 gap-4 px-6 py-4 text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-200">
                  <div className="col-span-2">Name</div>
                  <div className="col-span-2">Amount</div>
                  <div className="col-span-2">Options</div>
                  <div className="col-span-4">Link</div>
                  <div className="col-span-2 text-right">Created</div>
                </div>

                {/* Table Rows */}
                <div className="divide-y divide-gray-200">
                  {generatedLinks.length > 0 ? (
                    generatedLinks.map((link) => (
                      <div key={link.id} className="grid grid-cols-12 gap-4 px-6 py-5 items-center hover:bg-gray-50">
                        <div className="col-span-2 font-medium text-gray-900">{link.name}</div>
                        <div className="col-span-2 text-gray-700">{link.amount}</div>
                        <div className="col-span-2">
                          <button className="text-blue-600 hover:underline text-sm font-medium">View Options</button>
                        </div>
                        <div className="col-span-4">
                          <div className="flex items-center gap-3 bg-gray-100 rounded-xl px-4 py-2">
                            <span className="text-sm text-gray-700 truncate">{link.link}</span>
                            <button onClick={copyLink} className="p-1 hover:bg-gray-200 rounded">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                              </svg>
                            </button>
                            <button className="p-1 hover:bg-gray-200 rounded">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                              </svg>
                            </button>
                            <button className="p-1 hover:bg-gray-200 rounded">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                            </button>
                          </div>
                        </div>
                        <div className="col-span-2 text-right text-sm text-gray-500">{link.createdAt}</div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-16 text-gray-500">
                      <p>No API keys generated yet.</p>
                    </div>
                  )}
                </div>

                {/* Pagination */}
                <div className="px-6 py-5 flex items-center justify-between border-t border-gray-200">
                  <div className="flex items-center gap-2">
                    <button className="p-2 hover:bg-gray-100 rounded-lg">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>
                    <div className="h-0.5 w-32 bg-gray-300 rounded-full"></div>
                    <button className="p-2 hover:bg-gray-100 rounded-lg">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                  <select className="px-4 py-2 border border-gray-300 rounded-xl text-sm">
                    <option>10 / page</option>
                  </select>
                </div>
              </div>
            )}

            {/* === Payout List Table === */}
            {activeTab === "payments" && (
              <div className="bg-white rounded-3xl shadow-sm border border-gray-200 p-8 text-center">
                <div className="inline-flex items-center justify-center w-24 h-24 bg-gray-100 rounded-full mb-6">
                  <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-4a2 2 0 00-2 2v2m-8-2h4a2 2 0 002-2v-2" />
                  </svg>
                </div>
                <p className="text-lg text-gray-600 font-medium">No Data</p>
                <p className="text-sm text-gray-500 mt-2">Payouts will appear here</p>
              </div>
            )}
          </div>
        </div>

        {/* === ALL MODALS === */}

        {/* 2FA Modal */}
        {show2FAModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl p-10 max-w-md w-full text-center">
              <h3 className="text-3xl font-bold text-gray-900 mb-6">Enable Two-Factor Authentication</h3>
              <p className="text-gray-600 mb-10 text-lg">
                Please enable 2FA in your account settings to generate Payout API Key.
              </p>
              <button
                onClick={() => setShow2FAModal(false)}
                className="px-10 py-4 bg-black text-white rounded-full font-semibold hover:bg-gray-800 transition"
              >
                Got it
              </button>
            </div>
          </div>
        )}

        {/* Filter Modal */}
        {showFilterModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900">Filter Options</h3>
                <button onClick={() => setShowFilterModal(false)} className="text-gray-500 hover:text-gray-700">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-sm font-bold text-gray-700 uppercase tracking-wider">Currencies</h4>
                    <button onClick={() => setSelectedFilterCoins([])} className="text-sm text-blue-600 hover:underline">Deselect All</button>
                  </div>
                  <div className="relative mb-4">
                    <input
                      type="text"
                      placeholder="Search"
                      value={filterSearch}
                      onChange={(e) => setFilterSearch(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                    <svg className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  <div className="max-h-48 overflow-y-auto space-y-3">
                    {filteredFilterCoins.map((coin) => (
                      <label key={coin.symbol} className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedFilterCoins.includes(coin.symbol)}
                          onChange={() => setSelectedFilterCoins(prev =>
                            prev.includes(coin.symbol)
                              ? prev.filter(s => s !== coin.symbol)
                              : [...prev, coin.symbol]
                          )}
                          className="w-5 h-5 text-blue-600 rounded"
                        />
                        <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${coin.color} flex items-center justify-center text-white text-sm font-bold`}>
                          {coin.icon}
                        </div>
                        <span className="text-sm text-gray-700">{coin.name}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-gray-700 uppercase tracking-wider mb-3">Time</h4>
                  <select
                    value={filterTime}
                    onChange={(e) => setFilterTime(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option>Last 7 days</option>
                    <option>Last 14 days</option>
                    <option>Last 30 days</option>
                    <option>Last 90 days</option>
                    <option>All time</option>
                  </select>
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    onClick={() => {
                      setFilterSearch("");
                      setSelectedFilterCoins(coins.map(c => c.symbol));
                      setFilterTime("Last 14 days");
                    }}
                    className="flex-1 py-3 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition"
                  >
                    Reset
                  </button>
                  <button
                    onClick={() => setShowFilterModal(false)}
                    className="flex-1 py-3 bg-black text-white rounded-lg font-medium hover:bg-gray-800 transition"
                  >
                    Apply
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Success Modal */}
        {showSuccessModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-10 text-center">
              <div className="mx-auto w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-600 rounded-full flex items-center justify-center mb-8 animate-pulse">
                <svg className="w-14 h-14 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">Congratulations!</h2>
              <p className="text-gray-600 mb-8">Your Payout API key was generated successfully</p>
              <div className="bg-gray-100 rounded-2xl px-5 py-4 flex items-center justify-between mb-10">
                <span className="text-sm font-medium text-gray-700 truncate">sk_live_51...xyz</span>
                <button onClick={copyLink} className="p-2 hover:bg-gray-200 rounded-lg transition">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                </button>
              </div>
              <button onClick={() => setShowSuccessModal(false)} className="text-gray-600 hover:text-gray-900 font-medium">
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default PayoutService;