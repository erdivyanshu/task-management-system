// src/store/AuthContext.tsx
"use client";
import React, { createContext, useContext, useState } from "react";
import api from "../services/api";
import { setRefreshToken as storeRefreshToken, clearRefreshToken } from "../services/tokenStore";
import toast from "react-hot-toast";
import { getRefreshToken } from "../services/tokenStore";

const refresh = getRefreshToken();

type User = { id: number; name: string; email: string } | null;

type AuthContextType = {
  user: User;
  accessToken: string | null;
  loading: boolean;
  login: (accessToken: string, refreshToken: string, user: User) => void;
  logout: () => void;
  setAccessToken: (token: string) => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// simple sync accessor for axios interceptor
export const authStore = {
  _accessToken: null as string | null,
  getAccessToken() {
    return this._accessToken;
  },
  setAccessToken(token: string | null) {
    this._accessToken = token;
  },
  clearAuth() {
    this._accessToken = null;
  },
};

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User>(null);
  const [accessToken, setAccessTokenState] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  React.useEffect(() => {
    const restoreSession = async () => {
      const token = getRefreshToken();
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const { data } = await api.post("/auth/refresh", { token });
        setAccessTokenState(data.accessToken);
        authStore.setAccessToken(data.accessToken);
        setUser(data.user);
      } catch (err) {
        console.error("Session restore failed", err);
        clearRefreshToken();
      } finally {
        setLoading(false);
      }
    };

    restoreSession();
  }, []);

  const login = (token: string, refreshToken: string, user: User) => {
    setAccessTokenState(token);
    authStore.setAccessToken(token);
    storeRefreshToken(refreshToken);
    setUser(user);
    // toast.success("Logged in");
  };

  const logout = async () => {
    // call backend to invalidate refresh if you want:
    // const refresh = localStorage.getItem("tm_refresh_token");
    try {
      if (refresh) await api.post("/auth/logout", { token: refresh });
    } catch {}
    setAccessTokenState(null);
    authStore.clearAuth();
    clearRefreshToken();
    setUser(null);
    // toast.success("Logged out");
  };

  const setAccessToken = (token: string) => {
    setAccessTokenState(token);
    authStore.setAccessToken(token);
  };

  return (
    <AuthContext.Provider value={{ user, accessToken, loading, login, logout, setAccessToken }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
};
