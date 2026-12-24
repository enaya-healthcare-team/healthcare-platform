import { Box, Button, Typography } from "@mui/material";
import { useNavigate } from "react-router";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import { Link as RouterLink } from "react-router";

function PatientAppointmentsSection() {
  const navigate = useNavigate();

  return (
    <Box sx={{ width: "100%", mb: 3 }}>
      {/* بطاقتا الزيارة والمتابعة */}
      <Box
        dir="ltr"
        sx={{
          width: "100%",
          display: "grid",
          gridTemplateColumns: {
            xs: "minmax(0, 1fr)",
            md: "minmax(0, 1fr) minmax(0, 2.08fr)",
          },
          gap: 2,
          alignItems: "start",
          mb: 3,
        }}
      >
        {/* المتابعة الموصى بها - اليسار */}
        <Box
          dir="rtl"
          sx={{
            bgcolor: "#FFFFFF",
            border: "1px solid #D5E2DE",
            borderRadius: "16px",
            p: 3,
            minHeight: "202px",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            boxSizing: "border-box",
          }}
        >
          <Typography
            sx={{
              color: "#0F241E",
              fontSize: "19px",
              fontWeight: 700,
              mb: 2,
            }}
          >
            المتابعة الموصى بها
          </Typography>

          <Typography
            sx={{
              color: "#006C4E",
              fontSize: "34px",
              fontWeight: 700,
              mb: 2,
            }}
          >
            ١٦ نوفمبر
          </Typography>

          <Typography
            sx={{
              color: "#3D5A52",
              fontSize: "13px",
              mb: 0.5,
            }}
          >
            مراجعة مع د. سارة أحمد
          </Typography>

          <Typography
            sx={{
              color: "#3D5A52",
              fontSize: "13px",
            }}
          >
            حسب التقرير الطبي للزيارة السابقة
          </Typography>
        </Box>

        {/* زيارتك القادمة - اليمين */}
        <Box
          dir="rtl"
          sx={{
            bgcolor: "#FFFFFF",
            border: "1px solid #D5E2DE",
            borderRadius: "16px",
            p: 3,
            minHeight: "270px",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            boxSizing: "border-box",
          }}
        >
          <Typography
            sx={{
              color: "#0F241E",
              fontSize: "20px",
              fontWeight: 700,
              mb: 2,
            }}
          >
            زيارتك القادمة
          </Typography>

          {/* حالة الحجز */}
          <Box
            sx={{
              width: "100%",
              bgcolor: "#EBF3F1",
              borderRadius: "20px",
              py: 0.75,
              display: "flex",
              justifyContent: "center",
              mb: 2,
            }}
          >
            <Typography
              sx={{
                color: "#006C4E",
                fontSize: "12px",
              }}
            >
              مؤكد
            </Typography>
          </Box>

          <Typography
            sx={{
              color: "#0F241E",
              fontSize: { xs: "20px", md: "25px" },
              fontWeight: 700,
              mb: 1.5,
            }}
          >
            د. سارة أحمد · طب الأسرة
          </Typography>

          <Typography
            sx={{
              color: "#3D5A52",
              fontSize: "14px",
              mb: 2,
            }}
          >
            زيارة منزلية | اليوم ١٠:٣٠ صباحاً | طلب #2048
          </Typography>

          <Box sx={{ flexGrow: 1 }} />

          {/* أزرار الحجز */}
          <Box
            dir="ltr"
            sx={{
              width: "100%",
              display: "grid",
              gridTemplateColumns: {
                xs: "minmax(0, 1fr)",
                sm: "repeat(2, minmax(0, 1fr))",
              },
              gap: 2,
            }}
          >
            {/* اليسار: مراسلة الطبيبة */}
            <Box
              component={RouterLink}
              to="/patient/messages"
              sx={{
                bgcolor: "#EBF3F1",
                color: "#075540",
                borderRadius: "10px",
                minHeight: "54px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                fontWeight: 700,
                fontSize: "15px",
                textDecoration: "none",
                cursor: "pointer",
                "&:hover": {
                  bgcolor: "#EBF3F1",
                  textDecoration: "none",
                },
                "&:focus-visible": {
                  outline: "2px solid #006C4E",
                  outlineOffset: "2px",
                },
              }}
            >
              مراسلة الطبيبة
            </Box>

            {/* اليمين: تفاصيل الحجز */}
            <Box
              component={RouterLink}
              to="/patient/bookings-payments"
              sx={{
                bgcolor: "#006C4E",
                color: "#FFFFFF",
                borderRadius: "10px",
                minHeight: "54px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                fontWeight: 700,
                fontSize: "15px",
                textDecoration: "none",
                cursor: "pointer",
                "&:hover": {
                  bgcolor: "#006C4E",
                  textDecoration: "none",
                },
                "&:focus-visible": {
                  outline: "2px solid #006C4E",
                  outlineOffset: "2px",
                },
              }}
            >
              تفاصيل الحجز
            </Box>
          </Box>
        </Box>
      </Box>

      {/* شريط تنبيه الطوارئ */}
      <Box
        dir="rtl"
        sx={{
          width: "100%",
          bgcolor: "#EBF3F1",
          borderRadius: "16px",
          px: 2.5,
          py: 2,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 2,
          flexWrap: "wrap",
          boxSizing: "border-box",
        }}
      >
        <Typography
          sx={{
            color: "#0F241E",
            fontSize: "15px",
            fontWeight: 700,
          }}
        >
          أعراض شديدة أو صعوبة في التنفس؟ توجّه فوراً إلى خدمات الطوارئ.
        </Typography>

        <Button
          onClick={() => navigate("/patient/emergency")}
          startIcon={<PhoneOutlinedIcon fontSize="small" />}
          sx={{
            bgcolor: "#FCE8E8",
            color: "#C62828",
            borderRadius: "30px",
            px: 2.5,
            py: 1,
            minWidth: 0,
            fontSize: "14px",
            fontWeight: 700,
            textTransform: "none",
            boxShadow: "0 2px 6px rgba(0,0,0,0.12)",
            "&:hover": {
              bgcolor: "#FCE8E8",
            },
          }}
        >
          طوارئ
        </Button>
      </Box>
    </Box>
  );
}

export default PatientAppointmentsSection;
