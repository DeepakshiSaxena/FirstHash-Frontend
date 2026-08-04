import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import Sidebar from "../../components/layout/Sidebar";
import Dashboard from "../../features/dashboard/Dashboard";
const DashboardLayout = () => {
    const [currentPage, setCurrentPage] = useState("Dashboard");
    const renderPage = () => {
        switch (currentPage) {
            case "Dashboard":
                return _jsx(Dashboard, {});
            default:
                return _jsx(Dashboard, {});
        }
    };
    return (_jsxs("div", { className: "flex h-screen", children: [_jsx(Sidebar, { currentPage: currentPage, setCurrentPage: setCurrentPage }), _jsx("main", { className: "flex-1 p-8 bg-gray-50 overflow-y-auto", children: renderPage() })] }));
};
export default DashboardLayout;
