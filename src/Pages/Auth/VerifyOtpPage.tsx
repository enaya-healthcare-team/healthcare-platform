import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import {
  Link as RouterLink,
  Navigate,
  useLocation,
  useNavigate,
} from "react-router";
import { Alert, Box, Button, Paper, Typography } from "@mui/material";
import OtpInput from "../../Components/Auth/OtpInput";
import { getApiErrorMessage, resendCode, verifyEmail } from "../../Api/authApi";
const EXPIRY_MS = 10 * 60 * 1000;
const RESEND_COOLDOWN_MS = 60 * 1000;
const GREEN = "#006c4e";
const emptyCode = () => Array<string>(6).fill("");

// ahmad@example.com => a***@example.com
const maskEmail = (email: string) => {
  const [name, domain] = email.split("@");
  return domain ? `${name[0]}***@${domain}` : email;
};

function VerifyOtpPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const email: string = location.state?.email ?? "";

  const [code, setCode] = useState(emptyCode);
  const [deadline, setDeadline] = useState(() => Date.now() + EXPIRY_MS);
  const [resendDeadline, setResendDeadline] = useState(
    () => Date.now() + RESEND_COOLDOWN_MS,
  );
  const [now, setNow] = useState(() => Date.now());
  const [error, setError] = useState("");
  const [resent, setResent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const secondsLeft = Math.max(0, Math.ceil((deadline - now) / 1000));
  const expired = secondsLeft === 0;
  const resendLeft = Math.max(0, Math.ceil((resendDeadline - now) / 1000));
  const time = `${String(Math.floor(secondsLeft / 60)).padStart(2, "0")}:${String(
    secondsLeft % 60,
  ).padStart(2, "0")}`;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (expired || isSubmitting) return;

    const otp = code.join("");
    if (otp.length < 6) {
      setError("أدخل الأرقام الستة كاملة.");
      return;
    }

    setIsSubmitting(true);
    try {
      await verifyEmail(email, otp);
      navigate("/login", {
        state: {
          message: "تم تأكيد بريدك الإلكتروني بنجاح. يمكنك تسجيل الدخول الآن.",
        },
      });
    } catch (err) {
      setError(
        getApiErrorMessage(err, "تعذر التحقق من الرمز، حاول مرة أخرى."),
      );
      setIsSubmitting(false);
    }
  };

  const handleResend = async () => {
    if (resendLeft > 0) return;

    setResent(false);
    setError("");

    try {
      await resendCode(email);

      const current = Date.now();
      setNow(current);
      setDeadline(current + EXPIRY_MS);
      setResendDeadline(current + RESEND_COOLDOWN_MS);
      setCode(emptyCode());
      setResent(true);
    } catch (err) {
      setError(
        getApiErrorMessage(err, "تعذر إرسال رمز جديد، حاول لاحقاً."),
      );
    }
  };

  // Without an email to verify there is nothing to do here.
  if (!email) {
    return <Navigate to="/register" replace />;
  }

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
          تحقّق من حسابك
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          أدخل الرمز المرسل إلى بريدك الإلكتروني.
        </Typography>

        <Paper
          component="form"
          onSubmit={handleSubmit}
          variant="outlined"
          sx={{ p: 3, borderRadius: 3, textAlign: "center" }}
        >
          <Typography sx={{ mb: 2 }}>
            أُرسل الرمز إلى{" "}
            <bdi>{email ? maskEmail(email) : "بريدك الإلكتروني"}</bdi>
          </Typography>

          <Typography variant="body2" sx={{ mb: 1 }}>
            رمز التحقق *
          </Typography>
          <OtpInput
            value={code}
            error={!!error}
            onChange={(next) => {
              setCode(next);
              setError("");
            }}
          />

          <Typography
            variant="body2"
            color={error ? "error" : "text.secondary"}
            sx={{ mt: 1 }}
          >
            {error || "أدخل ٦ أرقام. تنتهي صلاحية الرمز خلال ١٠ دقائق."}
          </Typography>

          <Typography
            sx={{
              my: 2,
              fontWeight: 700,
              color: expired ? "error.main" : GREEN,
            }}
          >
            {expired ? (
              "انتهت صلاحية الرمز، أعد إرساله."
            ) : (
              <>
                الوقت المتبقي: <bdi>{time}</bdi>
              </>
            )}
          </Typography>

          {resent && !expired && (
            <Alert severity="success" sx={{ mb: 2 }}>
              تم إرسال رمز جديد.
            </Alert>
          )}

          <Button
            type="submit"
            variant="contained"
            fullWidth
            disabled={expired || isSubmitting}
            sx={{ bgcolor: GREEN, mb: 1 }}
          >
            {isSubmitting ? "جارٍ التحقق..." : "تأكيد الرمز"}
          </Button>
          <Button
            fullWidth
            onClick={handleResend}
            disabled={resendLeft > 0}
            sx={{ color: GREEN, mb: 1 }}
          >
            {resendLeft > 0
              ? `إعادة إرسال الرمز (${resendLeft})`
              : "إعادة إرسال الرمز"}
          </Button>
          <Button
            component={RouterLink}
            to="/register"
            fullWidth
            sx={{ color: GREEN }}
          >
            تغيير البريد الإلكتروني
          </Button>
        </Paper>
      </Box>
    </Box>
  );
}

export default VerifyOtpPage;
