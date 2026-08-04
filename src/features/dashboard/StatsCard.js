import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// src/features/dashboard/StatsCard.tsx
export const StatsCard = ({ title, value, change }) => (_jsxs("div", { className: "bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition", children: [_jsx("p", { className: "text-sm text-gray-600", children: title }), _jsx("p", { className: "text-2xl font-bold text-gray-900 mt-2", children: value }), change && (_jsxs("p", { className: `text-sm mt-2 ${change.startsWith('-') ? 'text-red-600' : 'text-green-600'}`, children: [change, " from last month"] }))] }));
