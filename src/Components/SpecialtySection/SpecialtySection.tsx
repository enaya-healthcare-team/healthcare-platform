import { Box, Typography } from "@mui/material";

function SpecialtySection() {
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
          bgcolor: "#FFFFFF",
          borderRadius: "12px",
          p: { xs: 2, md: 3 },
          minHeight: "80px",
        }}
      >
        <Typography
          component="h2"
          sx={{
            color: "text.primary",
            fontSize: { xs: "20px", md: "22px" },
            fontWeight: 700,
            textAlign: "start",
            mb: 1,
          }}
        >
          اعثر على الاختصاص المناسب
        </Typography>

        <Typography
          sx={{
            color: "text.secondary",
            fontSize: "13px",
            textAlign: "start",
            lineHeight: 1.7,
          }}
        >
          ابدأ بطرح الأعراض إذا لم تكن متأكداً. المساعد الذكي يرشدك للقرار
          الأنسب، وليس للتشخيص.
        </Typography>
      </Box>
    </Box>
  );
}

export default SpecialtySection;
