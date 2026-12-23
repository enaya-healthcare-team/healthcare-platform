import api from "./axios";
import type { Role } from "../Components/Auth/RoleTabs";
import type { RegisterForm } from "../Utils/schemas";

export async function registerUser(form: RegisterForm, role: Role) {
  const { terms, ...fields } = form;

  await api.post("/api/auth/register", {
    ...fields,
    role: role.toUpperCase(),
    acceptTerms: terms,
  });
}
export async function verifyEmail(email: string, code: string) {
  await api.post("/api/auth/verify-email", { email, code });
}
export async function resendCode(email: string) {
  await api.post("/api/auth/resend-verification", { email });
}