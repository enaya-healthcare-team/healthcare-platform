import { isAxiosError } from "axios";
import api from "./axios";
import type { Role } from "../Components/Auth/RoleTabs";
import type { LoginForm, RegisterForm } from "../Utils/schemas";

// Resolves a user-facing Arabic message for a failed API call.
// Prefers the backend message, then falls back for network/timeout/server errors.
export function getApiErrorMessage(error: unknown, fallback: string): string {
  if (!isAxiosError(error)) return fallback;

  if (error.code === "ECONNABORTED") {
    return "انتهت مهلة الاتصال. تحقق من اتصالك بالإنترنت وحاول مرة أخرى.";
  }

  if (!error.response) {
    return "تعذر الاتصال بالخادم. تحقق من اتصالك بالإنترنت وحاول مرة أخرى.";
  }

  if (error.response.status >= 500) {
    return "حدث خطأ في الخادم. حاول مرة أخرى لاحقاً.";
  }

  const message = error.response.data?.message;
  if (typeof message === "string" && message.trim()) {
    return message;
  }

  return fallback;
}

export async function registerUser(form: RegisterForm, role: Role) {
  const { terms, phone, ...fields } = form;

  await api.post("/api/auth/register", {
    ...fields,
    // The backend expects the phone number without spaces.
    phone: phone.replace(/\s+/g, ""),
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
export interface LoginResponse {
  accessToken: string;
  expiresAt: string;
  userId: number;
  fullName: string;
  email: string;
  role: "PATIENT" | "DOCTOR" | "ADMIN";
  emailVerified: boolean;
  profileId: number;
}

export async function loginUser(form: LoginForm) {
  const { data } = await api.post<LoginResponse>("/api/auth/login", {
    email: form.email,
    password: form.password,
    rememberMe: form.remember,
  });

  return data;
}
export async function logoutUser() {
  await api.post("/api/auth/logout", null, { timeout: 10000 });
}

export async function forgotPassword(email: string) {
  await api.post("/api/auth/forgot-password", { email });
}

export async function resetPassword(
  token: string,
  newPassword: string,
  confirmPassword: string,
) {
  await api.post("/api/auth/reset-password", {
    token,
    newPassword,
    confirmPassword,
  });
}
