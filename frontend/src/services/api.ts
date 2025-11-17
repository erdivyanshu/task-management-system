// src/services/api.ts
// Handles Authorization headers + Auto-refresh using refresh token in localStorage.

import axios, { AxiosError } from "axios";
import { getRefreshToken, clearRefreshToken } from "./tokenStore";
import { authStore } from "../store/AuthContext";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// 🚀 Log base URL ONCE (outside interceptors)
console.log("🔥 API BASE URL =", BASE_URL);

const api = axios.create({
  baseURL: BASE_URL,
  headers: { "Content-Type": "application/json" },
  withCredentials: false, // using localStorage refresh token
});

// --------------------------------------------------------
//  REQUEST INTERCEPTOR → add access token automatically
// --------------------------------------------------------
const token = "<your_static_or_stored_token>"; // FOR NOW hardcode test token
api.interceptors.request.use((config) => {
  const token = authStore.getAccessToken();
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// --------------------------------------------------------
//  REFRESH TOKEN LOGIC
// --------------------------------------------------------
let isRefreshing = false;
let failedQueue: Array<{
  resolve: (token?: any) => void;
  reject: (err: any) => void;
}> = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach((p) =>
    error ? p.reject(error) : p.resolve(token)
  );
  failedQueue = [];
};

// --------------------------------------------------------
//  RESPONSE INTERCEPTOR
// --------------------------------------------------------
api.interceptors.response.use(
  (res) => res,
  async (err: AxiosError & { config?: any }) => {
    const originalRequest = err.config;

    if (!originalRequest || !err.response) return Promise.reject(err);

    const isUnauthorized = err.response.status === 401;
    const isRefreshCall = originalRequest.url.includes("/auth/refresh");

    // --------------------------------------------
    // 401 → try refresh (NOT refresh endpoint itself)
    // --------------------------------------------
    if (isUnauthorized && !originalRequest._retry && !isRefreshCall) {
      if (isRefreshing) {
        // queue pending requests
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            if (!originalRequest.headers) originalRequest.headers = {};
            originalRequest.headers.Authorization = "Bearer " + token;
            return api(originalRequest);
          })
          .catch((error) => Promise.reject(error));
      }

      // start refreshing
      originalRequest._retry = true;
      isRefreshing = true;

      const refreshToken = getRefreshToken();
      if (!refreshToken) {
        authStore.clearAuth();
        return Promise.reject(err);
      }

      try {
        const res = await axios.post(`${BASE_URL}/auth/refresh`, {
          token: refreshToken,
        });

        const newAccessToken = res.data.accessToken;

        // update in-memory token holder
        authStore.setAccessToken(newAccessToken);

        // resolve queued requests
        processQueue(null, newAccessToken);

        // retry original request with new token
        originalRequest.headers.Authorization = "Bearer " + newAccessToken;
        return api(originalRequest);
      } catch (refreshErr) {
        processQueue(refreshErr, null);
        clearRefreshToken();
        authStore.clearAuth();
        return Promise.reject(refreshErr);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(err);
  }
);

export default api;
