import { createContext, useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { Role } from "../Components/Auth/RoleTabs";

export interface AuthUser {
  id: string;
  name: string;
  role: Role;
}

export interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  login: (user: AuthUser) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

// TODO: temporary mock session - replace with the real authenticated user from the API
const MOCK_DOCTOR: AuthUser = {
  id: "doctor-1",
  name: "د. ليلى الحربي",
  role: "doctor",
};

function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<AuthUser | null>(MOCK_DOCTOR);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: user !== null,
      login: (next) => setUser(next),
      logout: () => setUser(null),
    }),
    [user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default AuthProvider;
