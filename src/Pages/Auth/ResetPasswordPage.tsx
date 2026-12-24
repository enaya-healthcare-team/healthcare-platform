import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { isAxiosError } from "axios";
import { z } from "zod";
import { Alert, Box, Button, Link, Paper, Typography } from "@mui/material";
import { Link as RouterLink, useNavigate, useSearchParams } from "react-router";
import PasswordField from "../../Components/Auth/PasswordField";
import { resetPassword } from "../../Api/authApi";
import { useAuth } from "../../Hooks/useAuth";

const GREEN = "#006c4e";

const resetSchema = z
  .object({
    password: z
      .string()
      .min(8, "استخدم 8 أحرف على الأقل.")
      .regex(/\p{L}/u, "أضف حرفًا واحدًا على الأقل.")
      .regex(/\d/, "أضف رقمًا واحدًا على الأقل."),
    confirmPassword: z.string().min(1, "أعد كتابة كلمة المرور."),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "كلمتا المرور غير متطابقتين.",
  });

type ResetForm = z.infer<typeof resetSchema>;

function ResetPasswordPage() {
  const navigate = useNavigate();
  const { isAuthenticated, logout } = useAuth();
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetForm>({
    resolver: zodResolver(resetSchema),
    defaultValues: { password: "", confirmPassword: "" },
    mode: "onTouched",
  });

  const onSubmit = async (data: ResetForm) => {
    if (!token) return;

    setErrorMessage(null);

    try {
      await resetPassword(token, data.password, data.confirmPassword);
      // The old session is invalid after a password change.
      if (isAuthenticated) await logout();
      navigate("/login", {
        state: {
          message: "تم تغيير كلمة المرور بنجاح. يمكنك تسجيل الدخول الآن.",
        },
      });
    } catch (error) {
      setErrorMessage(
        isAxiosError(error)
          ? error.response?.data?.message ||
              "قد يكون الرابط غير صالح أو منتهي الصلاحية."
          : "قد يكون الرابط غير صالح أو منتهي الصلاحية.",
      );
    }
  };

  return (
    <Box dir="rtl" sx={{ minHeight: "100vh", bgcolor: "#f4f8f7" }}>
      <Box
        component="header"
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          px: 4,
          py: 2,
          bgcolor: "#fff",
        }}
      >
        <Typography variant="h6" sx={{ color: GREEN, fontWeight: 700 }}>
          عناية
        </Typography>
        <Typography variant="body2">العربية | المساعدة</Typography>
      </Box>

      <Box sx={{ maxWidth: 480, mx: "auto", px: 2, py: 5 }}>
        <Typography variant="h4" component="h1" sx={{ fontWeight: 700, mb: 1 }}>
          تعيين كلمة مرور جديدة
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          اختر كلمة مرور مختلفة عن السابقة.
        </Typography>

        <Paper
          component="form"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          variant="outlined"
          sx={{ p: 3, borderRadius: 3 }}
        >
          {!token && (
            <Alert severity="error" sx={{ mb: 2 }}>
              الرابط غير صالح أو ناقص. يمكنك طلب رابط جديد من{" "}
              <Link component={RouterLink} to="/forgot-password">
                استعادة كلمة المرور
              </Link>
              .
            </Alert>
          )}

          {errorMessage && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {errorMessage}
            </Alert>
          )}

          <Controller
            name="password"
            control={control}
            render={({ field }) => (
              <PasswordField
                {...field}
                fullWidth
                autoComplete="new-password"
                label="كلمة المرور الجديدة *"
                error={!!errors.password}
                helperText={
                  errors.password?.message ||
                  "8 أحرف على الأقل، حرف ورقم. استخدم كلمة فريدة."
                }
                sx={{ mb: 2.5 }}
              />
            )}
          />

          <Controller
            name="confirmPassword"
            control={control}
            render={({ field }) => (
              <PasswordField
                {...field}
                fullWidth
                autoComplete="new-password"
                label="تأكيد كلمة المرور *"
                error={!!errors.confirmPassword}
                helperText={
                  errors.confirmPassword?.message ||
                  "يجب أن تتطابق مع كلمة المرور الجديدة."
                }
                sx={{ mb: 2.5 }}
              />
            )}
          />

          <Button
            type="submit"
            variant="contained"
            fullWidth
            size="large"
            disabled={isSubmitting || !token}
            sx={{ bgcolor: GREEN }}
          >
            {isSubmitting ? "جارٍ الحفظ..." : "حفظ والعودة لتسجيل الدخول"}
          </Button>
        </Paper>
      </Box>
    </Box>
  );
}

export default ResetPasswordPage;
