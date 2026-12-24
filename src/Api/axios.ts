import axios from "axios";
import { clearSession, getSession } from "../Utils/session";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? "",
  timeout: 90000,
});

const PUBLIC_ENDPOINTS = [
  "/api/auth/login",
  "/api/auth/register",
  "/api/auth/verify-email",
  "/api/auth/resend-verification",
  "/api/auth/forgot-password",
  "/api/auth/reset-password",
];

function isPublicEndpoint(url?: string): boolean {
  if (!url) return false;
  return PUBLIC_ENDPOINTS.some((endpoint) => url.includes(endpoint));
}

api.interceptors.request.use((config) => {
  const session = getSession();

  if (session && !isPublicEndpoint(config.url)) {
    config.headers.set("Authorization", `Bearer ${session.token}`);
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const url: string | undefined = error.config?.url;
    const headers = error.config?.headers;
    const hadAuthHeader = Boolean(
      headers &&
      (typeof headers.get === "function"
        ? headers.get("Authorization")
        : headers.Authorization),
    );

    // Logout intentionally sends the token; a 401 there must not force the
    // session-expired flow — the caller ends on /login instead.
    const isLogout = Boolean(url && url.includes("/api/auth/logout"));

    if (error.response?.status === 401 && hadAuthHeader && !isLogout) {
      clearSession();
      window.location.assign("/session-expired");
    }

    return Promise.reject(error);
  },
);

export default api;
