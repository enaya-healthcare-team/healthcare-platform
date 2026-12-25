import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { isAxiosError } from "axios";
import { Alert, Box, Button, Link, Typography } from "@mui/material";
import { Link as RouterLink, useNavigate, useSearchParams } from "react-router";
import AuthLayout from "../../Components/Auth/AuthLayout";
import PasswordField from "../../Components/Auth/PasswordField";
import SlowRequestNotice from "../../Components/Auth/SlowRequestNotice";
import { resetPassword } from "../../Api/authApi";
import { useAuth } from "../../Hooks/useAuth";
import { resetSchema, type ResetForm } from "../../Utils/schemas";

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
    <AuthLayout variant="reset">
      <Typography variant="h4" component="h1" sx={{ fontWeight: 700, mb: 1 }}>
        تعيين كلمة مرور جديدة
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        اختر كلمة مرور مختلفة عن السابقة.
      </Typography>

      <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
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
        >
          {isSubmitting ? "جارٍ الحفظ..." : "حفظ والعودة لتسجيل الدخول"}
        </Button>

        <SlowRequestNotice pending={isSubmitting} />
      </Box>
    </AuthLayout>
  );
}

export default ResetPasswordPage;
