import React, { useState, useEffect } from "react";
import { authApi } from "../../lib/api";

interface LoginProps {
  setIsLoggedIn: React.Dispatch<React.SetStateAction<boolean>>;
  onSwitchToRegister?: () => void;
}

const Login: React.FC<LoginProps> = ({ setIsLoggedIn, onSwitchToRegister }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // ✅ Load remembered email on page load
  useEffect(() => {
    const savedEmail = localStorage.getItem("rememberedEmail");
    if (savedEmail) {
      setEmail(savedEmail);
      setRememberMe(true);
    }
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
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
      } else {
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
    } catch (err: any) {
      setError(err.message || "Invalid email or password");
    } finally {
      setLoading(false);
    }
  };
  

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-md w-full">

        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Welcome Back</h1>
          <p className="text-gray-600 mt-2">Login to your account</p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-xl text-center">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded-xl text-center">
            {success}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">

          {/* Email */}
          <input
            type="email"
            placeholder="Email Address"
            required
            value={email}
            autoComplete="email"
            onChange={(e) => setEmail(e.target.value)}
            disabled={loading}
            className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-purple-500 outline-none"
          />

          {/* Password */}
          <input
            type="password"
            placeholder="Password"
            required
            value={password}
            autoComplete="current-password"
            onChange={(e) => setPassword(e.target.value)}
            disabled={loading}
            className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-purple-500 outline-none"
          />

          {/* Remember Me */}
          <label className="flex items-center text-sm text-gray-700">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="mr-2 h-4 w-4 text-purple-600"
              disabled={loading}
            />
            Remember me
          </label>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-black text-white rounded-xl font-bold hover:bg-gray-900 disabled:opacity-70"
          >
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>

        {onSwitchToRegister && (
          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Don’t have an account?{" "}
              <button
                onClick={onSwitchToRegister}
                className="text-purple-600 font-bold hover:underline"
              >
                Sign Up
              </button>
            </p>
          </div>
        )}

      </div>
    </div>
  );
};

export default Login;
