import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Alert,
  Box,
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
  FormHelperText,
  Link,
  TextField,
  Typography,
} from "@mui/material";
import { Link as RouterLink, Navigate, useNavigate } from "react-router";
import AuthLayout from "../../Components/Auth/AuthLayout";
import RoleTabs from "../../Components/Auth/RoleTabs";
import type { Role } from "../../Components/Auth/RoleTabs";
import PasswordField from "../../Components/Auth/PasswordField";
import { getApiErrorMessage, registerUser } from "../../Api/authApi";
import { useAuth } from "../../Hooks/useAuth";
import { registerSchema } from "../../Utils/schemas";
import type { RegisterForm } from "../../Utils/schemas";

function RegisterPage() {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [role, setRole] = useState<Role>("patient");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Form state and validation (react-hook-form + zod)
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      phone: "",
      terms: false,
    },
    mode: "onTouched",
  });

  // Signed-in users do not need the register form.
  if (isAuthenticated && user) {
    return <Navigate to={`/${user.role}/dashboard`} replace />;
  }

  const onSubmit = async (data: RegisterForm) => {
    setErrorMessage(null);
    try {
      await registerUser(data, role);
      navigate("/verify-otp", { state: { role, email: data.email } });
    } catch (error) {
      setErrorMessage(
        getApiErrorMessage(
          error,
          "تعذر إنشاء الحساب. تحقق من بياناتك وحاول مرة أخرى.",
        ),
      );
    }
  };

  return (
    <AuthLayout variant="register" role={role}>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
        إنشاء حساب جديد
      </Typography>
      <Typography sx={{ mb: 2, color: "text.secondary" }}>
        اختر نوع الحساب وأكمل معلوماتك.
      </Typography>

      {errorMessage && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {errorMessage}
        </Alert>
      )}

      {/* Patient / Doctor selector */}
      <RoleTabs value={role} onChange={setRole} />

      <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
        {/* Full name */}
        <Controller
          name="fullName"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              fullWidth
              size="small"
              autoComplete="name"
              label="الاسم الكامل *"
              placeholder="أدخل اسمك الكامل"
              error={!!errors.fullName}
              helperText={
                errors.fullName?.message ||
                "أدخل الاسم الكامل كما يظهر في وثيقة الهوية."
              }
              sx={{ mb: 1.5 }}
            />
          )}
        />

        {/* Email */}
        <Controller
          name="email"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              fullWidth
              size="small"
              autoComplete="email"
              label="البريد الإلكتروني *"
              placeholder="name@example.com"
              error={!!errors.email}
              helperText={
                errors.email?.message ||
                "أدخل بريدًا صحيحًا مثل name@example.com."
              }
              sx={{ mb: 1.5 }}
            />
          )}
        />

        {/* Password (new-password stops the browser from filling a saved one) */}
        <Controller
          name="password"
          control={control}
          render={({ field }) => (
            <PasswordField
              {...field}
              fullWidth
              size="small"
              autoComplete="new-password"
              label="كلمة المرور *"
              error={!!errors.password}
              helperText={
                errors.password?.message ||
                "8 أحرف على الأقل، تتضمن حرفًا ورقمًا. لا تشاركها."
              }
              sx={{ mb: 1.5 }}
            />
          )}
        />

        {/* Phone number */}
        <Controller
          name="phone"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              fullWidth
              size="small"
              autoComplete="tel"
              label="رقم الهاتف *"
              placeholder="+966 5XXXXXXXX"
              error={!!errors.phone}
              helperText={
                errors.phone?.message ||
                "أدخل رقمًا صحيحًا مع رمز الدولة مثل +966 5XXXXXXXX."
              }
              slotProps={{
                htmlInput: { dir: "ltr", style: { textAlign: "right" } },
              }}
              sx={{ mb: 0.5 }}
            />
          )}
        />

        {/* Terms checkbox */}
        <Controller
          name="terms"
          control={control}
          render={({ field }) => (
            <FormControl error={!!errors.terms} sx={{ mb: 1.5 }}>
              <FormControlLabel
                control={
                  <Checkbox
                    size="small"
                    checked={field.value}
                    onChange={(e) => field.onChange(e.target.checked)}
                  />
                }
                label="أوافق على الشروط وسياسة الخصوصية"
              />
              {errors.terms && (
                <FormHelperText>{errors.terms.message}</FormHelperText>
              )}
            </FormControl>
          )}
        />

        {/* Submit button */}
        <Button
          type="submit"
          variant="contained"
          fullWidth
          size="large"
          disabled={isSubmitting}
        >
          {isSubmitting ? "جارٍ الإنشاء..." : "إنشاء الحساب"}
        </Button>

        {/* Link to the login page */}
        <Typography sx={{ mt: 2, textAlign: "center" }}>
          لديك حساب بالفعل؟{" "}
          <Link
            component={RouterLink}
            to="/login"
            underline="hover"
            sx={{ fontWeight: 700 }}
          >
            تسجيل الدخول
          </Link>
        </Typography>
      </Box>
    </AuthLayout>
  );
}

export default RegisterPage;
