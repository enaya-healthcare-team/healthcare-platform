import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Alert,
  Box,
  Button,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import { Link as RouterLink } from "react-router";
import { forgotPassword } from "../../Api/authApi";

const GREEN = "#006c4e";

const forgotSchema = z.object({
  email: z.string().email("أدخل بريدًا صحيحًا مثل name@example.com."),
});

type ForgotForm = z.infer<typeof forgotSchema>;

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
          استعادة كلمة المرور
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          سنرسل رابطًا آمنًا إذا كان البريد مرتبطًا بحساب.
        </Typography>

        <Paper
          component="form"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          variant="outlined"
          sx={{ p: 3, borderRadius: 3 }}
        >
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
            sx={{ bgcolor: GREEN, mb: 1 }}
          >
            {isSubmitting ? "جارٍ الإرسال..." : "إرسال رابط الاستعادة"}
          </Button>
          <Button
            component={RouterLink}
            to="/login"
            fullWidth
            sx={{ color: GREEN }}
          >
            العودة إلى تسجيل الدخول
          </Button>
        </Paper>
      </Box>
    </Box>
  );
}

export default ForgotPasswordPage;
