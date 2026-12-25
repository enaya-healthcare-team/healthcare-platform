import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import {
  Link as RouterLink,
  Navigate,
  useLocation,
  useNavigate,
} from "react-router";
import { Alert, Box, Button, Typography } from "@mui/material";
import AuthLayout from "../../Components/Auth/AuthLayout";
import OtpInput from "../../Components/Auth/OtpInput";
import SlowRequestNotice from "../../Components/Auth/SlowRequestNotice";
import { getApiErrorMessage, resendCode, verifyEmail } from "../../Api/authApi";
const EXPIRY_MS = 10 * 60 * 1000;
const RESEND_COOLDOWN_MS = 60 * 1000;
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
  const [isResending, setIsResending] = useState(false);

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
    if (resendLeft > 0 || isResending) return;

    setResent(false);
    setError("");
    setIsResending(true);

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
    } finally {
      setIsResending(false);
    }
  };

  // Without an email to verify there is nothing to do here.
  if (!email) {
    return <Navigate to="/register" replace />;
  }

  return (
    <AuthLayout variant="otp">
      <Typography variant="h4" component="h1" sx={{ fontWeight: 700, mb: 1 }}>
        تحقّق من حسابك
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        أدخل الرمز المرسل إلى بريدك الإلكتروني.
      </Typography>

      <Box
        component="form"
        onSubmit={handleSubmit}
        noValidate
        sx={{ textAlign: "center" }}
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
            color: expired ? "error.main" : "primary.main",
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
          sx={{ mb: 1 }}
        >
          {isSubmitting ? "جارٍ التحقق..." : "تأكيد الرمز"}
        </Button>

        <SlowRequestNotice pending={isSubmitting} />

        <Button
          fullWidth
          onClick={handleResend}
          disabled={resendLeft > 0 || isResending}
          sx={{ color: "primary.main", mb: 1 }}
        >
          {isResending
            ? "جارٍ الإرسال..."
            : resendLeft > 0
              ? `إعادة إرسال الرمز (${resendLeft})`
              : "إعادة إرسال الرمز"}
        </Button>

        <SlowRequestNotice pending={isResending} />

        <Button
          component={RouterLink}
          to="/register"
          fullWidth
          sx={{ color: "primary.main" }}
        >
          تغيير البريد الإلكتروني
        </Button>
      </Box>
    </AuthLayout>
  );
}

export default VerifyOtpPage;
