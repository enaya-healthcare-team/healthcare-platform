import { Box, Button, Paper, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router";

const GREEN = "#006c4e";

function SessionExpiredPage() {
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
          انتهت الجلسة
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          سجّل الدخول مجددًا لحماية بياناتك.
        </Typography>

        <Paper
          variant="outlined"
          sx={{ p: 3, borderRadius: 3, textAlign: "center" }}
        >
          <Typography variant="h6" component="h2" sx={{ fontWeight: 700, mb: 1 }}>
            انتهت الجلسة
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 3 }}>
            يلزم تسجيل الدخول
          </Typography>

          <Button
            component={RouterLink}
            to="/login"
            variant="contained"
            fullWidth
            size="large"
            sx={{ bgcolor: GREEN, mb: 1 }}
          >
            تسجيل الدخول مجددًا
          </Button>
          <Button component={RouterLink} to="/" fullWidth sx={{ color: GREEN }}>
            الانتقال للصفحة التعريفية
          </Button>
        </Paper>
      </Box>
    </Box>
  );
}

export default SessionExpiredPage;