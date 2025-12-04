// src/features/payment-link/PaymentLink.tsx
import React, { useState } from "react";

const PaymentLink: React.FC = () => {
  // === COINS ARRAY — MUST BE AT THE TOP ===
  const coins = [
    { symbol: "BTC", name: "Bitcoin (BTC)", icon: "₿", color: "from-orange-400 to-orange-600" },
    { symbol: "ETH", name: "Ethereum (ETH)", icon: "Ξ", color: "from-blue-500 to-blue-700" },
    { symbol: "USDT", name: "Tether (USDT)", icon: "₮", color: "from-green-400 to-green-600" },
    { symbol: "USDC", name: "USD Coin (USDC)", icon: "$", color: "from-blue-400 to-blue-600" },
    { symbol: "BNB", name: "BNB (BNB)", icon: "BNB", color: "from-yellow-400 to-yellow-600" },
    { symbol: "XMR", name: "Monero (XMR)", icon: "M", color: "from-orange-500 to-red-600" },
    { symbol: "DOGS", name: "Dogs (DOGS)", icon: "Dog", color: "from-gray-700 to-black" },
    { symbol: "BUSD", name: "Binance USD (BUSD)", icon: "B", color: "from-yellow-500 to-yellow-700" },
  ];

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [activeTab, setActiveTab] = useState<"links" | "payments">("links");
  // Required States
const [tab, setTab] = useState<"fiat" | "crypto">("crypto");
const [open, setOpen] = useState(false);
const [search, setSearch] = useState("");
const [selected, setSelected] = useState("Bitcoin (BTC)");

  // Form States
  const [linkName, setLinkName] = useState("Deepakshi");
  const [amount, setAmount] = useState("3500");
  const [currency, setCurrency] = useState("USD");
  const [searchCoin, setSearchCoin] = useState("");
  const [currencyType, setCurrencyType] = useState<"fiat" | "crypto">("fiat");

  const [selectedCoins, setSelectedCoins] = useState<string[]>(
    coins.map(c => c.symbol) // All selected by default
  );

  const generatedLinks = [
    {
      id: 1,
      name: "Deepakshi",
      amount: "0.1 USD",
      link: "pay.firsthash.com",
      createdAt: "Nov 27, 2025",
    },
    // Add more if needed
  ];

  // Filter Modal States
  const [filterSearch, setFilterSearch] = useState("");
  const [filterTime, setFilterTime] = useState("Last 14 days");
  const [selectedFilterCoins, setSelectedFilterCoins] = useState<string[]>(
    coins.map(c => c.symbol)
  );

  // Filtered lists
  const filteredCoins = coins.filter(c =>
    c.name.toLowerCase().includes(searchCoin.toLowerCase()) ||
    c.symbol.toLowerCase().includes(searchCoin.toLowerCase())
  );

  const filteredFilterCoins = coins.filter(c =>
    c.name.toLowerCase().includes(filterSearch.toLowerCase()) ||
    c.symbol.toLowerCase().includes(filterSearch.toLowerCase())
  );

  const handleGenerate = () => {
    setShowCreateModal(false);
    setShowSuccessModal(true);
  };

  const copyLink = () => {
    navigator.clipboard.writeText("pay.firsthash.com/1701288");
    alert("Link copied!");
  };

  const chartData = {
    dates: ["10 Nov", "11 Nov", "12 Nov", "13 Nov", "14 Nov", "15 Nov", "16 Nov", "17 Nov", "18 Nov", "19 Nov", "20 Nov", "21 Nov", "22 Nov", "23 Nov", "24 Nov"],
    revenues: [0.4, 0.8, 1.2, 1.6, 1.8, 2.0, 1.8, 1.44, 1.0, 0.8, 1.2, 1.6, 1.8, 1.4, 1.6]
  };

  const fiatList: CurrencyItem[] = [
    { name: "United States Dollar (USD)", code: "USD", icon: "https://flagcdn.com/us.svg" },
    { name: "Armenian Dram (AMD)", code: "AMD", icon: "https://flagcdn.com/am.svg" },
    { name: "Australian Dollar (AUD)", code: "AUD", icon: "https://flagcdn.com/au.svg" },
    { name: "Azerbaijani Manat (AZN)", code: "AZN", icon: "https://flagcdn.com/az.svg" },
    { name: "Brazilian Real (BRL)", code: "BRL", icon: "https://flagcdn.com/br.svg" },
    { name: "Canadian Dollar (CAD)", code: "CAD", icon: "https://flagcdn.com/ca.svg" },
    { name: "Swiss Franc (CHF)", code: "CHF", icon: "https://flagcdn.com/ch.svg" },
    { name: "Chinese Yuan (Offshore) (CNH)", code: "CNH", icon: "https://flagcdn.com/cn.svg" },
    { name: "Chinese Yuan (CNY)", code: "CNY", icon: "https://flagcdn.com/cn.svg" },
    { name: "Czech Republic Koruna (CZK)", code: "CZK", icon: "https://flagcdn.com/cz.svg" },
    { name: "Danish Krone (DKK)", code: "DKK", icon: "https://flagcdn.com/dk.svg" },
    { name: "Euro (EUR)", code: "EUR", icon: "https://flagcdn.com/eu.svg" },
    { name: "British Pound Sterling (GBP)", code: "GBP", icon: "https://flagcdn.com/gb.svg" },
    { name: "Ghanaian Cedi (GHS)", code: "GHS", icon: "https://flagcdn.com/gh.svg" },
    { name: "Hong Kong Dollar (HKD)", code: "HKD", icon: "https://flagcdn.com/hk.svg" },
    { name: "Hungarian Forint (HUF)", code: "HUF", icon: "https://flagcdn.com/hu.svg" },
    { name: "Indonesian Rupiah (IDR)", code: "IDR", icon: "https://flagcdn.com/id.svg" },
    { name: "Israeli New Sheqel (ILS)", code: "ILS", icon: "https://flagcdn.com/il.svg" },
    { name: "Indian Rupee (INR)", code: "INR", icon: "https://flagcdn.com/in.svg" },
    { name: "Icelandic Króna (ISK)", code: "ISK", icon: "https://flagcdn.com/is.svg" },
    { name: "Japanese Yen (JPY)", code: "JPY", icon: "https://flagcdn.com/jp.svg" },
    { name: "South Korean Won (KRW)", code: "KRW", icon: "https://flagcdn.com/kr.svg" },
    { name: "Kazakhstani Tenge (KZT)", code: "KZT", icon: "https://flagcdn.com/kz.svg" },
    { name: "Mexican Peso (MXN)", code: "MXN", icon: "https://flagcdn.com/mx.svg" },
    { name: "Malaysian Ringgit (MYR)", code: "MYR", icon: "https://flagcdn.com/my.svg" },
    { name: "Norwegian Krone (NOK)", code: "NOK", icon: "https://flagcdn.com/no.svg" },
    { name: "New Zealand Dollar (NZD)", code: "NZD", icon: "https://flagcdn.com/nz.svg" },
    { name: "Philippine Peso (PHP)", code: "PHP", icon: "https://flagcdn.com/ph.svg" },
    { name: "Pakistani Rupee (PKR)", code: "PKR", icon: "https://flagcdn.com/pk.svg" },
    { name: "Polish Zloty (PLN)", code: "PLN", icon: "https://flagcdn.com/pl.svg" },
    { name: "Russian Ruble (RUB)", code: "RUB", icon: "https://flagcdn.com/ru.svg" },
    { name: "Swedish Krona (SEK)", code: "SEK", icon: "https://flagcdn.com/se.svg" },
    { name: "Singapore Dollar (SGD)", code: "SGD", icon: "https://flagcdn.com/sg.svg" },
    { name: "Thai Baht (THB)", code: "THB", icon: "https://flagcdn.com/th.svg" },
    { name: "Turkmenistani Manat (TMT)", code: "TMT", icon: "https://flagcdn.com/tm.svg" },
    { name: "Turkish Lira (TRY)", code: "TRY", icon: "https://flagcdn.com/tr.svg" },
    { name: "Ukrainian Hryvnia (UAH)", code: "UAH", icon: "https://flagcdn.com/ua.svg" },
    { name: "Uzbekistan Som (UZS)", code: "UZS", icon: "https://flagcdn.com/uz.svg" },
    { name: "Vietnamese Dong (VND)", code: "VND", icon: "https://flagcdn.com/vn.svg" },
    { name: "South African Rand (ZAR)", code: "ZAR", icon: "https://flagcdn.com/za.svg" },
  ];
  
  const cryptoList: CurrencyItem[] = [
    { name: "Bitcoin (BTC)", code: "BTC", icon: "https://cryptologos.cc/logos/bitcoin-btc-logo.png" },
    { name: "Ethereum (ETH)", code: "ETH", icon: "https://cryptologos.cc/logos/ethereum-eth-logo.png" },
    { name: "Tether (USDT)", code: "USDT", icon: "https://cryptologos.cc/logos/tether-usdt-logo.png" },
    { name: "USD Coin (USDC)", code: "USDC", icon: "https://cryptologos.cc/logos/usd-coin-usdc-logo.png" },
    { name: "BNB (BNB)", code: "BNB", icon: "https://cryptologos.cc/logos/bnb-bnb-logo.png" },
    { name: "Dogecoin (DOGE)", code: "DOGE", icon: "https://cryptologos.cc/logos/dogecoin-doge-logo.png" },
    { name: "Polygon (POL)", code: "POL", icon: "https://cryptologos.cc/logos/polygon-matic-logo.png" },
    { name: "Litecoin (LTC)", code: "LTC", icon: "https://cryptologos.cc/logos/litecoin-ltc-logo.png" },
    { name: "Solana (SOL)", code: "SOL", icon: "https://cryptologos.cc/logos/solana-sol-logo.png" },
    { name: "TRON (TRX)", code: "TRX", icon: "https://cryptologos.cc/logos/tron-trx-logo.png" },
    { name: "Shiba Inu (SHIB)", code: "SHIB", icon: "https://cryptologos.cc/logos/shiba-inu-shib-logo.png" },
    { name: "Toncoin (TON)", code: "TON", icon: "https://cryptologos.cc/logos/toncoin-ton-logo.png" },
    { name: "Monero (XMR)", code: "XMR", icon: "https://cryptologos.cc/logos/monero-xmr-logo.png" },
    { name: "Dai (DAI)", code: "DAI", icon: "https://cryptologos.cc/logos/dai-dai-logo.png" },
    { name: "Bitcoin Cash (BCH)", code: "BCH", icon: "https://cryptologos.cc/logos/bitcoin-cash-bch-logo.png" },
    { name: "Notcoin (NOT)", code: "NOT", icon: "https://cryptologos.cc/logos/notcoin-not-logo.png" },
    { name: "Dogs (DOGS)", code: "DOGS", icon: "https://cryptologos.cc/logos/dogs-dogs-logo.png" },
    { name: "XRP (XRP)", code: "XRP", icon: "https://cryptologos.cc/logos/xrp-xrp-logo.png" },
  ];
  
  type CurrencyItem = {
    name: string;
    code: string;
    icon: string;
  };

  const filteredList: CurrencyItem[] = (tab === "crypto" ? cryptoList : fiatList).filter(
    (item: CurrencyItem) =>
      item.name.toLowerCase().includes(search.toLowerCase())
  );
  

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Payment Link</h1>
              <p className="text-sm text-gray-500">Generate invoice without coding</p>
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
            {/* LEFT CARD: Summary + Statistics */}
            <div className="lg:col-span-8">
              <div className="bg-white rounded-3xl shadow-sm border border-gray-200 p-8">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Payment Link Summary</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Revenue Boxes */}
                  <div className="space-y-1">
                    {["Today revenue", "This week revenue", "This month revenue", "All time revenue"].map((label) => (
                      <div key={label} 
                      className="bg-gray-50 rounded-2xl p-3 w-40 h-20 flex flex-col items-center justify-center 
                                 hover:bg-gray-100 transition">
                   <div className="text-2xl font-bold text-gray-900">$0</div>
                   <div className="text-[14px] text-gray-500 mt-1">{label}</div>
                 </div>
                 
                    ))}
                  </div>

              {/* ===================📊 STATISTICS SECTION (Now Wider) =================== */}
    <div className="lg:col-span-2 bg-white rounded-2xl p-5 shadow-sm ml-60 mt-[-420px]">

{/* Header + Filter Button */}
<div className="flex items-center justify-between mb-4 ">
  <div>
    <h3 className="text-xl font-bold text-gray-900">Statistics</h3>
    <p className="text-xs text-gray-500">Last 14 days Revenue Statistics</p>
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

{/* ================= CHART AREA ================ */}
<div className="relative h-72">   
  
  {/* Y Axis Values */}
  <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between py-2 pr-4 text-xs text-gray-500 font-medium">
    {["$2", "$1.8", "$1.6", "$1.4", "$1.2", "$1", "$0.8", "$0.6", "$0.4", "$0.2", "$0"].map((val) => (
      <span key={val}>{val}</span>
    ))}
  </div>

  {/* Chart Layer */}
  <div className="ml-14 h-full relative">

    {/* Grid Lines */}
    {Array.from({ length: 11 }).map((_, i) => (
      <div
        key={i}
        className="absolute inset-x-0 border-t border-gray-200 border-dashed"
        style={{ top: `${i * 10}%` }}
      />
    ))}

    {/* X Axis Dates */}
    <div className="absolute bottom-0 left-0 right-0 h-16 flex justify-between items-end px-2">
      {chartData.dates.map((date, i) => {
        const percent = (i / (chartData.dates.length - 1)) * 100;
        return (
          <span
            key={date}
            className="absolute text-[10px] text-gray-500 whitespace-nowrap transform -rotate-45 origin-bottom-left"
            style={{ left: `${percent}%`, transform: "translateX(-50%) rotate(-45deg)" }}
          >
            {date}
          </span>
        );
      })}
    </div>

    {/* Actual Chart */}
    <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
      <defs>
        <linearGradient id="grad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.3} />
          <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} />
        </linearGradient>
      </defs>

      {/* Filled Area */}
      <polygon
        fill="url(#grad)"
        points={`0,100 ${chartData.revenues
          .map((v, i) => `${(i / (chartData.revenues.length - 1)) * 100},${100 - (v / 2) * 100}`)
          .join(" ")} 100,100`}
      />

      {/* Graph Line */}
      <polyline
        fill="none"
        stroke="#8b5cf6"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={chartData.revenues
          .map((v, i) => `${(i / (chartData.revenues.length - 1)) * 100},${100 - (v / 2) * 100}`)
          .join(" ")}
      />
    </svg>
  </div>
</div>
</div>
</div>
</div>
</div>

            {/* RIGHT: Generate Payment Link Form */}
            <div className="lg:col-span-4">
              <div className="bg-white rounded-3xl shadow-lg border border-gray-200 p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Generate Payment Link</h2>
                <p className="text-gray-500 mb-8">Fill the form and get your Payment link</p>

                {/* Form Fields */}
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-3">Name</label>
                    <input
                      type="text"
                      value={linkName}
                      onChange={(e) => setLinkName(e.target.value)}
                      placeholder="Name [3-30 Characters]"
                      className="w-full px-5 py-4 bg-gray-50 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-blue-500 transition"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider mb-3">Invoice Amount</label>
                      <input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="Min: 0.1 USD"
                        className="w-full px-5 py-4 bg-gray-50 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-blue-500 transition"
                      />
                    </div>
                    <div className="relative">
      
      {/* Input Field Display */}
      <div
        onClick={() => setOpen(!open)}
        className="border px-4 py-3 rounded-xl cursor-pointer bg-white flex justify-between items-center mt-[35px] h-15"
      >
        <span>{selected}</span>
        <span>▼</span>
      </div>

      {/* Dropdown Popup */}
      {open && (
        <div className="absolute top-full mt-2 w-72 bg-white shadow-xl rounded-2xl p-3 z-50 ml-[-150px]">

          {/* Tabs */}
          <div className="flex gap-2 mb-3 ">
            <button
              onClick={() => setTab("fiat")}
              className={`w-1/2 py-2 rounded-lg font-medium ${
                tab === "fiat" ? "bg-gray-200" : "text-gray-500"
              }`}
            >
              Fiat
            </button>
            <button
              onClick={() => setTab("crypto")}
              className={`w-1/2 py-2 rounded-lg font-medium ${
                tab === "crypto" ? "bg-gray-200" : "text-gray-500"
              }`}
            >
              Crypto
            </button>
          </div>

          {/* Search */}
          <div className="flex items-center gap-2 bg-gray-100 rounded-lg px-3 py-2 mb-2">
            <span>🔍</span>
            <input
              type="text"
              placeholder="Search"
              className="w-full bg-transparent outline-none text-sm"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Currency List */}
          <div className="max-h-56 overflow-y-auto space-y-2">

            {filteredList.map((item) => (
              <div
                key={item.name}
                onClick={() => {
                  setSelected(item.name);
                  setOpen(false);
                }}
                className="flex items-center justify-between px-2 py-2 hover:bg-gray-100 rounded-lg cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <img src={item.icon} className="w-6 h-6 rounded-full" />
                  <span>{item.name}</span>
                </div>

                {/* Selected Tick */}
                {selected === item.name && <span className="text-blue-500 font-bold">✔</span>}
              </div>
            ))}

          </div>
        </div>
      )}
    </div>
    </div>
     <div>
                    <div className="flex items-center justify-between mb-4">
                      <label className="text-sm font-bold text-gray-700 uppercase tracking-wider">Accepted Currencies</label>
                      <div className="flex gap-4 text-sm">
                        <button onClick={() => setSelectedCoins(coins.map(c => c.symbol))} className="text-blue-600 hover:underline">Select All</button>
                        <span className="text-gray-300">|</span>
                        <button onClick={() => setSelectedCoins([])} className="text-red-500 hover:underline">Deselect All</button>
                      </div>
                    </div>

                    <div className="relative mb-4">
                      <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                      <input
                        type="text"
                        placeholder="Search"
                        value={searchCoin}
                        onChange={(e) => setSearchCoin(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div className="max-h-64 overflow-y-auto space-y-3">
                      {filteredCoins.map((coin) => (
                        <label key={coin.symbol} className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 cursor-pointer transition">
                          <input
                            type="checkbox"
                            checked={selectedCoins.includes(coin.symbol)}
                            onChange={() => setSelectedCoins(prev =>
                              prev.includes(coin.symbol)
                                ? prev.filter(s => s !== coin.symbol)
                                : [...prev, coin.symbol]
                            )}
                            className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
                          />
                          <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${coin.color} flex items-center justify-center text-white font-bold text-lg shadow-md`}>
                            {coin.icon === "Dog" ? "D" : coin.icon}
                          </div>
                          <span className="text-sm font-medium text-gray-800">{coin.name}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => setShowCreateModal(true)}
                    disabled={!linkName || !amount || selectedCoins.length === 0}
                    className="w-full py-5 bg-black text-white text-lg font-bold rounded-full hover:bg-gray-900 transition disabled:opacity-50 disabled:cursor-not-allowed shadow-xl"
                  >
                    Generate Payment Link
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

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
                          {coin.icon === "Dog" ? "D" : coin.icon}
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

        {/* Success & Confirm Modals (you can keep your existing ones) */}
        {showSuccessModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-10 text-center">
              <div className="mx-auto w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-600 rounded-full flex items-center justify-center mb-8 animate-pulse">
                <svg className="w-14 h-14 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">Congratulations!</h2>
              <p className="text-gray-600 mb-8">Your payment link was generated successfully</p>
              <div className="bg-gray-100 rounded-2xl px-5 py-4 flex items-center justify-between mb-10">
                <span className="text-sm font-medium text-gray-700 truncate">pay.firsthash.com/1701288</span>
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

        {showCreateModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 text-center">
              <h3 className="text-2xl font-bold mb-4">Generate Payment Link?</h3>
              <p className="text-gray-600 mb-8">This will create a new payment link with your settings.</p>
              <div className="flex gap-4 justify-center">
                <button onClick={() => setShowCreateModal(false)} className="px-8 py-3 border border-gray-300 rounded-full font-medium hover:bg-gray-50 transition">
                  Cancel
                </button>
                <button onClick={handleGenerate} className="px-10 py-3 bg-black text-white rounded-full font-medium hover:bg-gray-800 transition">
                  Generate
                </button>
              </div>
            </div>
          </div>
        )}
       <div className="p-6 max-w-3xl mx-auto space-y-5 ml-[10px] mt-[-380px]">

          {/* Tabs */}
          <div className="flex gap-8 border-b border-gray-200">
            <button
              onClick={() => setActiveTab("links")}
              className={`pb-4 px-1 text-lg font-medium transition ${
                activeTab === "links"
                  ? "text-black border-b-2 border-black"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Payment Link List
            </button>
            <button
              onClick={() => setActiveTab("payments")}
              className={`pb-4 px-1 text-lg font-medium transition ${
                activeTab === "payments"
                  ? "text-black border-b-2 border-black"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Payment Links Payments
            </button>
          </div>

          {/* === SECTION 1: Payment Link List === */}
          {activeTab === "links" && (
            <div className="bg-white rounded-3xl shadow-sm border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">Payment Link List</h2>
                    <p className="text-sm text-gray-500">Your Generated Payment Links</p>
                  </div>
                  <div className="flex gap-3">
                    <div className="relative">
                      <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                      <input
                        type="text"
                        placeholder="Search"
                        className="pl-10 pr-4 py-3 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full sm:w-64"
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
                          <button className="p-1 hover:bg-gray-200 rounded">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                            </svg>
                          </button>
                          <button className="p-1 hover:bg-gray-200 rounded">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                            </svg>
                          </button>
                          <button className="p-1 hover:bg-gray-200 rounded">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      </div>
                      <div className="col-span-2 text-right text-sm text-gray-500">{link.createdAt}</div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-16 text-gray-500">
                    <p>No payment links generated yet.</p>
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
                  <option>20 / page</option>
                  <option>50 / page</option>
                </select>
              </div>
            </div>
          )}

          {/* === SECTION 2: Payment Links Payments === */}
          {activeTab === "payments" && (
            <div className="bg-white rounded-3xl shadow-sm border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">Payment Links Payments</h2>
                    <p className="text-sm text-gray-500">All payments received via your links</p>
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
                    <button className="px-4 py-3 bg-gray-100 rounded-xl text-sm font-medium hover:bg-gray-200 flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                      Filter
                    </button>
                  </div>
                </div>
              </div>

              {/* Table Header */}
              <div className="grid grid-cols-12 gap-4 px-6 py-4 text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-200">
                <div className="col-span-3">Name</div>
                <div className="col-span-3">Received Amount</div>
                <div className="col-span-4">Date & Time</div>
                <div className="col-span-2">Status</div>
              </div>

              {/* Empty State */}
              <div className="text-center py-20">
                <div className="inline-flex items-center justify-center w-24 h-24 bg-gray-100 rounded-full mb-6">
                  <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-4a2 2 0 00-2 2v2m-8-2h4a2 2 0 002-2v-2" />
                  </svg>
                </div>
                <p className="text-lg text-gray-600 font-medium">No Data</p>
                <p className="text-sm text-gray-500 mt-2">Payments received will appear here</p>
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
        </div>
      </div>
      
    </>
    
  );
};

export default PaymentLink;