import type { AuthUser } from "../Context/AuthContext";

const KEY = "session";

export interface Session {
  token: string;
  expiresAt: string;
  user: AuthUser;
}

// The stored value may be corrupted or outdated, so validate its shape before use.
function isValidSession(value: unknown): value is Session {
  if (!value || typeof value !== "object") return false;

  const session = value as Record<string, unknown>;
  const user = session.user as Record<string, unknown> | undefined;

  return (
    typeof session.token === "string" &&
    typeof session.expiresAt === "string" &&
    !!user &&
    typeof user.id === "string" &&
    typeof user.name === "string" &&
    (user.role === "patient" || user.role === "doctor" || user.role === "admin")
  );
}

export function saveSession(session: Session, remember: boolean) {
  clearSession();
  const storage = remember ? localStorage : sessionStorage;
  storage.setItem(KEY, JSON.stringify(session));
}

export function getSession(): Session | null {
  const raw = localStorage.getItem(KEY) ?? sessionStorage.getItem(KEY);
  if (!raw) return null;

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    // Corrupted storage: clear it so the app can recover cleanly.
    clearSession();
    return null;
  }

  if (!isValidSession(parsed)) {
    clearSession();
    return null;
  }

  if (new Date(parsed.expiresAt) <= new Date()) {
    clearSession();
    return null;
  }

  return parsed;
}

export function clearSession() {
  localStorage.removeItem(KEY);
  sessionStorage.removeItem(KEY);
}
