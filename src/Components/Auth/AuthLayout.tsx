import type { ReactNode } from "react";
import { Box, Typography, Paper } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import logo from "../../assets/Images/Logo mark.svg";

interface AuthLayoutProps {
  children: ReactNode;
  variant?: "login" | "register";
}

function AuthLayout({ children, variant = "login" }: AuthLayoutProps) {
  const title = variant === "login" ? "نحن هنا لأجلك." : "رعاية أفضل.";
  const subtitle =
    variant === "login"
      ? "أطباء معتمدون، حجز بسيط، ومعلومات صحية تبقى تحت سيطرتك."
      : "ابدأ رحلتك الصحية: أطباء معتمدون، حجز بسيط، ومعلومات صحية تحت سيطرتك.";

  const features = [
    "أطباء معتمدون",
    "حجز بسيط وسريع",
    "معلوماتك الصحية تحت سيطرتك",
  ];

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        bgcolor: "background.default",
      }}
    >
      {/* Green brand panel */}
      <Box
        sx={{
          flex: 1,
          bgcolor: "#075540",
          color: "#fff",
          p: { xs: 4, md: 8 },
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          minHeight: { xs: 220, md: "auto" },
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
        <Box sx={{ my: 4 }}>
          <Typography variant="h3" sx={{ fontWeight: 700, mb: 2 }}>
            {title}
          </Typography>
          <Typography sx={{ opacity: 0.9, maxWidth: 420 }}>
            {subtitle}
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
            {features.map((f) => (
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
            bgcolor: "rgba(255,255,255,0.1)",
            color: "#fff",
            p: 2,
            borderRadius: 2,
          }}
        >
          <Typography sx={{ fontWeight: 700 }}>
            خصوصيتك ليست خيارًا.
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.9 }}>
            حجز نشط ومؤكد معك. أنت في أيدٍ أمينة.
          </Typography>
        </Paper>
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