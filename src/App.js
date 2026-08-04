import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// src/App.tsx
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
// Assets
import MyLogo from "./assets/images/myLogo.svg";
// Pages & Components
import Dashboard from "./features/dashboard/Dashboard";
import Login from "./features/auth/login";
import Register from "./features/auth/register";
import Sidebar from "./components/layout/Sidebar";
// Page Components
import PaymentLink from "./components/pages/paymentLink";
import DonationService from "./components/pages/donation";
import MerchantService from "./components/pages/merchantService";
import PayoutService from "./components/pages/payoutService";
import SwapPage from "./components/pages/swap";
import ReferralsPage from "./components/pages/referrals";
import AccountSettingsPage from "./components/pages/accountSettings";
export default function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [showRegister, setShowRegister] = useState(false);
    const [sidebarOpen, setSidebarOpen] = useState(false); // Mobile: closed by default
    const [currentPage, setCurrentPage] = useState("Dashboard");
    // Check for token on app load
    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
            setIsLoggedIn(true);
        }
    }, []);
    // Auto-close mobile sidebar when page changes
    useEffect(() => {
        if (sidebarOpen) {
            setSidebarOpen(false);
        }
    }, [currentPage]);
    // If not logged in → Show Login or Register
    if (!isLoggedIn) {
        return showRegister ? (_jsx(Register, { setIsLoggedIn: setIsLoggedIn, onSwitchToLogin: () => setShowRegister(false) })) : (_jsx(Login, { setIsLoggedIn: setIsLoggedIn, onSwitchToRegister: () => setShowRegister(true) }));
    }
    // Authenticated Layout
    return (_jsxs("div", { className: "flex h-screen bg-gray-50", children: [_jsx("div", { className: "hidden md:block", children: _jsx(Sidebar, { currentPage: currentPage, setCurrentPage: setCurrentPage }) }), sidebarOpen && (_jsxs("div", { className: "fixed inset-0 z-50 md:hidden", children: [_jsx("div", { className: "absolute inset-0 bg-black bg-opacity-60", onClick: () => setSidebarOpen(false) }), _jsxs("div", { className: "absolute left-0 top-0 h-full w-72 bg-[#F8F9FB] shadow-2xl overflow-y-auto", children: [_jsxs("div", { className: "p-6 border-b border-gray-200 flex items-center justify-between", children: [_jsx("img", { src: MyLogo, alt: "Logo", className: "h-10" }), _jsx("button", { onClick: () => setSidebarOpen(false), className: "p-2 hover:bg-gray-100 rounded-lg transition", children: _jsx(X, { className: "w-6 h-6 text-gray-600" }) })] }), _jsx(Sidebar, { currentPage: currentPage, setCurrentPage: setCurrentPage })] })] })), _jsxs("div", { className: "flex-1 flex flex-col overflow-hidden", children: [_jsxs("header", { className: "md:hidden bg-white shadow-sm border-b border-gray-200 px-6 py-4 flex items-center justify-between", children: [_jsx("button", { onClick: () => setSidebarOpen(true), className: "p-2 hover:bg-gray-100 rounded-lg transition", children: _jsx(Menu, { className: "w-6 h-6 text-gray-700" }) }), _jsx("img", { src: MyLogo, alt: "Logo", className: "h-8" }), _jsx("div", { className: "w-10" }), " "] }), _jsx("main", { className: "flex-1 overflow-y-auto bg-gray-50", children: _jsxs("div", { className: "max-w-7xl mx-auto w-full p-4 md:p-6 lg:p-8", children: [currentPage === "dashboard" && _jsx(Dashboard, {}), currentPage === "paymentLink" && _jsx(PaymentLink, {}), currentPage === "donation" && _jsx(DonationService, {}), currentPage === "merchantService" && _jsx(MerchantService, {}), currentPage === "payoutService" && _jsx(PayoutService, {}), currentPage === "swap" && _jsx(SwapPage, {}), currentPage === "referrals" && _jsx(ReferralsPage, {}), currentPage === "accountSettings" && _jsx(AccountSettingsPage, {})] }) })] })] }));
}
