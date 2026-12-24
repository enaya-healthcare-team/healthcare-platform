import { Box, Button, Paper, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router";
import PatientLayout from "../../Layouts/PatientLayout";

interface ComingSoonPageProps {
  title: string;
}

function ComingSoonPage({ title }: ComingSoonPageProps) {
  return (
    <PatientLayout>
      <Box dir="rtl" sx={{ width: "100%" }}>
        <Paper
          variant="outlined"
          sx={{
            maxWidth: 560,
            mx: "auto",
            mt: { xs: 4, md: 8 },
            p: { xs: 3, md: 5 },
            borderRadius: 3,
            textAlign: "center",
          }}
        >
          <Typography
            component="h1"
            sx={{
              color: "#0F241E",
              fontWeight: 700,
              fontSize: "24px",
              mb: 1.5,
            }}
          >
            {title}
          </Typography>
          <Typography sx={{ color: "#3D5A52", fontSize: "14px", mb: 3 }}>
            هذه الخدمة قيد التطوير وستكون متاحة قريبًا.
          </Typography>
          <Button
            component={RouterLink}
            to="/patient/dashboard"
            variant="contained"
            sx={{
              bgcolor: "#006C4E",
              borderRadius: "7px",
              boxShadow: "none",
              "&:hover": { bgcolor: "#075540", boxShadow: "none" },
            }}
          >
            العودة إلى الرئيسية
          </Button>
        </Paper>
      </Box>
    </PatientLayout>
  );
}

export default ComingSoonPage;
