import { Box, Button, Typography } from "@mui/material";

import PatientLayout from "../../Layouts/PatientLayout";

import PatientServiceCard from "../../Components/Patient/PatientServiceCard";
import { useNavigate } from "react-router";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import EventAvailableOutlinedIcon from "@mui/icons-material/EventAvailableOutlined";
import FolderSharedOutlinedIcon from "@mui/icons-material/FolderSharedOutlined";
import PatientAppointmentsSection from "../../Components/Patient/PatientAppointmentsSection";
import PatientActivitySection from "../../Components/Patient/PatientActivitySection";
import { useAuth } from "../../Hooks/useAuth";

function PatientDashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <PatientLayout>
      <Box
        dir="rtl"
        sx={{
          direction: "ltr",
          width: "100%",
        }}
      >
        <Typography
          sx={{
            color: "#3D5A52",
            fontSize: "11px",
            mb: 1.5,
          }}
        >
          بوابة المريض / الرئيسية للمريض
        </Typography>

        <Typography
          component="h1"
          sx={{
            color: "#0F241E",
            fontSize: { xs: "23px", md: "27px" },
            fontWeight: 700,
            mb: 1,
          }}
        >
          الرئيسية للمريض
        </Typography>

        <Typography
          sx={{
            color: "#3D5A52",
            fontSize: "13px",
            mb: 3,
          }}
        >
          كل ما تحتاجه لصحتك، في مكان واحد
        </Typography>
      </Box>

      {/* بطاقة الترحيب */}
      <Box
        dir="rtl"
        sx={{
          bgcolor: "#EBF3F1",
          border: "1px solid #478A6B",
          borderRadius: "14px",
          p: { xs: 2, md: 2.5 },
          mb: 3,
          textAlign: "right",
          direction: "ltr",
        }}
      >
        <Box
          dir="rtl"
          sx={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            mb: 2,
          }}
        >
          <Typography
            component="h2"
            sx={{
              color: "#0F241E",
              fontSize: { xs: "21px", md: "25px" },
              fontWeight: 700,
              mb: 1.5,
            }}
          >
            مرحباً، {user?.name}
          </Typography>

          <Typography
            sx={{
              color: "#3D5A52",
              fontSize: "12px",
            }}
          >
            كيف يمكننا مساعدتك اليوم؟ ابدأ بأعراضك أو احجز مباشرة.
          </Typography>
        </Box>

        {/* أزرار بعرض متساوٍ */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "1fr 1fr",
            },
            gap: 1.5,
          }}
        >
          <Button
            variant="contained"
            sx={{
              bgcolor: "#006C4E",
              color: "#FFFFFF",
              borderRadius: "7px",
              minHeight: "42px",
              fontSize: "13px",
              fontWeight: 700,
              boxShadow: "none",
              "&:hover": {
                bgcolor: "#075540",
                boxShadow: "none",
              },
            }}
          >
            ابدأ مع المساعد الذكي
          </Button>

          <Button
            onClick={() => navigate("/patient/doctors")}
            variant="contained"
            sx={{
              bgcolor: "#006C4E",
              color: "#FFFFFF",
              borderRadius: "7px",
              minHeight: "42px",
              fontSize: "13px",
              fontWeight: 700,
              boxShadow: "none",
              "&:hover": {
                bgcolor: "#075540",
                boxShadow: "none",
              },
            }}
          >
            احجز موعداً
          </Button>
        </Box>
      </Box>

      {/* بطاقات الخدمات */}
      <Box
        sx={{
          width: "100%",
          display: "grid",
          direction: "ltr",
          gridTemplateColumns: {
            xs: "minmax(0, 1fr)",
            sm: "repeat(2, minmax(0, 1fr))",
            lg: "repeat(3, minmax(0, 1fr))",
          },
          gap: "12px",
          mb: 3,
        }}
      >
        <PatientServiceCard
          title="ملفي الصحي"
          description="تقاريرك ووصفاتك محفوظة بأمان"
          actionText="عرض السجل الطبي"
          icon={<FolderSharedOutlinedIcon />}
          path="/patient/medical-record"
        />

        <PatientServiceCard
          title="موعد في العيادة"
          description="اختر الوقت والمكان الأنسب لك"
          actionText="استعرض المواعيد"
          icon={<EventAvailableOutlinedIcon />}
          path="/patient/doctors"
        />

        <PatientServiceCard
          title="زيارة منزلية فورية"
          description="أطباء متاحون الآن بالقرب منك"
          actionText="اطلب طبيباً الآن"
          icon={<HomeOutlinedIcon />}
          path="/patient/doctors"
        />
      </Box>
      <PatientAppointmentsSection />

      {/* قسم نظرة على النشاط */}
      <PatientActivitySection />
    </PatientLayout>
  );
}

export default PatientDashboard;
