import type { ReactNode } from "react";
import { Box, Typography, Paper } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import logo from "../../assets/Images/Logo mark.svg";
import type { Role } from "./RoleTabs";

interface AuthLayoutProps {
  children: ReactNode;
  variant?: "login" | "register";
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

const REGISTER_CONTENT: Record<Role, PanelContent> = {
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

function AuthLayout({
  children,
  variant = "login",
  role = "patient",
}: AuthLayoutProps) {
  const content =
    variant === "register" ? REGISTER_CONTENT[role] : LOGIN_CONTENT;

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        bgcolor: "background.default",
      }}
    >
      {/* Green frosted brand panel */}
      <Box
        sx={{
          flex: 1,
          position: "relative",
          overflow: "hidden",
          background:
            "linear-gradient(135deg, #032E22 0%, #075540 45%, #168A6A 100%)",
          color: "#fff",
          minHeight: { xs: 220, md: "auto" },
          display: "flex",
          "&::before": {
            content: '""',
            position: "absolute",
            top: "12%",
            right: "10%",
            width: 260,
            height: 260,
            borderRadius: "50%",
            bgcolor: "rgba(167, 243, 208, 0.35)",
            pointerEvents: "none",
          },
          "&::after": {
            content: '""',
            position: "absolute",
            bottom: "10%",
            left: "12%",
            width: 300,
            height: 300,
            borderRadius: "50%",
            bgcolor: "rgba(52, 211, 153, 0.28)",
            pointerEvents: "none",
          },
        }}
      >
        {/* Frosted glass overlay */}
        <Box
          sx={{
            flex: 1,
            position: "relative",
            zIndex: 1,
            bgcolor: "rgba(7, 85, 64, 0.35)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            borderInlineEnd: {
              xs: "none",
              md: "1px solid rgba(255, 255, 255, 0.16)",
            },
            p: { xs: 4, md: 8 },
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          {/* Logo and brand name */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <img src={logo} alt="شعار عناية" width={64} height={64} />
            <Typography variant="h4" sx={{ fontWeight: 800 }}>
              عناية
            </Typography>
          </Box>

          {/* Headline, subtitle and trust points */}
          <Box
            key={`${variant}-${role}`}
            sx={{
              my: 4,
              animation: "fadeSlideIn 0.3s ease",
              "@keyframes fadeSlideIn": {
                from: { opacity: 0, transform: "translateY(6px)" },
                to: { opacity: 1, transform: "translateY(0)" },
              },
            }}
          >
            <Typography variant="h3" sx={{ fontWeight: 700, mb: 2 }}>
              {content.title}
            </Typography>
            <Typography sx={{ opacity: 0.9, maxWidth: 420 }}>
              {content.subtitle}
            </Typography>

            {/* Trust points (hidden on mobile) */}
            <Box
              sx={{
                mt: 4,
                display: { xs: "none", md: "flex" },
                flexDirection: "column",
                gap: 1.5,
              }}
            >
              {content.features.map((f) => (
                <Box
                  key={f}
                  sx={{ display: "flex", alignItems: "center", gap: 1 }}
                >
                  <CheckCircleIcon sx={{ color: "#7FE0B8" }} />
                  <Typography>{f}</Typography>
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
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          p: { xs: 2, md: 6 },
        }}
      >
        <Paper
          variant="outlined"
          sx={{
            width: "100%",
            maxWidth: 480,
            p: { xs: 3, md: 5 },
            borderRadius: 3,
          }}
        >
          {children}
        </Paper>
      </Box>
    </Box>
  );
}

export default AuthLayout;