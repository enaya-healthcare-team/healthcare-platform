import { Box, Typography } from "@mui/material";

const services = [
  {
    number: "03",
    title: "ملفك الصحي",
    description: "تقاريرك ووصفاتك ومواعيد متابعتك في مكان واحد.",
  },
  {
    number: "02",
    title: "موعد في العيادة",
    description: "اختر الاختصاص والطبيب والوقت الذي يناسبك.",
  },
  {
    number: "01",
    title: "زيارة منزلية",
    description: "طبيب متاح يصل إلى موقعك، مع تتبع مباشر.",
  },
];

function ServicesSection() {
  return (
    <Box
      component="section"
      id="services"
      sx={{
        maxWidth: "1440px",
        mx: "auto",
        px: { xs: 2, md: 4 },
        pb: 3,
      }}
    >
      <Typography
        component="h2"
        sx={{
          color: "text.primary",
          fontSize: { xs: "22px", md: "26px" },
          fontWeight: 700,
          mb: 2,
          textAlign: "start",
        }}
      >
        رعاية متكاملة، من أول سؤال إلى المتابعة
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
        {services.map((service) => (
          <Box
            key={service.number}
            sx={{
              bgcolor: "background.paper",
              border: "1px solid",
              borderColor: "divider",
              borderRadius: "12px",
              p: 3,
              minHeight: "155px",
            }}
          >
            <Typography
              sx={{
                color: "primary.main",
                fontSize: "13px",
                fontWeight: 700,
                textAlign: "start",
                mb: 1,
              }}
            >
              {service.number}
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
              {service.title}
            </Typography>

            <Typography
              sx={{
                color: "text.secondary",
                fontSize: "14px",
                fontWeight: 400,
                lineHeight: 1.7,
                textAlign: "start",
              }}
            >
              {service.description}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export default ServicesSection;
