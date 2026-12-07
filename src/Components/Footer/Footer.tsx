import { Box, Typography, Link } from "@mui/material";
import logoMark from "../../assets/Images/Logo mark.svg";

const footerLinks = [
  { label: "الخدمات", href: "#services" },
  { label: "الأطباء", href: "#doctors" },
  { label: "الأسئلة الشائعة", href: "#faq" },
  { label: "الدعم", href: "#support" },
];

function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        maxWidth: "1440px",
        mx: "auto",
        px: { xs: 2, md: 4 },
        pb: 3,
      }}
    >
      <Box
        sx={{
          bgcolor: "#EBF3F1",
          borderRadius: "16px",
          px: { xs: 2, md: 3 },
          pt: 3,
          pb: 2,
        }}
      >
        {/* الأقسام الثلاثة */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "minmax(0, 1.6fr) repeat(2, minmax(0, 1fr))",
            },
            gap: { xs: 4, md: 3 },
            direction: "ltr",
          }}
        >
          {/* شعار عناية - اليمين */}
          <Box dir="rtl" sx={{ textAlign: "start" }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                mb: 2,
              }}
            >
              <Box
                component="img"
                src={logoMark}
                alt="شعار عناية"
                sx={{
                  width: 32,
                  height: 32,
                }}
              />

              <Typography
                sx={{
                  fontSize: "24px",
                  fontWeight: 700,
                  color: "#006C4E",
                }}
              >
                عناية
              </Typography>
            </Box>

            <Typography
              sx={{
                fontSize: "15px",
                fontWeight: 700,
                color: "#0F241E",
                mb: 2,
              }}
            >
              عناية، رعاية أقرب. حياة أفضل.
            </Typography>

            <Typography
              sx={{
                fontSize: "13px",
                lineHeight: 1.8,
                color: "#3D5A52",
              }}
            >
              رعاية منزلية موثوقة تجمعك بأطباء معتمدين، من الحجز إلى المتابعة،
              براحة وخصوصية.
            </Typography>
          </Box>

          {/* اكتشف عناية - الوسط */}
          <Box dir="rtl" sx={{ textAlign: "start" }}>
            <Typography
              component="h3"
              sx={{
                fontSize: "16px",
                fontWeight: 700,
                color: "#0F241E",
                mb: 2,
              }}
            >
              اكتشف عناية
            </Typography>

            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: 2,
              }}
            >
              {footerLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  underline="none"
                  sx={{
                    color: "#3D5A52",
                    fontSize: "13px",
                    "&:hover": {
                      color: "#006C4E",
                      textDecoration: "underline",
                    },
                  }}
                >
                  {item.label}
                </Link>
              ))}
            </Box>
          </Box>

          {/* روابط قانونية - اليسار */}
          <Box dir="rtl" sx={{ textAlign: "start" }}>
            <Typography
              component="h3"
              sx={{
                fontSize: "16px",
                fontWeight: 700,
                color: "#0F241E",
                mb: 2,
              }}
            >
              روابط قانونية
            </Typography>

            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: 2,
              }}
            >
              <Typography
                sx={{
                  color: "#3D5A52",
                  fontSize: "13px",
                }}
              >
                سياسة الخصوصية
              </Typography>

              <Typography
                sx={{
                  color: "#3D5A52",
                  fontSize: "13px",
                }}
              >
                شروط الاستخدام
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* الخط الفاصل */}
        <Box
          sx={{
            borderTop: "1px solid #D5E2DE",
            mt: 4,
            pt: 2,
          }}
        >
          <Typography
            sx={{
              fontSize: "12px",
              color: "#3D5A52",
              textAlign: "start",
            }}
          >
            عناية © 2026 · جميع الحقوق محفوظة.
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}

export default Footer;
