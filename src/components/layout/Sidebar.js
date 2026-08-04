import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// src/components/layout/Sidebar.tsx
import { useState } from "react";
import { Grid, CreditCard, Gift, Store, Wallet, Repeat, Users, Settings, Shield, LogOut, } from "lucide-react";
import MyLogo from "../../assets/images/logoWithName.svg";
export default function Sidebar({ currentPage, setCurrentPage, sidebarOpen, setSidebarOpen, onClose, }) {
    const [openSettings, setOpenSettings] = useState(false);
    const handleLogout = () => {
        localStorage.removeItem("token");
        window.location.reload();
    };
    const menuItems = [
        { id: "dashboard", label: "Dashboard", icon: _jsx(Grid, { className: "w-5 h-5" }) },
        { id: "paymentLink", label: "Payment Link", icon: _jsx(CreditCard, { className: "w-5 h-5" }) },
        { id: "donation", label: "Donation Service", icon: _jsx(Gift, { className: "w-5 h-5" }) },
        { id: "merchantService", label: "Merchant Service", icon: _jsx(Store, { className: "w-5 h-5" }) },
        { id: "payoutService", label: "Payout Service", icon: _jsx(Wallet, { className: "w-5 h-5" }) },
        { id: "swap", label: "Swap", icon: _jsx(Repeat, { className: "w-5 h-5" }), badge: "New" },
        { id: "referrals", label: "Referrals", icon: _jsx(Users, { className: "w-5 h-5" }) },
        { id: "accountSettings", label: "Account Settings", icon: _jsx(Settings, { className: "w-5 h-5" }) },
        { id: "security", label: "Profile & Security", icon: _jsx(Shield, { className: "w-5 h-5" }) },
    ];
    return (_jsxs("div", { className: "h-full w-72 bg-[#F8F9FB] rounded-r-3xl shadow-sm flex flex-col overflow-hidden border-r border-gray-200", children: [_jsx("div", { className: "p-6 flex items-center gap-3 border-b", children: _jsx("img", { src: MyLogo, className: "h-10", alt: "Logo" }) }), _jsx("div", { className: "flex-1 overflow-y-auto px-4 py-4 custom-scrollbar", children: menuItems.map((item) => (_jsxs("button", { onClick: () => setCurrentPage(item.id), className: `w-full flex items-center justify-between px-3 py-3 rounded-xl mb-1 transition ${currentPage === item.id
                        ? "bg-white text-blue-600 font-semibold shadow-sm"
                        : "text-gray-700 hover:bg-white"}`, children: [_jsxs("div", { className: "flex items-center gap-3", children: [_jsx("span", { className: `${currentPage === item.id ? "text-blue-600" : "text-gray-600"}`, children: item.icon }), _jsx("span", { children: item.label })] }), item.badge && (_jsx("span", { className: "bg-red-500 text-white text-xs px-2 py-0.5 rounded-md", children: item.badge }))] }, item.id))) }), _jsxs("div", { className: "p-4 border-t relative", children: [_jsxs("div", { className: "flex items-center justify-between", children: [_jsxs("div", { className: "flex items-center gap-3", children: [_jsx("div", { className: "w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center", children: _jsx("span", { className: "text-gray-700 font-bold text-sm", children: "\uD83D\uDC64" }) }), _jsx("div", { className: "text-sm font-medium text-gray-800", children: "deepakshi0201@gmail.com" })] }), _jsx("button", { onClick: () => setOpenSettings(!openSettings), children: _jsx(Settings, { className: "w-5 h-5 text-gray-600 hover:text-gray-900" }) })] }), openSettings && (_jsx("div", { className: "absolute right-4 bottom-16 bg-white border shadow-xl rounded-lg w-40 p-2 z-50", children: _jsxs("button", { onClick: handleLogout, className: "flex items-center gap-2 px-3 py-2 w-full text-left text-red-600 hover:bg-gray-100 rounded-lg", children: [_jsx(LogOut, { className: "w-4 h-4" }), " Logout"] }) }))] })] }));
}
