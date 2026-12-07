import { Box, Typography } from "@mui/material";

const steps = [
  {
    number: "١",
    title: "اختر واحجز",
    description: "حدّد الاختصاص والطبيب والوقت، ثم راجع الرسوم قبل التأكيد.",
  },
  {
    number: "٢",
    title: "قابل طبيبك",
    description: "تتبّع الزيارة المنزلية أو احضر إلى العيادة في موعدك.",
  },
  {
    number: "٣",
    title: "تابع خطتك الصحية",
    description: "استعرض التقرير والوصفة واحجز موعد المتابعة.",
  },
];

function HowItWorks() {
  return (
    <Box
      component="section"
      id="how-it-works"
      sx={{
        maxWidth: "1440px",
        mx: "auto",
        px: { xs: 2, md: 4 },
        pb: 3,
      }}
    >
      <Box
        sx={{
          bgcolor: "background.paper",
          borderRadius: "12px",
          p: { xs: 2, md: 3 },
        }}
      >
        <Typography
          component="h2"
          sx={{
            color: "text.primary",
            fontSize: { xs: "22px", md: "26px" },
            fontWeight: 700,
            textAlign: "start",
            mb: 1,
          }}
        >
          من الحجز إلى التعافي، خطوة بخطوة
        </Typography>

        <Typography
          sx={{
            color: "text.secondary",
            fontSize: "14px",
            textAlign: "start",
            mb: 3,
          }}
        >
          اختر الرعاية المناسبة، وابقَ على اطلاع في كل مرحلة.
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "repeat(3, minmax(0, 1fr))",
            },
            gap: 2,
          }}
        >
          {steps.map((step) => (
            <Box
              key={step.number}
              sx={{
                bgcolor: "#EBF3F1",
                borderRadius: "10px",
                p: 3,
                minHeight: "180px",
              }}
            >
              <Typography
                sx={{
                  color: "primary.main",
                  fontSize: "16px",
                  fontWeight: 700,
                  textAlign: "start",
                  mb: 1,
                }}
              >
                {step.number}
              </Typography>

              <Typography
                component="h3"
                sx={{
                  color: "text.primary",
                  fontSize: "18px",
                  fontWeight: 700,
                  textAlign: "start",
                  mb: 1,
                }}
              >
                {step.title}
              </Typography>

              <Typography
                sx={{
                  color: "text.secondary",
                  fontSize: "14px",
                  lineHeight: 1.7,
                  textAlign: "start",
                }}
              >
                {step.description}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

export default HowItWorks;
