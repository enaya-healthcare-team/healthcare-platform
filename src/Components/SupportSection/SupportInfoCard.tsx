
import { Box, Typography } from "@mui/material";

const colors = {
  primary: "#006C4E",
  title: "#0F241E",
  text: "#3D5A52",
  light: "#EBF3F1",
};

const supportInfo = {
  email: "support@enaya.sa",
  hours: "يومياً 8:00 ص - 11:00 م",
};

function SupportInfoCard() {
  return (
    <Box
      dir="rtl"
      sx={{
        bgcolor: colors.light,
        borderRadius: "16px",
        p: 3,
        textAlign: "start",
      }}
    >
      <Typography
        sx={{
          color: colors.title,
          fontSize: "18px",
          fontWeight: 700,
          mb: 2,
        }}
      >
        يسعدنا سماعك
      </Typography>

      <Typography
        sx={{
          color: colors.text,
          fontSize: "13px",
          mb: 1,
        }}
      >
        البريد الإلكتروني للدعم
      </Typography>

      <Typography
        sx={{
          color: colors.primary,
          fontSize: "15px",
          fontWeight: 700,
          mb: 2,
          overflowWrap: "anywhere",
        }}
      >
        {supportInfo.email}
      </Typography>

      <Typography
        sx={{
          color: colors.text,
          fontSize: "13px",
          mb: 1,
        }}
      >
        أوقات عمل الدعم
      </Typography>

      <Typography
        sx={{
          color: colors.title,
          fontSize: "13px",
          mb: 2,
        }}
      >
        {supportInfo.hours}
      </Typography>

      <Typography
        sx={{
          color: colors.text,
          fontSize: "12px",
          lineHeight: 1.8,
        }}
      >
        للطوارئ الطبية، اتصل بالإسعاف على 997.
        نموذج الدعم ليس مخصصاً للحالات الطارئة.
      </Typography>
    </Box>
  );
}

export default SupportInfoCard;
