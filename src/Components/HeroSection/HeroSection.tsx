import { Box, Typography } from "@mui/material";
import doctorImage from "../../assets/Images/hero-doctor.webp";

function HeroSection() {
  return (
    <Box
      component="section"
      sx={{
        width: "100%",
        maxWidth: "1440px",
        mx: "auto",
        px: { xs: "20px", md: "40px" },
        pt: "32px",
        pb: "16px",
      }}
    >
      <Box
        dir="ltr"
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "minmax(0, 585px) minmax(0, 1fr)",
          },
          gap: { xs: "24px", md: "40px" },
          alignItems: "center",
          width: "100%",
        }}
      >
        {/* Doctor image - LEFT */}
        <Box
          sx={{
            gridColumn: { md: 1 },
            gridRow: { md: 1 },
            width: "100%",
            maxWidth: "585px",
            p: "7px",
            boxSizing: "border-box",
            bgcolor: "#FFFFFF",
            borderRadius: "18px",
            boxShadow: "0 6px 16px rgba(0,108,78,0.16)",
          }}
        >
          <Box
            component="img"
            src={doctorImage}
            alt="طبيب يقدم استشارة طبية"
            sx={{
              width: "100%",
              aspectRatio: "585 / 346",
              objectFit: "cover",
              display: "block",
              borderRadius: "12px",
            }}
          />
        </Box>

        {/* Text content - RIGHT */}
        <Box
          dir="rtl"
          sx={{
            gridColumn: { md: 2 },
            gridRow: { md: 1 },
            width: "100%",
            minWidth: 0,
            textAlign: "start",
          }}
        >
          <Typography
            component="p"
            sx={{
              fontFamily: "Tajawal",
              fontSize: "14px",
              fontWeight: 700,
              color: "primary.main",
              textAlign: "start",
              mb: "12px",
            }}
          >
            رعاية موثوقة، بالقرب منك
          </Typography>

          <Typography
            component="h1"
            sx={{
              fontFamily: "Tajawal",
              fontSize: {
                xs: "28px",
                md: "34px",
              },
              fontWeight: 700,
              color: "text.primary",
              lineHeight: 1.35,
              textAlign: "start",
              mt: 0,
              mb: "16px",
            }}
          >
            صحتك تستحق
            <br />
            رعاية تصل إليك.
          </Typography>

          <Typography
            component="p"
            sx={{
              fontFamily: "Tajawal",
              fontSize: "16px",
              fontWeight: 500,
              color: "text.secondary",
              lineHeight: 1.7,
              textAlign: "start",
              m: 0,
            }}
          >
            زيارة منزلية أو موعد في العيادة، مع أطباء معتمدين.
            <br />
            ابدأ مع المساعد الذكي، وتابع رحلتك الصحية باطمئنان.
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}

export default HeroSection;
