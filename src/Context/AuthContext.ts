import { createContext } from "react";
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
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextValue | undefined>(
  undefined,
);
