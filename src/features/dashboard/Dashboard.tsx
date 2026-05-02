// src/features/dashboard/Dashboard.tsx
import React, { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { Bell, Sun, Moon } from "lucide-react";

type FilterMode = "all" | "currencies" | "types";

const Dashboard: React.FC = () => {
  // === Modal & Flow States ===
  const [show2FAModal, setShow2FAModal] = useState(false);
  const [receiveStep, setReceiveStep] = useState<"start" | "currency" | "network" | "qr">("start");
  const [selectedCurrency, setSelectedCurrency] = useState("BCH");
  // ADD THIS near top inside component
const [showFilterModal, setShowFilterModal] = useState(false);
const [theme, setTheme] = useState("light");
const [showThemeDropdown, setShowThemeDropdown] = useState(false);
const [showNotifications, setShowNotifications] = useState(false);
const [showLanguageModal, setShowLanguageModal] = useState(false);
const [selectedLanguage, setSelectedLanguage] = useState("English");

  // === Filter States ===
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filterMode, setFilterMode] = useState<FilterMode>("all");
  const [selectedCurrencies, setSelectedCurrencies] = useState<string[]>([
    "Bitcoin (BTC)", "Ethereum (ETH)", "Tether (USDT)", "USD Coin (USDC)", "BNB (BNB)"
  ]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([
    "Payment Link", "Donation", "Invoice"
  ]);
  const [currencySearch, setCurrencySearch] = useState("");
  const [typeSearch, setTypeSearch] = useState("");

  // === Chart Data ===
  const baseData = {
    dates: ["10 Nov","11 Nov","12 Nov","13 Nov","14 Nov","15 Nov","16 Nov","17 Nov","18 Nov","19 Nov","20 Nov","21 Nov","22 Nov","23 Nov","24 Nov"],
    revenues: [0.4, 0.8, 1.2, 1.6, 1.8, 2.0, 1.8, 1.44, 1.0, 0.8, 1.2, 1.6, 1.8, 1.4, 1.0]
  };
  const [chartData, setChartData] = useState(baseData);
  const walletAddress = "0xA0JjU9FfjTvC3wKxSgqduUWeL2mP9qRsT";

  const currencies = [
    { name: "Bitcoin (BTC)", icon: "₿", color: "text-orange-500" },
    { name: "Ethereum (ETH)", icon: "Ξ", color: "text-blue-500" },
    { name: "Tether (USDT)", icon: "₮", color: "text-green-500" },
    { name: "USD Coin (USDC)", icon: "$", color: "text-blue-400" },
    { name: "BNB (BNB)", icon: "BNB", color: "text-yellow-500" },
  ];

  const allTransactionTypes = ["Payment Link", "Donation", "Invoice", "Static Address", "Referral Commission", "White Label"];

  const assets = [
    { symbol: "BTC", name: "Bitcoin", amount: 0, price: "$87,497.46", change: "+0.38%", icon: "₿", color: "text-orange-500" },
    { symbol: "ETH", name: "Ethereum", amount: 0, price: "$2,915.58", change: "+1.08%", icon: "Ξ", color: "text-blue-600" },
    { symbol: "USDT", name: "Tether", amount: 0, price: "$1.00", change: "+0%", icon: "₮", color: "text-green-500" },
    { symbol: "USDC", name: "USD Coin", amount: 0, price: "$1.00", change: "+0%", icon: "$", color: "text-blue-400" },
    { symbol: "BNB", name: "BNB", amount: 0, price: "$857.56", change: "+0.18%", icon: "BNB", color: "text-yellow-500" },
    { symbol: "DOGE", name: "Dogecoin", amount: 0, price: "$0.151", change: "+1.76%", icon: "Ð", color: "text-yellow-400" },
    { symbol: "POL", name: "Polygon", amount: 0, price: "$0.135", change: "+0.22%", icon: "MATIC", color: "text-purple-500" },
    { symbol: "LTC", name: "Litecoin", amount: 0, price: "$84.99", change: "+1.24%", icon: "Ł", color: "text-gray-400" },
    { symbol: "SOL", name: "Solana", amount: 0, price: "$138.08", change: "+1.52%", icon: "S", color: "text-purple-600" },
    { symbol: "TRX", name: "Tron", amount: 0, price: "$0.274", change: "+0.66%", icon: "TRX", color: "text-red-600" },
    { symbol: "SHIB", name: "Shiba Inu", amount: 0, price: "$0.000021", change: "+5.26%", icon: "SHIB", color: "text-red-600" },
    { symbol: "TON", name: "Toncoin", amount: 0, price: "$1.573", change: "+3.74%", icon: "TON", color: "text-blue-500" },
    { symbol: "XMR", name: "Monero", amount: 0, price: "$400.25", change: "+3.7%", icon: "XMR", color: "text-orange-600" },
    { symbol: "DAI", name: "DAI", amount: 0, price: "$1.00", change: "+0%", icon: "DAI", color: "text-yellow-600" },
    { symbol: "BCH", name: "Bitcoin Cash", amount: 0, price: "$532.4", change: "+1.82%", icon: "BCH", color: "text-green-600" },
    { symbol: "NOT", name: "NotCoin", amount: 0, price: "$0.001", change: "+1.11%", icon: "NOT", color: "text-pink-500" },
    { symbol: "DOGS", name: "Dogs", amount: 0, price: "$0.0008", change: "+3.09%", icon: "DOGS", color: "text-amber-600" },
    { symbol: "XRP", name: "Ripple", amount: 0, price: "$2.192", change: "-0.18%", icon: "XRP", color: "text-black" },
  ];

  // === Handlers ===
  const handleCopy = () => {
    navigator.clipboard.writeText(walletAddress)
      .then(() => alert("Copied!"))
      .catch(() => alert("Copy failed!"));
  };

  const openFilter = (mode: FilterMode) => {
    setFilterMode(mode);
    setIsFilterOpen(true);
  };

  const applyFilters = () => {
    const currencyFactor = selectedCurrencies.length / currencies.length;
    const typeFactor = selectedTypes.length / allTransactionTypes.length;
    const factor = currencyFactor * typeFactor || 0.1;
    const newRevenues = baseData.revenues.map(r =>
      factor > 0.2 ? r * (0.7 + Math.random() * 0.6) : 0.1
    );
    setChartData({ ...baseData, revenues: newRevenues });
    setIsFilterOpen(false);
  };

  const resetFilters = () => {
    setSelectedCurrencies([]);
    setSelectedTypes([]);
    setCurrencySearch("");
    setTypeSearch("");
  };
  
  

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* TOP ROW */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 mb-8">
        {/* LEFT COLUMN - Summary + Stats */}
        <div className="xl:col-span-8 space-y-8">

          {/* TOP BAR */}

  
    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">

      {/* LEFT — WELCOME TEXT */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          Welcome Back, deepakshi 
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Your dashboard
        </p>
      </div>

      {/* RIGHT CONTROLS */}
      <div className="flex items-center gap-6">

        {/* LANGUAGE BUTTON */}
        <button
          onClick={() => setShowLanguageModal(true)}
          className="border border-gray-300 dark:border-neutral-700 rounded-xl px-4 py-2 text-sm text-gray-700 dark:text-gray-200 bg-white dark:bg-neutral-800 shadow-sm hover:border-gray-400 dark:hover:border-neutral-600 flex items-center gap-2"
        >
          🌐 {selectedLanguage.slice(0, 2)}
        </button>

        {/* NOTIFICATIONS BUTTON */}
        <button
          onClick={() => setShowNotifications(true)}
          className="relative border border-gray-300 dark:border-neutral-700 rounded-xl p-2 bg-white dark:bg-neutral-800 shadow-sm hover:border-gray-400 dark:hover:border-neutral-600"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-5 h-5 text-gray-700 dark:text-gray-200"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V4a2 2 0 10-4 0v1.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0a3 3 0 11-6 0h6z"
            />
          </svg>

          {/* RED DOT */}
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-600 rounded-full"></span>
        </button>

        {/* THEME DROPDOWN */}
        <div className="relative">
          <button
            onClick={() => setShowThemeDropdown(!showThemeDropdown)}
            className="flex items-center gap-2 border border-gray-300 dark:border-neutral-700 rounded-xl px-4 py-2 text-sm text-gray-700 dark:text-gray-200 bg-white dark:bg-neutral-800 shadow-sm hover:border-gray-400 dark:hover:border-neutral-600"
          >
            {theme === "light" ? (
              <>
                <Sun className="w-5 h-5" /> Light
              </>
            ) : (
              <>
                <Moon className="w-5 h-5" /> Dark
              </>
            )}
          </button>

          {showThemeDropdown && (
            <div className="absolute right-0 mt-2 w-32 bg-white dark:bg-neutral-800 shadow-lg border border-gray-200 dark:border-neutral-700 rounded-xl p-2 z-50">

              {/* LIGHT */}
              <button
                onClick={() => {
                  setTheme("light");
                  setShowThemeDropdown(false);
                  document.documentElement.classList.remove("dark");
                }}
                className="w-full text-left px-3 py-2 hover:bg-gray-100 dark:hover:bg-neutral-700 rounded-lg text-sm text-gray-800 dark:text-gray-200"
              >
                Light
              </button>

              {/* DARK */}
              <button
                onClick={() => {
                  setTheme("dark");
                  setShowThemeDropdown(false);
                  document.documentElement.classList.add("dark");
                }}
                className="w-full text-left px-3 py-2 hover:bg-gray-100 dark:hover:bg-neutral-700 rounded-lg text-sm text-gray-800 dark:text-gray-200"
              >
                Dark
              </button>

            </div>
          )}
        </div>

      </div>
    </div>



          {/* Summary & Revenue Chart */}
          <div className="bg-white rounded-3xl shadow-sm border border-gray-200">
      <div className="p-5 h-30">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

          {/* LEFT */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Summary</h2>
            <p className="text-sm text-gray-500 mt-1">Your Revenue Summary</p>
          </div>
        </div>
      </div>

  {/* ================= GRID: REVENUE + STATISTICS ================= */}
  <div className="p-4">
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-2">
      
      {/* ========== LEFT: Revenue Cards ========== */}
      <div className="lg:col-span-4 space-y-[-30px]">
        {[
          { label: "Today revenue", value: "$0" },
          { label: "This week revenue", value: "$0" },
          { label: "This month revenue", value: "$0" },
          { label: "All time revenue", value: "$0" },
        ].map(item => (
          <div key={item.label} className="bg-gray-50 rounded-2xl p-6">
            <div className="text-3xl font-bold text-gray-900">{item.value}</div>
            <div className="text-sm text-gray-500 mt-2">{item.label}</div>
          </div>
        ))}
      </div>


      {/* ================= RIGHT: NEW STATISTICS CHART (YOUR UPDATED ONE) ================= */}
      <div className="lg:col-span-8 bg-white rounded-2xl p-6 shadow-sm mt-[-100px]">

        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-2xl font-bold text-gray-900">Statistics</h3>
            <p className="text-xs text-gray-500">Last 14 days Revenue Statistics</p>
          </div>

          <button
        onClick={() => openFilter("all")}
        className="flex items-center gap-2 px-5 py-3 bg-gray-50 border border-gray-300 rounded-xl text-sm font-medium hover:bg-gray-100 transition"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
        Filter
      </button>
        </div>


        {/* CHART */}
        <div className="relative h-72">
          
          {/* Y-AXIS */}
          <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between py-2 pr-4 text-xs text-gray-500 font-medium">
            {["$2","$1.8","$1.6","$1.4","$1.2","$1","$0.8","$0.6","$0.4","$0.2","$0"].map(val => <span key={val}>{val}</span>)}
          </div>

          {/* CHART GRID + LINE */}
          <div className="ml-14 h-full relative">
            {Array.from({ length: 11 }).map((_, i) => (
              <div key={i} className="absolute inset-x-0 border-t border-gray-200 border-dashed" style={{ top: `${i * 10}%` }} />
            ))}

            {/* X Axis Dates */}
            <div className="absolute bottom-0 left-0 right-0 h-16 flex justify-between items-end px-2">
              {chartData.dates.map((date, i) => {
                const percent = (i / (chartData.dates.length - 1)) * 100;
                return (
                  <span key={date} className="absolute text-[10px] text-gray-500 whitespace-nowrap transform -rotate-45 origin-bottom-left"
                    style={{ left: `${percent}%`, transform: "translateX(-50%) rotate(-45deg)" }}>
                    {date}
                  </span>
                );
              })}
            </div>

            {/* GRAPH */}
            <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
              <defs>
                <linearGradient id="grad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                  <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0}/>
                </linearGradient>
              </defs>

              <polygon fill="url(#grad)"
                points={`0,100 ${
                  chartData.revenues.map((v,i)=>`${(i/(chartData.revenues.length-1))*100},${100-(v/2)*100}`).join(" ")
                } 100,100`} />

              <polyline fill="none" stroke="#8b5cf6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
                points={chartData.revenues.map((v,i)=>`${(i/(chartData.revenues.length-1))*100},${100-(v/2)*100}`).join(" ")}/>
            </svg>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>


          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Revenue by Type */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">Revenue by Type</h3>
                  <p className="text-sm text-gray-500">Statistics</p>
                </div>
                <button onClick={() => openFilter("types")} className="flex items-center gap-2 px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm font-medium hover:bg-gray-100 transition">
                  <svg className="w-3 h-3 rounded-full ${c.color}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Filter
                </button>
              </div>
              <div className="space-y-4">
                {allTransactionTypes.map((item) => (
                  <div key={item} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-gray-600"></div>
                      <span className="text-sm text-gray-700">{item}</span>
                    </div>
                    <span className="text-sm font-medium text-gray-900">0%</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Revenue by Currency */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">Revenue by Currency</h3>
                  <p className="text-sm text-gray-500">Statistics</p>
                </div>
                <button onClick={() => openFilter("currencies")} className="flex items-center gap-2 px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm font-medium hover:bg-gray-100 transition">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Filter
                </button>
              </div>
              <div className="space-y-4">
                {currencies.map((c) => (
                  <div key={c.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${c.color.replace("text-", "bg-")}`}></div>
                      <span className="text-sm text-gray-700">{c.name.split(" (")[0]}</span>
                    </div>
                    <span className="text-sm font-medium text-gray-900">0%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN - Portfolio + Assets */}
        <div className="xl:col-span-4 space-y-8">
          {/* Portfolio */}
          <div className="bg-gradient-to-br from-purple-600 via-pink-500 to-blue-600 rounded-3xl p-8 text-white shadow-2xl">
            <h3 className="text-xl font-semibold opacity-90">Your Portfolio</h3>
            <p className="text-sm opacity-75 mt-1">Portfolio, transfer, swap, and assets details</p>
            <div className="mt-8">
              <p className="text-sm opacity-80 flex items-center gap-2">
                Total Balance
                <button className="relative group">
                  <svg className="w-5 h-5 opacity-70" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H8c0-2.21 1.79-4 4-4s4 1.79 4 4c0 .88-.36 1.68-.93 2.25z"/>
                  </svg>
                  <div className="absolute hidden group-hover:block bottom-full mb-2 left-1/2 -translate-x-1/2 w-64 p-3 bg-black text-white text-xs rounded-lg shadow-xl z-50">
                    You can use FirstHash wallet address to transfer crypto assets with zero fee
                    <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 rotate-45 w-3 h-3 bg-black"></div>
                  </div>
                </button>
              </p>
              <p className="text-5xl font-bold mt-2">$200,000</p>
              <p className="text-lg opacity-70 mt-2">+0.05%</p>
            </div>
            <div className="mt-8 bg-white/10 backdrop-blur rounded-2xl p-5">
              <div className="flex items-center justify-between">
                <code className="text-sm font-mono break-all">{walletAddress}</code>
                <button onClick={handleCopy} className="p-2 hover:bg-white/20 rounded-lg transition">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                </button>
              </div>
            </div>
            <div className="mt-8 flex gap-3">
  <button
    onClick={() => setShow2FAModal(true)}
    className="flex-1 bg-white/20 backdrop-blur py-4 rounded-2xl font-medium hover:bg-white/30 transition"
  >
    Send
  </button>

  <button
    onClick={() => setReceiveStep("currency")}
    className="flex-1 bg-white/20 backdrop-blur py-4 rounded-2xl font-medium hover:bg-white/30 transition"
  >
    Receive
  </button>

  {/* Swap button wrapper to place badge outside */}
  <div className="relative flex-1">
    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full shadow">
      New
    </span>
    <button className="w-full bg-white text-purple-600 py-4 rounded-2xl font-medium hover:bg-gray-100 flex items-center justify-center gap-2 transition">
      Swap
    </button>
  </div>
</div>

<button className="w-full mt-6 bg-white/20 backdrop-blur py-5 rounded-2xl font-medium hover:bg-white/30 flex items-center justify-center gap-3 transition">
  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2L2 12h3v8h14v-8h3L12 2z" />
  </svg>
  Link Wallet To Telegram
</button>
          </div>

          {/* Assets Balance */}
          <div className="bg-white rounded-3xl shadow-sm border border-gray-200 p-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-semibold text-gray-900">Assets Balance</h3>
              <span className="text-sm text-gray-500">{assets.length} coins</span>
            </div>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {assets.map((asset) => (
                <div key={asset.symbol} className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-xl transition cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className={`text-2xl font-bold ${asset.color}`}>{asset.icon}</div>
                    <div>
                      <div className="font-semibold text-gray-900">{asset.name}</div>
                      <div className="text-sm text-gray-500">
                        {asset.amount.toLocaleString()} {asset.symbol} • {asset.price}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-gray-900">$0.00</div>
                    <div className={`text-sm font-medium ${asset.change.startsWith("+") && asset.change !== "+0%" ? "text-green-600" : "text-red-600"}`}>
                      {asset.change}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM ROW - Heat Map + Recent Transactions */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        {/* Heat Map */}
        <div className="xl:col-span-8">
          <div className="bg-white rounded-3xl shadow-sm border border-gray-200 overflow-hidden mt-[-130px]">
            <div className="px-8 pt-8 pb-6 border-b border-gray-100 ">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Statistics</h3>
                  <p className="text-sm text-gray-500 mt-1">Last 30 Days Revenue Heat Map</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex bg-blue-50 rounded-xl p-1">
                    <button className="px-5 py-2.5 bg-white text-blue-600 rounded-lg text-sm font-medium shadow-sm">Amount</button>
                    <button className="px-5 py-2.5 text-gray-600 rounded-lg text-sm font-medium hover:text-gray-900 transition">Count</button>
                  </div>
                  <button onClick={() => openFilter("all")} className="flex items-center gap-2 px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-100 transition">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Filter
                  </button>
                </div>
              </div>
            </div>
            <div className="px-8 py-10 overflow-x-auto">
              <div className="relative min-w-[1200px]">
                <div className="absolute left-0 top-0 bottom-0 w-16 flex flex-col justify-between py-2 text-xs font-medium text-gray-500">
                  {["21-24", "18-21", "15-18", "12-15", "9-12", "6-9", "3-6", "0-3"].map((range) => (
                    <div key={range} className="h-10 flex items-center justify-end pr-3">{range}</div>
                  ))}
                </div>
                <div className="ml-20">
                  <div className="grid grid-cols-30 gap-0">
                    {Array.from({ length: 8 }, (_, hourIndex) => (
                      <div key={hourIndex} className="flex">
                        {Array.from({ length: 30 }, (_, dayIndex) => {
                          const value = Math.random() > 0.94 ? Math.floor(Math.random() * 300) + 10 : 0;
                          const isActive = value > 0;
                          return (
                            <div key={`${hourIndex}-${dayIndex}`} className="relative group flex items-center justify-center" style={{ width: "40px", height: "40px" }}>
                              <div className={`w-5 h-5 rounded-full transition-all duration-200 ${isActive ? "bg-gray-800 hover:scale-150 shadow-lg" : "bg-gray-200"}`} />
                              {isActive && (
                                <div className="absolute -top-10 left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 whitespace-nowrap z-50 pointer-events-none transition-opacity">
                                  ${value}
                                  <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 w-2 h-2 bg-gray-900 rotate-45"></div>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    ))}
                  </div>
                </div>
                <div style={{ position: "absolute", left: 64, bottom: -38 }}>
                  <div style={{ display: "grid", gridTemplateColumns: `repeat(30, 40px)` }}>
                    {Array.from({ length: 30 }, (_, i) => {
                      const d = new Date();
                      d.setDate(d.getDate() - (29 - i));
                      return (
                        <div key={i} className="text-[10px] text-gray-500 text-center" style={{ height: "20px", lineHeight: "20px" }}>
                          {d.getDate()} {d.toLocaleDateString("en", { month: "short" })}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="xl:col-span-4">
          <div className="bg-white rounded-3xl shadow-sm border border-gray-200 h-full flex flex-col">
            <div className="p-6 border-b border-gray-100">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Recent Transactions</h3>
                  <p className="text-sm text-gray-500">Your latest activity</p>
                </div>
                <select className="px-4 py-2 border border-gray-300 rounded-xl text-sm bg-white">
                  <option>All</option>
                </select>
              </div>
            </div>
            <div className="flex-1 p-8 flex items-center justify-center">
              <div className="text-center">
                <div className="w-24 h-24 mx-auto mb-6 opacity-20">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 48 48" strokeWidth="2">
                    <path d="M8 14h32v24a4 4 0 01-4 4H12a4 4 0 01-4-4V14z" />
                    <path d="utory16 4h16v10H16z" />
                    <circle cx="24" cy="24" r="4" />
                  </svg>
                </div>
                <p className="text-gray-400 text-lg font-medium">No transactions yet</p>
                <p className="text-sm text-gray-500 mt-2">Start receiving payments to see activity</p>
              </div>
            </div>
          </div>
        </div>
      </div>

     {/* FILTER MODAL */}
{isFilterOpen && (
  <div
    className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[999] flex items-center justify-center p-4"
    onClick={() => setIsFilterOpen(false)}
  >
    <div
      className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Header */}
      <div className="px-8 py-6 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">
            {filterMode === "currencies"
              ? "Filter by Currency"
              : filterMode === "types"
              ? "Filter by Type"
              : "Filter Options"}
          </h2>
          <button
            onClick={() => setIsFilterOpen(false)}
            className="w-10 h-10 hover:bg-gray-100 rounded-xl flex items-center justify-center text-gray-500"
          >
            ×
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="p-8 max-h-[70vh] overflow-y-auto space-y-10">

        {/* ================= CURRENCY SECTION ================= */}
        {(filterMode === "all" || filterMode === "currencies") && (
          <div>
            <div className="flex items-center justify-between mb-5">
              <h4 className="text-sm font-bold text-gray-700 uppercase tracking-wider">
                Currencies
              </h4>

              {/* Select All / Clear */}
              <div className="flex gap-3 text-xs font-medium text-blue-600 cursor-pointer">
                <button
                  onClick={() => setSelectedCurrencies(currencies.map(c => c.name))}
                  className="hover:underline"
                >
                  Select All
                </button>
                <button
                  onClick={() => setSelectedCurrencies([])}
                  className="hover:underline text-red-500"
                >
                  Clear
                </button>
              </div>
            </div>

            <input
              type="text"
              placeholder="Search currencies..."
              value={currencySearch}
              onChange={(e) => setCurrencySearch(e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 mb-5"
            />

            <div className="space-y-3">
              {currencies
                .filter(c => c.name.toLowerCase().includes(currencySearch.toLowerCase()))
                .map(c => (
                  <label key={c.name} className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 cursor-pointer transition">
                    <input
                      type="checkbox"
                      checked={selectedCurrencies.includes(c.name)}
                      onChange={() =>
                        setSelectedCurrencies(prev =>
                          prev.includes(c.name) ? prev.filter(x => x !== c.name) : [...prev, c.name]
                        )
                      }
                      className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
                    />
                    <span className={`text-2xl ${c.color}`}>{c.icon}</span>
                    <span className="text-sm font-medium text-gray-800">{c.name}</span>
                  </label>
                ))}
            </div>
          </div>
        )}

        {/* ================= TRANSACTION TYPES ================= */}
        {(filterMode === "all" || filterMode === "types") && (
          <div>
            <div className="flex items-center justify-between mb-5">
              <h4 className="text-sm font-bold text-gray-700 uppercase tracking-wider">
                Transaction Types
              </h4>

              {/* Select All / Clear */}
              <div className="flex gap-3 text-xs font-medium text-blue-600 cursor-pointer">
                <button
                  onClick={() => setSelectedTypes(allTransactionTypes)}
                  className="hover:underline"
                >
                  Select All
                </button>
                <button
                  onClick={() => setSelectedTypes([])}
                  className="hover:underline text-red-500"
                >
                  Clear
                </button>
              </div>
            </div>

            <input
              type="text"
              placeholder="Search types..."
              value={typeSearch}
              onChange={(e) => setTypeSearch(e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 mb-5"
            />

            <div className="space-y-3">
              {allTransactionTypes
                .filter(t => t.toLowerCase().includes(typeSearch.toLowerCase()))
                .map(t => (
                  <label key={t} className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 cursor-pointer transition">
                    <input
                      type="checkbox"
                      checked={selectedTypes.includes(t)}
                      onChange={() =>
                        setSelectedTypes(prev =>
                          prev.includes(t) ? prev.filter(x => x !== t) : [...prev, t]
                        )
                      }
                      className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
                    />
                    <span className="text-sm font-medium text-gray-800">{t}</span>
                  </label>
                ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="px-8 py-6 bg-gray-50 border-t border-gray-100 flex justify-end gap-4">
        <button onClick={resetFilters} className="px-6 py-3 text-sm font-medium text-gray-700 hover:text-gray-900">
          Reset
        </button>
        <button onClick={applyFilters} className="px-8 py-3 bg-black text-white rounded-2xl text-sm font-medium hover:bg-gray-800 transition">
          Apply Filters
        </button>
      </div>
    </div>
  </div>
)}


      {/* 2FA & Receive Modals */}
      {show2FAModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full text-center">
            <h2 className="text-2xl font-bold text-gray-800">Enable Two-Factor Authentication</h2>
            <p className="text-gray-600 mt-4">
              For enhanced security, it is required to enable Two-Factor Authentication to transfer assets.
            </p>
            <div className="mt-8 flex gap-4">
              <button onClick={() => setShow2FAModal(false)} className="flex-1 py-4 border border-gray-300 rounded-2xl font-medium">
                Cancel
              </button>
              <button className="flex-1 py-4 bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-2xl font-medium">
                Enable 2FA
              </button>
            </div>
          </div>
        </div>
      )}

      {receiveStep !== "start" && (
        <>
          {receiveStep === "currency" && (
            <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4" onClick={() => setReceiveStep("start")}>
              <div className="bg-white rounded-3xl p-8 max-w-md w-full" onClick={e => e.stopPropagation()}>
                <h3 className="text-xl font-bold mb-6">Choose Currency</h3>
                {["BCH", "BTC", "ETH", "USDT", "TON"].map((c) => (
                  <button
                    key={c}
                    onClick={() => { setSelectedCurrency(c); setReceiveStep("network"); }}
                    className="w-full text-left p-4 bg-gray-100 hover:bg-gray-200 rounded-2xl transition mb-3"
                  >
                    {c} — {c === "BCH" ? "Bitcoin Cash" : c === "USDT" ? "Tether" : c}
                  </button>
                ))}
                <button onClick={() => setReceiveStep("start")} className="w-full mt-4 py-3 text-gray-600">Cancel</button>
              </div>
            </div>
          )}
          {receiveStep === "network" && (
            <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4" onClick={() => setReceiveStep("start")}>
              <div className="bg-white rounded-3xl p-8 max-w-md w-full" onClick={e => e.stopPropagation()}>
                <h3 className="text-xl font-bold mb-6">Select Network</h3>
                <button onClick={() => setReceiveStep("qr")} className="w-full p-4 bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-2xl font-medium">
                  {selectedCurrency === "BCH" ? "Bitcoin Cash Network" : "Default Network"}
                </button>
                <button onClick={() => setReceiveStep("start")} className="w-full mt-4 py-3 text-gray-600">Back</button>
              </div>
            </div>
          )}
          {receiveStep === "qr" && (
            <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4" onClick={() => setReceiveStep("start")}>
              <div className="bg-white rounded-3xl p-8 max-w-md w-full text-center" onClick={e => e.stopPropagation()}>
                <h3 className="text-xl font-bold mb-6">Receive {selectedCurrency}</h3>
                <div className="bg-gray-100 p-8 rounded-2xl inline-block">
                  <QRCodeSVG value={walletAddress} size={200} level="H" />
                </div>
                <code className="block mt-6 text-xs break-all bg-gray-100 p-4 rounded-lg">{walletAddress}</code>
                <p className="mt-6 text-sm font-medium text-orange-600">Minimum Receive 0.000018 {selectedCurrency}</p>
                <p className="mt-3 text-sm text-red-600 font-semibold">Send only {selectedCurrency} to this address.</p>
                <button onClick={() => setReceiveStep("start")} className="mt-8 w-full py-4 bg-gray-200 rounded-2xl font-medium">Close</button>
              </div>
            </div>
          )}
        </>
      )}
                {/* Notification Modal */}
{showNotifications && (
  <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-[999] flex justify-center items-center p-4">
    <div className="bg-white rounded-3xl shadow-2xl max-w-xl w-full relative">

      {/* Header */}
      <div className="flex justify-between items-center px-6 py-4 border-b border-gray-100">
        <h2 className="text-lg font-semibold text-gray-900">Notifications</h2>

        <button
          onClick={() => setShowNotifications(false)}
          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Body */}
      <div className="flex flex-col items-center justify-center py-16 text-gray-400 select-none">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-16 h-16 mb-2"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M3 7l9-4 9 4-9 4-9-4zm0 6l9 4 9-4M3 13v6l9 4 9-4v-6"
          />
        </svg>
        <p className="text-sm font-medium text-gray-500">No Data</p>
      </div>

      {/* Footer */}
      <div className="border-t border-gray-100 py-3 text-center">
        <button className="text-blue-600 font-medium hover:underline">
          View All
        </button>
      </div>
    </div>
  </div>
)}
{/* Language Modal */}
{showLanguageModal && (
  <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-[999] flex justify-center items-center p-4">
    <div className="bg-white rounded-3xl shadow-2xl max-w-sm w-full relative">

      {/* Header */}
      <div className="flex justify-between items-center px-6 py-4 border-b border-gray-100">
        <h2 className="text-lg font-semibold text-gray-900">Select Language</h2>

        <button
          onClick={() => setShowLanguageModal(false)}
          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100"
        >
          ✕
        </button>
      </div>

      {/* Language List */}
      <div className="py-4 px-6 space-y-3">
        
        {/* Language Option */}
        {["English", "Hindi", "Spanish", "French", "German", "Chinese"].map((lang) => (
          <button
            key={lang}
            onClick={() => {
              setSelectedLanguage(lang);
              setShowLanguageModal(false);
            }}
            className={`w-full text-left px-4 py-3 rounded-xl border transition ${
              selectedLanguage === lang
                ? "border-blue-500 bg-blue-50 text-blue-700"
                : "border-gray-200 hover:bg-gray-100 text-gray-700"
            }`}
          >
            {lang}
          </button>
        ))}

      </div>
    </div>
  </div>
)}
    </div>
  );
};

export default Dashboard;