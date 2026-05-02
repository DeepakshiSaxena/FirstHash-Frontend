// src/lib/api.ts

const API_BASE_URL = "https://firsthash-main.test/api";

/* ===================== TYPES ===================== */

interface RequestOptions {
  method?: "GET" | "POST" | "PUT" | "DELETE";
  body?: unknown;
  token?: string; // optional for authenticated requests
}

/* ===================== CORE API FUNCTION ===================== */

const api = async <T = any>(endpoint: string, options: RequestOptions = {}): Promise<T> => {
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
  register: (payload: {
    name: string;
    email: string;
    password: string;
    password_confirmation: string;
    referred_by?: string;
  }) => api("/merchant/register", { body: payload }),

  login: (payload: { email: string; password: string }) =>
    api("/merchant/login", { body: payload }),

  logout: (token: string) => api("/merchant/logout", { method: "POST", token }),

  me: (token: string) => api("/merchant/me", { method: "GET", token }),

  // === NEW: Forgot Password ===
  forgotPassword: (payload: { email: string }) =>
    api("/merchant/forgot-password", { body: payload }),

  // === NEW: Reset Password (for future reset page) ===
  resetPassword: (payload: {
    token: string;
    email: string;
    password: string;
    password_confirmation: string;
  }) => api("/merchant/reset-password", { method: "POST", body: payload }),
};

/* ===================== EXAMPLE FOR FUTURE AUTHENTICATED REQUESTS ===================== */

export const merchantApi = {
  getApiKeys: (token: string) => api("/merchant/api-keys", { method: "GET", token }),
  createApiKey: (token: string, payload: { name: string }) =>
    api("/merchant/api-keys", { method: "POST", token, body: payload }),
};