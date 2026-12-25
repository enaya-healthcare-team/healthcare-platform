import { useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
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
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import RadioButtonUncheckedIcon from "@mui/icons-material/RadioButtonUnchecked";
import { Link as RouterLink, Navigate, useNavigate } from "react-router";
import AuthLayout from "../../Components/Auth/AuthLayout";
import RoleTabs from "../../Components/Auth/RoleTabs";
import type { Role } from "../../Components/Auth/RoleTabs";
import PasswordField from "../../Components/Auth/PasswordField";
import PhoneField from "../../Components/Auth/PhoneField";
import SlowRequestNotice from "../../Components/Auth/SlowRequestNotice";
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

  // Live password requirements (kept in sync with the rules in schemas.ts)
  const passwordValue = useWatch({ control, name: "password" }) ?? "";
  const passwordChecks = [
    { label: "8 أحرف على الأقل", met: passwordValue.length >= 8 },
    { label: "حرف على الأقل", met: /[A-Za-z\u0600-\u06FF]/.test(passwordValue) },
    { label: "رقم على الأقل", met: /\d/.test(passwordValue) },
  ];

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
      <Typography sx={{ mb: 1.5, color: "text.secondary" }}>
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
              helperText={errors.fullName?.message}
              sx={{ mb: 1 }}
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
              helperText={errors.email?.message}
              sx={{ mb: 1 }}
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
              helperText={errors.password?.message}
              sx={{ mb: 0.5 }}
            />
          )}
        />

        {/* Live password-requirements checklist */}
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            columnGap: 1.5,
            rowGap: 0.5,
            mb: 1,
          }}
        >
          {passwordChecks.map((check) => (
            <Box
              key={check.label}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 0.5,
                color: check.met ? "primary.main" : "text.secondary",
              }}
            >
              {check.met ? (
                <CheckCircleIcon sx={{ fontSize: 14 }} />
              ) : (
                <RadioButtonUncheckedIcon sx={{ fontSize: 14 }} />
              )}
              <Typography variant="caption" sx={{ lineHeight: 1 }}>
                {check.label}
              </Typography>
            </Box>
          ))}
        </Box>

        {/* Phone number (country code + local number) */}
        <Controller
          name="phone"
          control={control}
          render={({ field }) => (
            <PhoneField
              name={field.name}
              value={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
              fullWidth
              size="small"
              label="رقم الهاتف *"
              error={!!errors.phone}
              helperText={errors.phone?.message}
              sx={{ mb: 1 }}
            />
          )}
        />

        {/* Terms checkbox */}
        <Controller
          name="terms"
          control={control}
          render={({ field }) => (
            <FormControl error={!!errors.terms} sx={{ mb: 1 }}>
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

        <SlowRequestNotice pending={isSubmitting} />

        {/* Link to the login page */}
        <Typography sx={{ mt: 1.5, textAlign: "center" }}>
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
