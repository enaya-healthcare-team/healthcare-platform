import type { ReactNode } from "react";
import { Box, Link, Paper, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import authPhoto from "../../assets/Images/photo-1638202993928-7267aad84c31.avif";
import type { Role } from "./RoleTabs";

type AuthVariant =
  | "login"
  | "register"
  | "otp"
  | "forgot"
  | "reset"
  | "expired";

interface AuthLayoutProps {
  children: ReactNode;
  variant?: AuthVariant;
  role?: Role;
}

interface PanelContent {
  title: string;
  subtitle: string;
  features: string[];
  privacyTitle: string;
  privacySubtitle: string;
}

// Shown on login, where the role is not known until the server answers.
const LOGIN_CONTENT: PanelContent = {
  title: "أهلاً بعودتك.",
  subtitle: "مواعيدك ومتابعتك الصحية بمكان واحد.",
  features: ["مواعيدك القادمة بنظرة", "سجل زياراتك", "متابعة طلباتك"],
  privacyTitle: "خصوصيتك أولوية.",
  privacySubtitle: "بياناتك الصحية تخصّك.",
};

// Admins are provisioned internally and never use the public register flow.
const REGISTER_CONTENT: Record<Exclude<Role, "admin">, PanelContent> = {
  patient: {
    title: "طبيبك المناسب، بالعيادة أو بالبيت.",
    subtitle: "اختر الاختصاص والطبيب، واحجز الزيارة يلي بتناسبك.",
    features: [
      "أطباء حسب الاختصاص",
      "زيارة منزلية أو بالعيادة",
      "راجع تفاصيل الحجز قبل التأكيد",
    ],
    privacyTitle: "معلوماتك الصحية خاصة.",
    privacySubtitle: "منستخدمها لتنظيم رعايتك.",
  },
  doctor: {
    title: "نظّم عيادتك وزياراتك بمكان واحد.",
    subtitle: "استقبل الطلبات، وحدّد أوقاتك، واكتب تقاريرك بسهولة.",
    features: [
      "إنت بتحدد أوقات دوامك",
      "طلبات مرضى واضحة",
      "تقارير ومحفظة إلكترونية",
    ],
    privacyTitle: "سرية المريض أولاً.",
    privacySubtitle: "بيانات مرضاك لمتابعة علاجهم.",
  },
};

// Shown on the secondary auth screens (OTP, password recovery, session expiry).
const SECONDARY_CONTENT: Record<
  Exclude<AuthVariant, "login" | "register">,
  PanelContent
> = {
  otp: {
    title: "تحقّق من بريدك.",
    subtitle: "أدخل الرمز المرسل إليك لتفعيل حسابك.",
    features: [
      "رمز مؤقت لمرة واحدة",
      "صلاحية الرمز 10 دقائق",
      "تحقق سريع وآمن",
    ],
    privacyTitle: "حسابك محمي.",
    privacySubtitle: "لا تشارك رمز التحقق مع أي شخص.",
  },
  forgot: {
    title: "استعد كلمة مرورك.",
    subtitle: "نرسل رابطًا آمنًا إذا كان البريد مرتبطًا بحساب.",
    features: [
      "رابط آمن لمرة واحدة",
      "لا نكشف إن كان البريد مسجّلاً",
      "تغيير سريع لكلمة المرور",
    ],
    privacyTitle: "خصوصيتك أولوية.",
    privacySubtitle: "لا نكشف أي بيانات عن الحسابات.",
  },
  reset: {
    title: "كلمة مرور جديدة.",
    subtitle: "اختر كلمة مرور قوية وفريدة لحسابك.",
    features: ["8 أحرف على الأقل", "حرف ورقم معًا", "تُنهي جلساتك القديمة"],
    privacyTitle: "أمان الحساب.",
    privacySubtitle: "كلمة المرور خاصة بك وحدك.",
  },
  expired: {
    title: "انتهت الجلسة.",
    subtitle: "سجّل الدخول مجددًا لحماية بياناتك.",
    features: [
      "تنتهي الجلسات لأمانك",
      "استئناف سريع لحسابك",
      "بياناتك تبقى محفوظة",
    ],
    privacyTitle: "بياناتك بأمان.",
    privacySubtitle: "نطلب إعادة الدخول لحمايتك.",
  },
};

function AuthLayout({
  children,
  variant = "login",
  role = "patient",
}: AuthLayoutProps) {
  const registerRole: Exclude<Role, "admin"> =
    role === "admin" ? "patient" : role;
  const content =
    variant === "register"
      ? REGISTER_CONTENT[registerRole]
      : variant === "login"
        ? LOGIN_CONTENT
        : SECONDARY_CONTENT[variant];

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        bgcolor: "background.default",
      }}
    >
      {/* Brand panel (desktop only): photo with a green gradient overlay */}
      <Box
        sx={{
          flex: { md: "0 0 45%" },
          position: "relative",
          color: "#fff",
          // Below md the panel is not rendered at all.
          display: { xs: "none", md: "flex" },
          // Base gradient (kept as fallback behind the desktop photo).
          background:
            "linear-gradient(160deg, #032E22 0%, #075540 55%, #075540 100%)",
          // Desktop: cover photo + dark green overlay (darker behind the text).
          "@media (min-width: 900px)": {
            backgroundImage: [
              "linear-gradient(180deg, rgba(3, 46, 34, 0.72) 0%, rgba(3, 46, 34, 0.9) 48%, rgba(7, 85, 64, 0.82) 100%)",
              `url(${authPhoto})`,
            ].join(", "),
            backgroundSize: "cover",
            backgroundPosition: "center, 50% 28%",
            backgroundRepeat: "no-repeat",
          },
        }}
      >
        {/* Brand panel content */}
        <Box
          sx={{
            flex: 1,
            position: "relative",
            zIndex: 1,
            borderInlineEnd: {
              xs: "none",
              md: "1px solid rgba(255, 255, 255, 0.16)",
            },
            p: { xs: 2, md: 3 },
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Back to home link (top-right, visible on all breakpoints) */}
          <Box sx={{ display: "flex" }}>
            <Link
              component={RouterLink}
              to="/"
              aria-label="العودة إلى الصفحة الرئيسية"
              underline="none"
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 0.5,
                color: "#fff",
                fontWeight: 600,
                px: 1,
                py: 0.5,
                borderRadius: 1,
                opacity: 0.9,
                transition: "background-color 0.2s ease, opacity 0.2s ease",
                "&:hover": {
                  opacity: 1,
                  bgcolor: "rgba(255, 255, 255, 0.12)",
                },
                "&:focus-visible": {
                  outline: "2px solid #fff",
                  outlineOffset: 2,
                },
              }}
            >
              <ArrowForwardIcon fontSize="small" />
              الرئيسية
            </Link>
          </Box>

          {/* Headline, subtitle and trust points */}
          <Box
            key={`${variant}-${role}`}
            sx={{
              flex: 1,
              my: 2,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              animation: "fadeSlideIn 0.3s ease",
              "@keyframes fadeSlideIn": {
                from: { opacity: 0, transform: "translateY(6px)" },
                to: { opacity: 1, transform: "translateY(0)" },
              },
            }}
          >
            <Typography
              variant="h3"
              sx={{
                fontWeight: 700,
                mb: 1.5,
                textWrap: "balance",
                // h5-sized on mobile; smaller on md to avoid bad wrapping.
                fontSize: { xs: "1.5rem", md: "2rem", lg: "3rem" },
              }}
            >
              {content.title}
            </Typography>
            {/* Subtitle only on desktop (mobile keeps the strip minimal). */}
            <Typography
              sx={{
                opacity: 0.9,
                maxWidth: 420,
                display: { xs: "none", md: "block" },
              }}
            >
              {content.subtitle}
            </Typography>

            {/* Trust points (hidden on mobile) */}
            <Box
              sx={{
                mt: 2,
                display: { xs: "none", md: "flex" },
                flexDirection: "column",
                gap: 2,
              }}
            >
              {content.features.map((f) => (
                <Box
                  key={f}
                  sx={{ display: "flex", alignItems: "center", gap: 1 }}
                >
                  <CheckCircleIcon sx={{ color: "#7FE0B8" }} />
                  <Typography sx={{ fontSize: 18 }}>{f}</Typography>
                </Box>
              ))}
            </Box>
          </Box>

          {/* Privacy card (hidden on mobile) */}
          <Paper
            elevation={0}
            sx={{
              display: { xs: "none", md: "block" },
              bgcolor: "rgba(255, 255, 255, 0.1)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              border: "1px solid rgba(255, 255, 255, 0.18)",
              color: "#fff",
              p: 2,
              borderRadius: 2,
            }}
          >
            <Typography sx={{ fontWeight: 700 }}>
              {content.privacyTitle}
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              {content.privacySubtitle}
            </Typography>
          </Paper>
        </Box>
      </Box>

      {/* Form panel */}
      <Box
        sx={{
          flex: { xs: 1, md: "0 0 55%" },
          display: "flex",
          // Mobile: column, content starts at the top. Desktop: centered row.
          flexDirection: { xs: "column", md: "row" },
          alignItems: "center",
          justifyContent: { xs: "flex-start", md: "center" },
          bgcolor: "background.paper",
          py: 2,
          px: { xs: 2, md: 3 },
        }}
      >
        {/* Home link (below md only), pushed to the visual top-left */}
        <Box
          sx={{
            display: { xs: "flex", md: "none" },
            width: "100%",
            // RTL: main-end is the left side, so the link sits top-left.
            justifyContent: "flex-end",
            mb: 1,
          }}
        >
          <Link
            component={RouterLink}
            to="/"
            aria-label="العودة إلى الصفحة الرئيسية"
            underline="none"
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 0.5,
              color: "primary.main",
              fontWeight: 600,
              py: 0.5,
              "&:hover": { textDecoration: "underline" },
            }}
          >
            <ArrowForwardIcon fontSize="small" />
            الرئيسية
          </Link>
        </Box>

        <Box sx={{ width: "100%", maxWidth: 460 }}>{children}</Box>
      </Box>
    </Box>
  );
}

export default AuthLayout;
