// src/services/tokenStore.ts
export const REFRESH_KEY = "tm_refresh_token";

export function setRefreshToken(token: string) {
  try {
    localStorage.setItem(REFRESH_KEY, token);
  } catch (e) {
    console.warn("Failed to write refresh token", e);
  }
}

export function getRefreshToken(): string | null {
  try {
    return localStorage.getItem(REFRESH_KEY);
  } catch {
    return null;
  }
}

export function clearRefreshToken() {
  try {
    localStorage.removeItem(REFRESH_KEY);
  } catch {}
}
