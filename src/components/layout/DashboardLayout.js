import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import Sidebar from "../../components/layout/Sidebar";
import Dashboard from "../../features/dashboard/Dashboard";
const DashboardLayout = () => {
    // ✅ Default page should match sidebar item id
    const [currentPage, setCurrentPage] = useState("dashboard");
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const renderPage = () => {
        switch (currentPage) {
            case "dashboard":
                return _jsx(Dashboard, {});
            default:
                return _jsx(Dashboard, {});
        }
    };
    return (_jsxs("div", { className: "flex h-screen bg-gray-50", children: [_jsx(Sidebar, { currentPage: currentPage, setCurrentPage: setCurrentPage, sidebarOpen: sidebarOpen }), _jsx("div", { className: "flex-1 overflow-y-auto", children: _jsx("div", { className: "p-8", children: renderPage() }) })] }));
};
export default DashboardLayout;
