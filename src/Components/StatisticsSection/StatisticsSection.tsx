
import { Box, Typography } from "@mui/material";

const statistics = [
  { value: "١٬١٢٦", label: "زيارة مكتملة" },
  { value: "٨٦", label: "طبيباً معتمداً" },
  { value: "٤٫٩ / ٥", label: "تقييم الرعاية" },
  { value: "5000", label: "مستخدم" },
];

function StatisticsSection() {
  return (
    <Box
      component="section"
      aria-label="إحصائيات منصة عناية"
      sx={{
        width: "100%",
        maxWidth: "1440px",
        mx: "auto",
        px: { xs: 2, md: 4 },
        pb: 3,
      }}
    >
      <Box
        sx={{
          bgcolor: "background.paper",
          borderRadius: "16px",
          p: { xs: 2, md: 3 },
          display: "grid",
          gridTemplateColumns: {
            xs: "repeat(2, minmax(0, 1fr))",
            md: "repeat(4, minmax(0, 1fr))",
          },
          gap: 3,
        }}
      >
        {statistics.map((statistic) => (
          <Box
            key={statistic.label}
            sx={{
              textAlign: "center",
            }}
          >
            <Typography
              sx={{
                fontSize: { xs: "22px", md: "26px" },
                fontWeight: 700,
                color: "text.primary",
                mb: 0.5,
              }}
            >
              {statistic.value}
            </Typography>

            <Typography
              sx={{
                fontSize: "13px",
                fontWeight: 400,
                color: "text.secondary",
              }}
            >
              {statistic.label}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export default StatisticsSection;
