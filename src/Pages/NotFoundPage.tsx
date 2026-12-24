import { Box, Button, Paper, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router";

const GREEN = "#006c4e";

function NotFoundPage() {
  return (
    <Box
      dir="rtl"
      sx={{
        minHeight: "100vh",
        bgcolor: "#f4f8f7",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: 2,
        py: 5,
      }}
    >
      <Paper
        variant="outlined"
        sx={{ maxWidth: 480, width: "100%", p: { xs: 3, md: 5 }, borderRadius: 3, textAlign: "center" }}
      >
        <Typography
          component="h1"
          sx={{ color: GREEN, fontWeight: 800, fontSize: "48px", mb: 1 }}
        >
          404
        </Typography>
        <Typography
          component="h2"
          sx={{ color: "#0F241E", fontWeight: 700, fontSize: "22px", mb: 1.5 }}
        >
          الصفحة غير موجودة
        </Typography>
        <Typography sx={{ color: "#3D5A52", fontSize: "14px", mb: 3 }}>
          الصفحة التي تبحث عنها غير متوفرة أو تم نقلها.
        </Typography>
        <Button
          component={RouterLink}
          to="/"
          variant="contained"
          fullWidth
          size="large"
          sx={{ bgcolor: GREEN, mb: 1, "&:hover": { bgcolor: "#075540" } }}
        >
          العودة إلى الصفحة الرئيسية
        </Button>
        <Button component={RouterLink} to="/login" fullWidth sx={{ color: GREEN }}>
          تسجيل الدخول
        </Button>
      </Paper>
    </Box>
  );
}

export default NotFoundPage;
