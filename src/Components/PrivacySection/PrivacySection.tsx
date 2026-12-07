import { Box, Typography } from "@mui/material";

function PrivacySection() {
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
          bgcolor: "#EBF3F1",
          borderRadius: "12px",
          px: { xs: 2, md: 3 },
          py: 2,
          textAlign: "start",
        }}
      >
        <Typography
          component="h2"
          sx={{
            color: "#0F241E",
            fontSize: { xs: "18px", md: "20px" },
            fontWeight: 700,
            mb: 1.5,
          }}
        >
          خصوصيتك تحت سيطرتك
        </Typography>

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 1,
          }}
        >
          <Typography
            sx={{
              color: "#3D5A52",
              fontSize: "14px",
              fontWeight: 700,
            }}
          >
            سجل صحي خاص، وصلاحيات مرتبطة بالرعاية.
          </Typography>

          <Typography
            sx={{ color: "#0F241E", fontSize: "14px", fontWeight: 600 }}
          >
            تظهر بياناتك الطبية للطبيب المصرح له ضمن الزيارة المرتبطة به.
          </Typography>

          <Typography
            sx={{ color: "#0F241E", fontSize: "14px", fontWeight: 600 }}
          >
            تحكم في مشاركة الموقع والإشعارات من إعداداتك.
          </Typography>

          <Typography
            sx={{ color: "#0F241E", fontSize: "14px", fontWeight: 600 }}
          >
            تواصل مع الدعم لطلبات الوصول إلى بياناتك أو تصحيحها أو حذفها.
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}

export default PrivacySection;
