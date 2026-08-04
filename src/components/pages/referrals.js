'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from 'react';
import { Copy, Plus, Filter } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
export default function ReferralsPage() {
    const [copiedCode, setCopiedCode] = useState(false);
    const [copiedLink, setCopiedLink] = useState(false);
    const referralCode = '65189291';
    const referralLink = `https://firsthash.in/?ref=${referralCode}`;
    const handleCopy = (text, type) => {
        navigator.clipboard.writeText(text);
        if (type === 'code')
            setCopiedCode(true);
        if (type === 'link')
            setCopiedLink(true);
        setTimeout(() => {
            if (type === 'code')
                setCopiedCode(false);
            if (type === 'link')
                setCopiedLink(false);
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
    return (_jsx(_Fragment, { children: _jsx("div", { className: "min-h-screen bg-slate-50", children: _jsxs("div", { className: "max-w-7xl mx-auto p-6", children: [_jsxs("div", { className: "flex justify-between items-center mb-8", children: [_jsxs("div", { children: [_jsx("h1", { className: "text-3xl font-bold text-slate-900", children: "Referrals" }), _jsx("p", { className: "text-slate-600", children: "Invite friends and earn" })] }), _jsxs("div", { className: "flex items-center gap-4", children: [_jsx("span", { className: "text-sm font-medium", children: "En" }), _jsx("button", { className: "p-2 rounded-lg hover:bg-slate-200", children: _jsx("svg", { className: "w-5 h-5", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: _jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" }) }) }), _jsx("button", { className: "p-2 rounded-lg hover:bg-slate-200", children: _jsx("svg", { className: "w-5 h-5", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: _jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" }) }) })] })] }), _jsx("div", { className: "bg-white rounded-2xl shadow-sm p-8 mb-8", children: _jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-8", children: [_jsxs("div", { className: "lg:col-span-2 flex items-center gap-8", children: [_jsxs("div", { className: "relative", children: [_jsx("div", { className: "w-20 h-20 bg-indigo-600 rounded-full" }), _jsx("div", { className: "absolute top-3 left-4 w-12 h-12 bg-indigo-300 rounded-full" })] }), _jsxs("div", { children: [_jsx("h2", { className: "text-3xl font-bold mb-2", children: "Refer Friends, Earn Crypto Together" }), _jsx("p", { className: "text-slate-600 mb-6", children: "Share up to 30% of referrals transactions fee" }), _jsxs("div", { className: "flex gap-6", children: [_jsxs("div", { className: "bg-slate-50 rounded-xl px-8 py-4 text-center", children: [_jsx("div", { className: "text-4xl font-bold", children: "0" }), _jsx("p", { className: "text-sm text-slate-600", children: "All Referrals" })] }), _jsxs("div", { className: "bg-slate-50 rounded-xl px-8 py-4 text-center", children: [_jsx("div", { className: "text-4xl font-bold", children: "0" }), _jsx("p", { className: "text-sm text-slate-600", children: "Today New Referrals" })] })] })] })] }), _jsxs("div", { className: "bg-slate-50 rounded-2xl p-6", children: [_jsx("h3", { className: "text-center font-semibold mb-6", children: "Default Referral" }), _jsxs("div", { className: "flex justify-center gap-12 mb-8", children: [_jsxs("div", { className: "text-center", children: [_jsx("div", { className: "text-5xl font-bold text-indigo-600", children: "30%" }), _jsx("p", { className: "text-sm text-slate-600", children: "You receive" })] }), _jsxs("div", { className: "text-center", children: [_jsx("div", { className: "text-5xl font-bold", children: "0%" }), _jsx("p", { className: "text-sm text-slate-600", children: "Friend receive" })] })] }), _jsxs("div", { className: "space-y-4", children: [_jsxs("div", { children: [_jsx("p", { className: "font-medium mb-2", children: "INVITE CODE" }), _jsxs("div", { className: "bg-slate-100 rounded-lg px-4 py-3 flex justify-between items-center", children: [_jsx("code", { className: "font-mono", children: referralCode }), _jsxs("button", { onClick: () => handleCopy(referralCode, 'code'), className: "text-slate-500 hover:text-slate-700", children: [_jsx(Copy, { size: 20 }), copiedCode && _jsx("span", { className: "text-xs text-green-600 ml-1", children: "Copied!" })] })] })] }), _jsxs("div", { children: [_jsx("p", { className: "font-medium mb-2", children: "INVITE LINK" }), _jsxs("div", { className: "bg-slate-100 rounded-lg px-4 py-3 flex justify-between items-center", children: [_jsx("span", { className: "text-sm truncate", children: referralLink }), _jsxs("button", { onClick: () => handleCopy(referralLink, 'link'), className: "text-slate-500 hover:text-slate-700", children: [_jsx(Copy, { size: 20 }), copiedLink && _jsx("span", { className: "text-xs text-green-600 ml-1", children: "Copied!" })] })] })] })] })] })] }) }), _jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8", children: [_jsxs("div", { className: "bg-white rounded-2xl shadow-sm p-6", children: [_jsx("h3", { className: "font-semibold mb-1", children: "Referrals List" }), _jsx("p", { className: "text-sm text-slate-600 mb-6", children: "Referrals List with Details" }), _jsxs("div", { className: "flex flex-col items-center justify-center py-20 text-slate-400", children: [_jsx("div", { className: "bg-slate-200 border-2 border-dashed rounded-xl w-16 h-16 mb-4" }), _jsx("p", { className: "text-lg", children: "No Data" })] })] }), _jsxs("div", { className: "bg-white rounded-2xl shadow-sm p-6", children: [_jsx("h3", { className: "font-semibold mb-1", children: "Commissions List" }), _jsx("p", { className: "text-sm text-slate-600 mb-6", children: "Commissions List with Details" }), _jsxs("div", { className: "flex flex-col items-center justify-center py-20 text-slate-400", children: [_jsx("div", { className: "bg-slate-200 border-2 border-dashed rounded-xl w-16 h-16 mb-4" }), _jsx("p", { className: "text-lg", children: "No Data" })] })] })] }), _jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8", children: [_jsxs("div", { className: "bg-white rounded-2xl shadow-sm p-6", children: [_jsxs("div", { className: "flex justify-between items-center mb-6", children: [_jsxs("div", { children: [_jsx("h3", { className: "font-semibold", children: "Earned Referral Commission" }), _jsx("p", { className: "text-sm text-slate-600", children: "Your Lifetime Earned Referral Commission" })] }), _jsx("button", { className: "p-2 hover:bg-slate-100 rounded-lg", children: _jsx(Filter, { size: 20 }) })] }), _jsx("div", { className: "space-y-4", children: earnedCrypto.map((crypto) => (_jsxs("div", { className: "flex items-center gap-4", children: [_jsx("div", { className: "w-10 h-10 bg-slate-200 rounded-full" }), _jsx("div", { className: "flex-1", children: _jsx("p", { className: "font-medium", children: crypto.name }) }), _jsxs("p", { className: "font-mono", children: [crypto.amount, " ", crypto.symbol] })] }, crypto.symbol))) })] }), _jsxs("div", { className: "space-y-8", children: [_jsxs("div", { className: "bg-white rounded-2xl shadow-sm p-6", children: [_jsxs("div", { className: "flex justify-between items-center mb-6", children: [_jsxs("div", { children: [_jsx("h3", { className: "font-semibold", children: "Referrals Statistics" }), _jsx("p", { className: "text-sm text-slate-600", children: "Last 14 Days New Referrals" })] }), _jsx("button", { className: "p-2 hover:bg-slate-100 rounded-lg", children: _jsx(Filter, { size: 20 }) })] }), _jsx(ResponsiveContainer, { width: "100%", height: 200, children: _jsxs(LineChart, { data: referralsData, children: [_jsx(CartesianGrid, { strokeDasharray: "3 3" }), _jsx(XAxis, { dataKey: "date" }), _jsx(YAxis, {}), _jsx(Tooltip, {}), _jsx(Line, { type: "monotone", dataKey: "referrals", stroke: "#6366f1", strokeWidth: 2 })] }) })] }), _jsxs("div", { className: "bg-white rounded-2xl shadow-sm p-6", children: [_jsxs("div", { className: "flex justify-between items-center mb-6", children: [_jsxs("div", { children: [_jsx("h3", { className: "font-semibold", children: "Referral Commission Statistics" }), _jsx("p", { className: "text-sm text-slate-600", children: "Last 14 Days New Referral Commissions" })] }), _jsx("button", { className: "p-2 hover:bg-slate-100 rounded-lg", children: _jsx(Filter, { size: 20 }) })] }), _jsx(ResponsiveContainer, { width: "100%", height: 200, children: _jsxs(LineChart, { data: commissionData, children: [_jsx(CartesianGrid, { strokeDasharray: "3 3" }), _jsx(XAxis, { dataKey: "date" }), _jsx(YAxis, {}), _jsx(Tooltip, {}), _jsx(Line, { type: "monotone", dataKey: "amount", stroke: "#10b981", strokeWidth: 2 })] }) })] })] })] }), _jsxs("div", { className: "bg-white rounded-2xl shadow-sm p-6", children: [_jsxs("div", { className: "flex justify-between items-center mb-6", children: [_jsxs("div", { children: [_jsx("h3", { className: "font-semibold", children: "Referral Links" }), _jsx("p", { className: "text-sm text-slate-600", children: "Remaining number of promotional links to be created: 19" })] }), _jsxs("button", { className: "bg-indigo-600 text-white px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-indigo-700", children: [_jsx(Plus, { size: 20 }), "Add Referral Link"] })] }), _jsx("div", { className: "overflow-x-auto", children: _jsxs("table", { className: "w-full", children: [_jsx("thead", { children: _jsxs("tr", { className: "border-b", children: [_jsx("th", { className: "text-left py-3 px-4", children: "NAME" }), _jsx("th", { className: "text-left py-3 px-4", children: "YOUR RECEIVE / FRIEND RECEIVE" }), _jsx("th", { className: "text-left py-3 px-4", children: "INVITE CODE" }), _jsx("th", { className: "text-left py-3 px-4", children: "INVITE LINK" }), _jsx("th", { className: "text-left py-3 px-4", children: "FRIENDS" }), _jsx("th", { className: "text-left py-3 px-4", children: "CREATED DATE" })] }) }), _jsx("tbody", { children: _jsxs("tr", { className: "border-b", children: [_jsx("td", { className: "py-4 px-4", children: "default" }), _jsx("td", { className: "py-4 px-4", children: "30% / 0%" }), _jsx("td", { className: "py-4 px-4", children: _jsxs("div", { className: "flex items-center gap-2", children: [_jsx("code", { className: "font-mono", children: "65189291" }), _jsx("button", { onClick: () => handleCopy(referralCode, 'code'), children: _jsx(Copy, { size: 16, className: "text-slate-500" }) })] }) }), _jsx("td", { className: "py-4 px-4", children: _jsxs("div", { className: "flex items-center gap-2", children: [_jsx("span", { className: "text-sm truncate max-w-xs", children: referralLink }), _jsx("button", { onClick: () => handleCopy(referralLink, 'link'), children: _jsx(Copy, { size: 16, className: "text-slate-500" }) })] }) }), _jsx("td", { className: "py-4 px-4", children: "0" }), _jsx("td", { className: "py-4 px-4", children: "Nov 20, 2025, 11:33" })] }) })] }) })] })] }) }) }));
}
