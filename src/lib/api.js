// src/lib/api.ts
const API_BASE_URL = "https://firsthash-main.test/api";
/* ===================== CORE API FUNCTION ===================== */
const api = async (endpoint, options = {}) => {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: options.method ?? "POST",
        headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            ...(options.token ? { Authorization: `Bearer ${options.token}` } : {}),
        },
        body: options.body ? JSON.stringify(options.body) : undefined,
    });
    const data = await response.json();
    if (!response.ok) {
        // Laravel errors often in data.message or data.errors
        const errorMsg = data?.message || data?.error || JSON.stringify(data) || "Request failed";
        throw new Error(errorMsg);
    }
    return data;
};
/* ===================== AUTH API ===================== */
export const authApi = {
    register: (payload) => api("/merchant/register", { body: payload }),
    login: (payload) => api("/merchant/login", { body: payload }),
    logout: (token) => api("/merchant/logout", { method: "POST", token }),
    me: (token) => api("/merchant/me", { method: "GET", token }),
    // === NEW: Forgot Password ===
    forgotPassword: (payload) => api("/merchant/forgot-password", { body: payload }),
    // === NEW: Reset Password (for future reset page) ===
    resetPassword: (payload) => api("/merchant/reset-password", { method: "POST", body: payload }),
};
/* ===================== EXAMPLE FOR FUTURE AUTHENTICATED REQUESTS ===================== */
export const merchantApi = {
    getApiKeys: (token) => api("/merchant/api-keys", { method: "GET", token }),
    createApiKey: (token, payload) => api("/merchant/api-keys", { method: "POST", token, body: payload }),
};
