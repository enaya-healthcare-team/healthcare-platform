import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Alert,
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  Link,
  TextField,
  Typography,
} from "@mui/material";
import {
  Link as RouterLink,
  Navigate,
  useLocation,
  useNavigate,
} from "react-router";
import { isAxiosError } from "axios";
import { getApiErrorMessage, loginUser } from "../../Api/authApi";
import AuthLayout from "../../Components/Auth/AuthLayout";
import RoleTabs from "../../Components/Auth/RoleTabs";
import type { Role } from "../../Components/Auth/RoleTabs";
import PasswordField from "../../Components/Auth/PasswordField";
import { useAuth } from "../../Hooks/useAuth";
import { loginSchema } from "../../Utils/schemas";
import type { LoginForm } from "../../Utils/schemas";
import { saveSession } from "../../Utils/session";

function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated, login } = useAuth();
  const [role, setRole] = useState<Role>("patient");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Set after email verification or a password reset.
  const successMessage =
    (location.state as { message?: string } | null)?.message ?? null;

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

  // Signed-in users skip the login form.
  if (isAuthenticated && user) {
    return <Navigate to={`/${user.role}/dashboard`} replace />;
  }

  const onSubmit = async (data: LoginForm) => {
    setErrorMessage(null);
    try {
      const result = await loginUser(data);

      if (result.role === "ADMIN") {
        setErrorMessage("لا توجد واجهة للأدمن حالياً.");
        return;
      }

      // The role comes from the server, not from the tabs
      const userRole: Role = result.role === "DOCTOR" ? "doctor" : "patient";
      const authUser = {
        id: String(result.userId),
        name: result.fullName,
        role: userRole,
      };

      saveSession(
        {
          token: result.accessToken,
          expiresAt: result.expiresAt,
          user: authUser,
        },
        data.remember,
      );
      login(authUser);
      navigate(`/${userRole}/dashboard`);
    } catch (error) {
      const wrongCredentials = "البريد الإلكتروني أو كلمة المرور غير صحيحة.";
      // The backend message for 401 may be English, so use our own text.
      setErrorMessage(
        isAxiosError(error) && error.response?.status === 401
          ? wrongCredentials
          : getApiErrorMessage(error, wrongCredentials),
      );
    }
  };

  return (
    <AuthLayout variant="login" role={role}>
      <Typography variant="h5" gutterBottom sx={{ fontWeight: 700 }}>
        تسجيل الدخول
      </Typography>

      <Typography sx={{ mb: 3, color: "text.secondary" }}>
        أدخل بياناتك للمتابعة إلى حسابك.
      </Typography>

      {successMessage && (
        <Alert severity="success" sx={{ mb: 2 }}>
          {successMessage}
        </Alert>
      )}

      {errorMessage && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {errorMessage}
        </Alert>
      )}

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
                errors.email?.message ||
                "أدخل بريدًا صحيحًا مثل name@example.com."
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
                errors.password?.message ||
                "8 أحرف على الأقل، تتضمن حرفًا ورقمًا."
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
