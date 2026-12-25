import { Box } from "@mui/material";
import medicalCareImage from "../../assets/Images/medical-care.webp";

function MedicalCareSection() {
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
        component="img"
        src={medicalCareImage}
        alt="طبيبة تشرح صورة أشعة لمريض"
        sx={{
          display: "block",
          width: "100%",
          height: "auto",
          borderRadius: "18px",
          border: "6px solid #FFFFFF",
          boxShadow: "0 6px 16px rgba(0, 108, 78, 0.15)",
        }}
      />
    </Box>
  );
}

export default MedicalCareSection;
