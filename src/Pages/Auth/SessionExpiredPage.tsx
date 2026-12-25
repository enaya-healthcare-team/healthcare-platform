import { Box, Button, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router";
import AuthLayout from "../../Components/Auth/AuthLayout";

function SessionExpiredPage() {
  return (
    <AuthLayout variant="expired">
      <Typography variant="h4" component="h1" sx={{ fontWeight: 700, mb: 1 }}>
        انتهت الجلسة
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        سجّل الدخول مجددًا لحماية بياناتك.
      </Typography>

      <Box sx={{ textAlign: "center" }}>
        <Typography
          variant="h6"
          component="h2"
          sx={{ fontWeight: 700, mb: 1 }}
        >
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
          sx={{ mb: 1 }}
        >
          تسجيل الدخول مجددًا
        </Button>
        <Button
          component={RouterLink}
          to="/"
          fullWidth
          sx={{ color: "primary.main" }}
        >
          الانتقال للصفحة التعريفية
        </Button>
      </Box>
    </AuthLayout>
  );
}

export default SessionExpiredPage;
