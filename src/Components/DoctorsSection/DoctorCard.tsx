
import { Box, Button, Typography } from "@mui/material";

type DoctorCardProps = {
  name: string;
  specialty: string;
  details: string;
  image: string;
};

function DoctorCard({
  name,
  specialty,
  details,
  image,
}: DoctorCardProps) {
  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        gap: 0,
      }}
    >
      {/* صورة الطبيب */}
      <Box
        component="img"
        src={image}
        alt={`صورة ${name}`}
        sx={{
          width: "80px",
          height: "80px",
          borderRadius: "50%",
          objectFit: "cover",
          mb: 1.5,
        }}
      />

      {/* اسم الطبيب */}
      <Typography
        sx={{
          fontSize: "16px",
          fontWeight: 700,
          color: "#0F241E",
          mb: 2,
        }}
      >
        {name}
      </Typography>

      {/* الاختصاص والخبرة */}
      <Typography
        sx={{
          fontSize: "12px",
          fontWeight: 400,
          color: "#3D5A52",
          mb: 2.5,
          minHeight: "20px",
        }}
      >
        {specialty} · {details}
      </Typography>

      {/* أوقات المواعيد */}
      <Box
        sx={{
          width: "100%",
          bgcolor: "#EBF3F1",
          borderRadius: "20px",
          py: 0.7,
          mb: 2,
        }}
      >
        <Typography
          sx={{
            color: "#006C4E",
            fontSize: "11px",
            fontWeight: 500,
          }}
        >
          اليوم · أوقات متاحة
        </Typography>
      </Box>

      {/* الأسعار */}
      <Typography
        sx={{
          fontSize: "14px",
          fontWeight: 700,
          color: "#0F241E",
          mb: 2.5,
          whiteSpace: "nowrap",
        }}
      >
        الكشفية ٣٥٠ ر.س · رسوم الخدمة ٢٥ ر.س
      </Typography>

      {/* زر عرض الملف */}
      <Button
        variant="contained"
        disableElevation
        fullWidth
        sx={{
          bgcolor: "#006C4E",
          color: "#FFFFFF",
          borderRadius: "14px",
          py: 1.4,
          fontSize: "13px",
          fontWeight: 700,
          textTransform: "none",
          "&:hover": {
            bgcolor: "#075540",
          },
        }}
      >
        عرض ملف {name}
      </Button>
    </Box>
  );
}

export default DoctorCard;
