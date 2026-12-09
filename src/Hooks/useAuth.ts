import { useContext } from "react";
import { AuthContext } from "../Context/AuthProvider";

// TODO: temporary mock hook - replace with the real auth session from the API
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider.");
  }
  return context;
}
