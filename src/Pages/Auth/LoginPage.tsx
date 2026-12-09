import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  Link,
  TextField,
  Typography,
} from "@mui/material";
import { Link as RouterLink, useNavigate } from "react-router";
import AuthLayout from "../../Components/Auth/AuthLayout";
import RoleTabs from "../../Components/Auth/RoleTabs";
import type { Role } from "../../Components/Auth/RoleTabs";
import PasswordField from "../../Components/Auth/PasswordField";
import { useAuth } from "../../Hooks/useAuth";
import { loginSchema } from "../../Utils/schemas";
import type { LoginForm } from "../../Utils/schemas";

function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [role, setRole] = useState<Role>("patient");

  // Form state and validation (react-hook-form + zod)
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "", remember: false },
    mode: "onTouched",
  });

  const onSubmit = async (data: LoginForm) => {
    // TODO: replace this fake delay with the real login API call
    await new Promise((r) => setTimeout(r, 800));
    console.log("login", { role, ...data });
    // TODO: use the real user returned by the login API
    login({ id: "mock-user", name: data.email, role });
  navigate(role === "patient" ? "/patient/dashboard" : "/doctor/dashboard");
  };

  return (
    <AuthLayout variant="login" role={role}>
      <Typography variant="h5" gutterBottom sx={{ fontWeight: 700 }}>
        تسجيل الدخول
      </Typography>
      <Typography sx={{ mb: 3, color: "text.secondary" }}>
        أدخل بياناتك للمتابعة إلى حسابك.
      </Typography>

      {/* Patient / Doctor selector */}
      <RoleTabs value={role} onChange={setRole} />

      <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
        {/* Email field */}
        <Controller
          name="email"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              fullWidth
              label="البريد الإلكتروني *"
              placeholder="name@example.com"
              error={!!errors.email}
              helperText={
                errors.email?.message || "أدخل بريدًا صحيحًا مثل name@example.com."
              }
              sx={{ mb: 2.5 }}
            />
          )}
        />

        {/* Password field */}
        <Controller
          name="password"
          control={control}
          render={({ field }) => (
            <PasswordField
              {...field}
              fullWidth
              label="كلمة المرور *"
              error={!!errors.password}
              helperText={
                errors.password?.message || "8 أحرف على الأقل، تتضمن حرفًا ورقمًا."
              }
              sx={{ mb: 1 }}
            />
          )}
        />

        {/* Remember me and forgot password link */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3,
          }}
        >
          <Controller
            name="remember"
            control={control}
            render={({ field }) => (
              <FormControlLabel
                control={
                  <Checkbox
                    checked={field.value}
                    onChange={(e) => field.onChange(e.target.checked)}
                  />
                }
                label="تذكّر الحساب"
              />
            )}
          />
          <Link component={RouterLink} to="/forgot-password" underline="hover">
            نسيت كلمة المرور؟
          </Link>
        </Box>

        {/* Submit button */}
        <Button
          type="submit"
          variant="contained"
          fullWidth
          size="large"
          disabled={isSubmitting}
        >
          {isSubmitting ? "جارٍ الدخول..." : "تسجيل الدخول"}
        </Button>

        {/* Link to the register page */}
        <Typography sx={{ mt: 3, textAlign: "center" }}>
          ليس لديك حساب؟{" "}
          <Link
            component={RouterLink}
            to="/register"
            underline="hover"
            sx={{ fontWeight: 700 }}
          >
            أنشئ حسابًا جديدًا
          </Link>
        </Typography>
      </Box>
    </AuthLayout>
  );
}

export default LoginPage;