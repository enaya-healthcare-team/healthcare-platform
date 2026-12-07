
import { Box, Button, Typography } from "@mui/material";
import { Link } from "react-router";

function BookingCTA() {
  return (
    <Box
      component="section"
      sx={{
        maxWidth: "1440px",
        mx: "auto",
        px: { xs: 2, md: 4 },
        pb: 3,
      }}
    >
      <Box
        sx={{
          bgcolor: "#082D2B",
          borderRadius: "12px",
          p: { xs: 2, md: 3 },
        }}
      >
        <Typography
          component="h2"
          sx={{
            color: "#FFFFFF",
            fontSize: { xs: "20px", md: "24px" },
            fontWeight: 700,
            textAlign: "start",
            mb: 1,
          }}
        >
          خطوتك الأولى نحو رعاية أقرب
        </Typography>

        <Typography
          sx={{
            color: "#D5E2DE",
            fontSize: "14px",
            textAlign: "start",
            mb: 3,
          }}
        >
          احجز زيارة أو ابدأ مع المساعد الصحي.
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, minmax(0, 1fr))",
            },
            gap: 2,
          }}
        >
          <Button
            component={Link}
            to="/login"
            sx={{
              bgcolor: "#F4F8F7",
              color: "#006C4E",
              borderRadius: "8px",
              py: 1.5,
              fontWeight: 700,
              "&:hover": {
                bgcolor: "#D5E2DE",
              },
            }}
          >
            لدي حساب، تسجيل الدخول
          </Button>

          <Button
            component={Link}
            to="/register"
            variant="contained"
            disableElevation
            sx={{
              bgcolor: "#006C4E",
              color: "#FFFFFF",
              borderRadius: "8px",
              py: 1.5,
              fontWeight: 700,
              "&:hover": {
                bgcolor: "#075540",
              },
            }}
          >
            إنشاء حساب وبدء الحجز
          </Button>
        </Box>
      </Box>
    </Box>
  );
}

export default BookingCTA;
