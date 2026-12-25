import { Box, Typography } from "@mui/material";
import DoctorCard from "./DoctorCard";

import saraImage from "../../assets/Images/doctor-sara.webp";
import omarImage from "../../assets/Images/doctor-omar.webp";
import laylaImage from "../../assets/Images/doctor-layla.webp";

const doctors = [
  {
    name: "د. سارة أحمد",
    specialty: "طب الأسرة",
    details: "٨ سنوات خبرة · ٤٫٩/٥",
    image: saraImage,
  },
  {
    name: "د. عمر خالد",
    specialty: "الباطنية",
    details: "موعد في العيادة",
    image: omarImage,
  },
  {
    name: "د. ليلى حسن",
    specialty: "طب الأسرة",
    details: "زيارة منزلية",
    image: laylaImage,
  },
];

function DoctorsSection() {
  return (
    <Box
      component="section"
      id="doctors"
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
        }}
      >
        <Typography
          component="h2"
          sx={{
            color: "text.primary",
            fontSize: { xs: "20px", md: "24px" },
            fontWeight: 700,
            textAlign: "start",
            mb: 1,
          }}
        >
          أطباء تثق بخبرتهم
        </Typography>

        <Typography
          sx={{
            color: "text.secondary",
            fontSize: "13px",
            textAlign: "start",
            mb: 4,
          }}
        >
          اختر الطبيب والاختصاص والوقت الذي يناسبك.
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, minmax(0, 1fr))",
              md: "repeat(3, minmax(0, 1fr))",
            },
            columnGap: 5,
            rowGap: 4,
          }}
        >
          {doctors.map((doctor) => (
            <DoctorCard key={doctor.name} {...doctor} />
          ))}
        </Box>
      </Box>
    </Box>
  );
}

export default DoctorsSection;
