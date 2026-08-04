import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { authApi } from "../../lib/api";
const Login = ({ setIsLoggedIn, onSwitchToRegister }) => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [rememberMe, setRememberMe] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);
    // ✅ Load remembered email on page load
    useEffect(() => {
        const savedEmail = localStorage.getItem("rememberedEmail");
        if (savedEmail) {
            setEmail(savedEmail);
            setRememberMe(true);
        }
    }, []);
    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setSuccess(null);
        // ✅ DEMO LOGIN (no backend call)
        if (email === "demo@dashboard.com" && password === "demo123") {
            const storage = rememberMe ? localStorage : sessionStorage;
            storage.setItem("token", "demo-token-123");
            if (rememberMe) {
                localStorage.setItem("rememberedEmail", email);
            }
            else {
                localStorage.removeItem("rememberedEmail");
            }
            setSuccess("✅ Demo login successful! Redirecting...");
            setTimeout(() => {
                setIsLoggedIn(true); // redirects to dashboard
            }, 800);
            setLoading(false);
            return;
        }
        // 🔐 REAL LOGIN (backend)
        try {
            const response = await authApi.login({ email, password });
            if (response.token) {
                const storage = rememberMe ? localStorage : sessionStorage;
                storage.setItem("token", response.token);
                setSuccess("✅ Login successful! Redirecting...");
                setTimeout(() => {
                    setIsLoggedIn(true);
                }, 1200);
            }
        }
        catch (err) {
            setError(err.message || "Invalid email or password");
        }
        finally {
            setLoading(false);
        }
    };
    return (_jsx("div", { className: "min-h-screen bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center p-4", children: _jsxs("div", { className: "bg-white rounded-3xl shadow-2xl p-10 max-w-md w-full", children: [_jsxs("div", { className: "text-center mb-8", children: [_jsx("h1", { className: "text-3xl font-bold text-gray-900", children: "Welcome Back" }), _jsx("p", { className: "text-gray-600 mt-2", children: "Login to your account" })] }), error && (_jsx("div", { className: "mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-xl text-center", children: error })), success && (_jsx("div", { className: "mb-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded-xl text-center", children: success })), _jsxs("form", { onSubmit: handleLogin, className: "space-y-5", children: [_jsx("input", { type: "email", placeholder: "Email Address", required: true, value: email, autoComplete: "email", onChange: (e) => setEmail(e.target.value), disabled: loading, className: "w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-purple-500 outline-none" }), _jsx("input", { type: "password", placeholder: "Password", required: true, value: password, autoComplete: "current-password", onChange: (e) => setPassword(e.target.value), disabled: loading, className: "w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-purple-500 outline-none" }), _jsxs("label", { className: "flex items-center text-sm text-gray-700", children: [_jsx("input", { type: "checkbox", checked: rememberMe, onChange: (e) => setRememberMe(e.target.checked), className: "mr-2 h-4 w-4 text-purple-600", disabled: loading }), "Remember me"] }), _jsx("button", { type: "submit", disabled: loading, className: "w-full py-4 bg-black text-white rounded-xl font-bold hover:bg-gray-900 disabled:opacity-70", children: loading ? "Signing in..." : "Login" })] }), onSwitchToRegister && (_jsx("div", { className: "mt-6 text-center", children: _jsxs("p", { className: "text-gray-600", children: ["Don\u2019t have an account?", " ", _jsx("button", { onClick: onSwitchToRegister, className: "text-purple-600 font-bold hover:underline", children: "Sign Up" })] }) }))] }) }));
};
export default Login;
