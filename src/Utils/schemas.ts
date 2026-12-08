import { z } from "zod";

// Shared field rules (reused across the auth forms)
const email = z
  .string()
  .trim()
  .min(1, "البريد الإلكتروني مطلوب.")
  .email("أدخل بريدًا صحيحًا مثل name@example.com.");

const password = z
  .string()
  .min(1, "كلمة المرور مطلوبة.")
  .min(8, "استخدم 8 أحرف على الأقل.")
  .regex(/[A-Za-z\u0600-\u06FF]/, "يجب أن تتضمن حرفًا.")
  .regex(/\d/, "يجب أن تتضمن رقمًا.");

// Login
export const loginSchema = z.object({
  email,
  password,
  remember: z.boolean(),
});

// Register
export const registerSchema = z.object({
  fullName: z.string().trim().min(3, "أدخل اسمك الكامل كما يظهر في الهوية."),
  email,
  password,
  // Saudi mobile number with country code, e.g. +9665XXXXXXXX
  phone: z
    .string()
    .trim()
    .regex(/^\+9665\d{8}$/, "أدخل رقمًا صحيحًا مع رمز الدولة مثل +966 5XXXXXXXX."),
  terms: z.boolean().refine((v) => v, "يجب الموافقة على الشروط وسياسة الخصوصية."),
});

// Forgot password
export const forgotSchema = z.object({ email });

// Reset password (the two passwords must match)
export const resetSchema = z
  .object({
    password,
    confirmPassword: z.string().min(1, "تأكيد كلمة المرور مطلوب."),
  })
  .refine((d) => d.password === d.confirmPassword, {
    path: ["confirmPassword"],
    message: "يجب أن تتطابق مع كلمة المرور الجديدة.",
  });

// One-time code (6 digits)
export const otpSchema = z.object({
  code: z.string().regex(/^\d{6}$/, "أدخل 6 أرقام."),
});

export type LoginForm = z.infer<typeof loginSchema>;
export type RegisterForm = z.infer<typeof registerSchema>;
export type ForgotForm = z.infer<typeof forgotSchema>;
export type ResetForm = z.infer<typeof resetSchema>;
export type OtpForm = z.infer<typeof otpSchema>;