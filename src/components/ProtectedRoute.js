import { jsx as _jsx, Fragment as _Fragment } from "react/jsx-runtime";
import { Navigate } from "react-router-dom";
const ProtectedRoute = ({ children }) => {
    const token = localStorage.getItem("token");
    // If no token → redirect to login
    if (!token) {
        return _jsx(Navigate, { to: "/login", replace: true });
    }
    // If token exists → show dashboard
    return _jsx(_Fragment, { children: children });
};
export default ProtectedRoute;
