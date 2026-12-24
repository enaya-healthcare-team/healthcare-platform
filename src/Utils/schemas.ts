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

// Login accepts any non-empty password (complexity rules live on register/reset)
const loginPassword = z.string().min(1, "كلمة المرور مطلوبة.");

// Login
export const loginSchema = z.object({
  email,
  password: loginPassword,
  remember: z.boolean(),
});

// Register
export const registerSchema = z.object({
  fullName: z.string().trim().min(3, "أدخل اسمك الكامل كما يظهر في الهوية."),
  email,
  password,
  // Syrian (+963) or Saudi (+966) mobile number: +963 + 9 digits starting with 9,
  // or +966 + 9 digits starting with 5 (e.g. +9639XXXXXXXX / +9665XXXXXXXX)
  phone: z
    .string()
    .trim()
    .superRefine((value, ctx) => {
      if (/^\+9639\d{8}$/.test(value) || /^\+9665\d{8}$/.test(value)) {
        return;
      }
      ctx.addIssue({
        code: "custom",
        message: value.startsWith("+966")
          ? "أدخل 9 أرقام تبدأ بـ 5، مثل +966 50 123 4567."
          : "أدخل 9 أرقام تبدأ بـ 9، مثل +963 944 567 890.",
      });
    }),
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

// Doctor verification documents: PDF, JPG or PNG only, up to 10 MB each
const MAX_DOCUMENT_SIZE = 10 * 1024 * 1024;
const ALLOWED_DOCUMENT_TYPES = ["application/pdf", "image/jpeg", "image/png"];

export const documentFileSchema = z
  .custom<File>((value) => value instanceof File, "أرفق ملفًا صحيحًا.")
  .refine(
    (file) => ALLOWED_DOCUMENT_TYPES.includes(file.type),
    "يُسمح بملفات PDF أو JPG أو PNG فقط.",
  )
  .refine(
    (file) => file.size <= MAX_DOCUMENT_SIZE,
    "يجب ألا يتجاوز حجم الملف 10 ميجابايت.",
  );

export type LoginForm = z.infer<typeof loginSchema>;
export type RegisterForm = z.infer<typeof registerSchema>;
export type ForgotForm = z.infer<typeof forgotSchema>;
export type ResetForm = z.infer<typeof resetSchema>;
export type OtpForm = z.infer<typeof otpSchema>;