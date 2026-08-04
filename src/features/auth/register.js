import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { authApi } from "../../lib/api";
const Register = ({ setIsLoggedIn, onSwitchToLogin }) => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [passwordConfirmation, setPasswordConfirmation] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);
    const passwordRequirements = "Password must be at least 8 characters long, include at least one uppercase letter, one lowercase letter, one number, and one special character (e.g., @$!%*?&).";
    const validatePassword = (pwd) => {
        const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
        return regex.test(pwd);
    };
    const handleRegister = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        if (password !== passwordConfirmation) {
            setError("Passwords do not match.");
            setLoading(false);
            return;
        }
        if (!validatePassword(password)) {
            setError(passwordRequirements);
            setLoading(false);
            return;
        }
        try {
            const data = await authApi.register({
                name,
                email,
                password,
                password_confirmation: passwordConfirmation,
            });
            if (data.token) {
                localStorage.setItem("token", data.token);
                setSuccess("🎉 Registration successful!");
                setTimeout(() => {
                    setIsLoggedIn(true);
                }, 1500);
            }
            else {
                throw new Error("No token received. Please try again.");
            }
        }
        catch (err) {
            setError(err.message || "Something went wrong. Please try again.");
        }
        finally {
            setLoading(false);
        }
    };
    return (_jsx("div", { className: "min-h-screen bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center p-4", children: _jsxs("div", { className: "bg-white rounded-3xl shadow-2xl p-10 max-w-md w-full", children: [_jsxs("div", { className: "text-center mb-8", children: [_jsx("div", { className: "w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl mx-auto mb-4" }), _jsx("h1", { className: "text-3xl font-bold text-gray-900", children: "Create Account" }), _jsx("p", { className: "text-gray-600 mt-2", children: "Sign up to start your journey" })] }), error && (_jsx("div", { className: "mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-xl text-center", children: error })), success && (_jsx("div", { className: "mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-xl text-center", children: success })), _jsxs("form", { onSubmit: handleRegister, className: "space-y-4", children: [_jsx("input", { type: "text", placeholder: "Full Name", value: name, onChange: (e) => setName(e.target.value), className: "w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 outline-none", required: true, disabled: loading }), _jsx("input", { type: "email", placeholder: "Email", value: email, onChange: (e) => setEmail(e.target.value), className: "w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 outline-none", required: true, disabled: loading }), _jsxs("div", { className: "relative", children: [_jsx("input", { type: "password", placeholder: "Password", value: password, onChange: (e) => setPassword(e.target.value), className: "w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 outline-none", required: true, disabled: loading }), _jsx("p", { className: "text-xs text-gray-500 mt-1", children: passwordRequirements })] }), _jsx("input", { type: "password", placeholder: "Confirm Password", value: passwordConfirmation, onChange: (e) => setPasswordConfirmation(e.target.value), className: "w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 outline-none", required: true, disabled: loading }), _jsx("button", { type: "submit", disabled: loading, className: "w-full bg-black text-white py-4 rounded-xl font-semibold hover:bg-gray-900 transition disabled:opacity-70 disabled:cursor-not-allowed", children: loading ? "Signing Up..." : "Sign Up" })] }), onSwitchToLogin && (_jsx("div", { className: "mt-6 text-center", children: _jsxs("p", { className: "text-gray-600", children: ["Already have an account?", " ", _jsx("button", { onClick: onSwitchToLogin, className: "text-purple-600 font-semibold hover:underline", children: "Sign In" })] }) }))] }) }));
};
export default Register;
