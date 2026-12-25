import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Alert, Box, Button, TextField, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router";
import { forgotPassword } from "../../Api/authApi";
import AuthLayout from "../../Components/Auth/AuthLayout";
import SlowRequestNotice from "../../Components/Auth/SlowRequestNotice";
import { forgotSchema, type ForgotForm } from "../../Utils/schemas";

function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotForm>({
    resolver: zodResolver(forgotSchema),
    defaultValues: { email: "" },
    mode: "onTouched",
  });

  const onSubmit = async (data: ForgotForm) => {
    setSent(false);
    setErrorMessage(null);

    try {
      await forgotPassword(data.email);
      setSent(true);
    } catch {
      setErrorMessage("تعذر إرسال الطلب، حاول مرة أخرى لاحقاً.");
    }
  };

  return (
    <AuthLayout variant="forgot">
      <Typography variant="h4" component="h1" sx={{ fontWeight: 700, mb: 1 }}>
        استعادة كلمة المرور
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        سنرسل رابطًا آمنًا إذا كان البريد مرتبطًا بحساب.
      </Typography>

      <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
        {/* Same message whether or not the account exists (privacy) */}
        {sent && (
          <Alert severity="success" sx={{ mb: 2 }}>
            إذا كان البريد مرتبطًا بحساب، سيصلك رابط الاستعادة.
          </Alert>
        )}

        {errorMessage && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {errorMessage}
          </Alert>
        )}

        <Controller
          name="email"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              fullWidth
              autoComplete="email"
              label="البريد الإلكتروني *"
              placeholder="name@example.com"
              error={!!errors.email}
              helperText={
                errors.email?.message || "أدخل البريد المستخدم في حسابك."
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
          disabled={isSubmitting}
          sx={{ mb: 1 }}
        >
          {isSubmitting ? "جارٍ الإرسال..." : "إرسال رابط الاستعادة"}
        </Button>

        <SlowRequestNotice pending={isSubmitting} />

        <Button
          component={RouterLink}
          to="/login"
          fullWidth
          sx={{ color: "primary.main" }}
        >
          العودة إلى تسجيل الدخول
        </Button>
      </Box>
    </AuthLayout>
  );
}

export default ForgotPasswordPage;
