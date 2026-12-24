import { useCallback, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { useLocation } from "react-router";
import { clearSession, getSession } from "../Utils/session";
import { logoutUser } from "../Api/authApi";
import { AuthContext } from "./AuthContext";
import type { AuthContextValue, AuthUser } from "./AuthContext";

interface AuthProviderProps {
  children: ReactNode;
}

// setTimeout is a 32-bit signed int; longer delays must be clamped or they
// overflow and fire immediately.
const MAX_TIMEOUT = 2 ** 31 - 1;

function AuthProvider({ children }: AuthProviderProps) {
  const { pathname } = useLocation();

  // Restore the saved session after a page refresh
  const [user, setUser] = useState<AuthUser | null>(
    () => getSession()?.user ?? null,
  );

  // Any expiry (or a vanished session) while the user is set drops them out.
  const expireSession = useCallback(() => {
    clearSession();
    // Full page load: with setUser(null), ProtectedRoute redirects to /login first.
    window.location.replace("/session-expired");
  }, []);

  // Re-check on every route change (a timer only covers the current route).
  useEffect(() => {
    if (!user) return;

    const session = getSession();
    if (!session) {
      expireSession();
      return;
    }

    const remaining = new Date(session.expiresAt).getTime() - Date.now();
    const delay = Math.min(Math.max(remaining, 0), MAX_TIMEOUT);
    const id = window.setTimeout(expireSession, delay);
    return () => window.clearTimeout(id);
  }, [user, pathname, expireSession]);

  // Re-check when the tab regains focus (timers are throttled in background tabs).
  useEffect(() => {
    if (!user) return;

    const handleFocus = () => {
      if (!getSession()) expireSession();
    };
    window.addEventListener("focus", handleFocus);
    return () => window.removeEventListener("focus", handleFocus);
  }, [user, expireSession]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: user !== null,
      login: (next) => setUser(next),
      logout: async () => {
        try {
          // Awaited before clearSession so the request interceptor still finds
          // the session and sends the auth token.
          await logoutUser();
        } catch {
          // Ignore backend errors — the local session is cleared regardless.
        } finally {
          clearSession();
          setUser(null);
        }
      },
    }),
    [user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default AuthProvider;
