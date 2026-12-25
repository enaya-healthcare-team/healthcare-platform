import { Box, Button, Typography } from "@mui/material";
import { Link as RouterLink, useParams } from "react-router";

import PatientLayout from "../../Layouts/PatientLayout";

import doctorSara from "../../assets/Images/doctor-sara.webp";
import doctorOmar from "../../assets/Images/doctor-omar.webp";
import doctorLayla from "../../assets/Images/doctor-layla.webp";

const doctors = {
  sara: {
    name: "د. سارة أحمد",
    image: doctorSara,
    subtitle: "طب الأسرة · ٨ سنوات خبرة · ٤٫٩ من ٥",
    details: "طب الأسرة · العربية · زيارة منزلية وعيادة",
    description:
      "رعاية أولية، متابعة الأمراض المزمنة وتقييم الأعراض غير الطارئة. بيانات الترخيص والمؤهلات يجب التحقق منها قبل الإطلاق.",
    reviewTitle: "٤٫٩ من ٥ · مثال تصميمي",
    reviewText: "«كانت الطبيبة دقيقة في الموعد وشرحت الخطة بوضوح.»",
    reviewAuthor: "أحمد محمد · زيارة #203",
  },

  omar: {
    name: "د. عمر خالد",
    image: doctorOmar,
    subtitle: "الباطنية · معلومات مهنية توضيحية",
    details: "الباطنية · العربية · المواعيد حسب التوافر",
    description:
      "راجع الاختصاص ومعلومات الطبيب والمواعيد المتاحة قبل الحجز. تعرض بيانات الترخيص بعد التحقق منها.",
    reviewTitle: "التقييمات المرتبطة بالزيارات المكتملة",
    reviewText: "لا توجد تقييمات منشورة لهذا الطبيب بعد.",
    reviewAuthor: "",
  },

  layla: {
    name: "د. ليلى حسن",
    image: doctorLayla,
    subtitle: "طب الأسرة · معلومات مهنية توضيحية",
    details: "طب الأسرة · العربية · المواعيد حسب التوافر",
    description:
      "راجع الاختصاص ومعلومات الطبيب والمواعيد المتاحة قبل الحجز. تعرض بيانات الترخيص بعد التحقق منها.",
    reviewTitle: "التقييمات المرتبطة بالزيارات المكتملة",
    reviewText: "لا توجد تقييمات منشورة لهذا الطبيب بعد.",
    reviewAuthor: "",
  },
};

function DoctorProfile() {
  const { doctorId } = useParams<{ doctorId: string }>();

  const doctor =
    doctorId && doctorId in doctors
      ? doctors[doctorId as keyof typeof doctors]
      : null;

  if (!doctor) {
    return (
      <PatientLayout>
        <Box dir="rtl" sx={{ p: 3, textAlign: "center" }}>
          <Typography sx={{ mb: 2 }}>الطبيب المطلوب غير موجود.</Typography>

          <Button
            component={RouterLink}
            to="/patient/doctors"
            variant="contained"
          >
            العودة إلى قائمة الأطباء
          </Button>
        </Box>
      </PatientLayout>
    );
  }

  return (
    <PatientLayout>
      <Box
        dir="ltr"
        sx={{
          width: "100%",
          minWidth: 0,
          pb: 3,
        }}
      >
        {/* عنوان الصفحة */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            gap: 1.5,
            mb: 3,
          }}
        >
          <Typography
            component="h1"
            dir="rtl"
            sx={{
              color: "#0F241E",
              fontSize: { xs: "24px", md: "28px" },
              fontWeight: 700,
              textAlign: "start",
            }}
          >
            {doctor.name}
          </Typography>

          <Typography
            dir="rtl"
            sx={{
              color: "#748D85",
              fontSize: "13px",
              textAlign: "start",
            }}
          >
            {doctor.subtitle}
          </Typography>
        </Box>

        {/* بطاقة الملف المهني */}
        <Box
          sx={{
            width: "100%",
            boxSizing: "border-box",
            bgcolor: "#FFFFFF",
            border: "1px solid #D5E2DE",
            borderRadius: "16px",
            p: { xs: 2, md: 3 },
            mb: 2.5,
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
          }}
        >
          {/* صورة الطبيب */}
          <Box
            component="img"
            src={doctor.image}
            alt={doctor.name}
            sx={{
              display: "block",
              width: "72px",
              height: "72px",
              borderRadius: "50%",
              objectFit: "cover",
              mb: 2,
            }}
          />

          {/* اسم الطبيب */}
          <Typography
            dir="rtl"
            sx={{
              color: "#0F241E",
              fontSize: "17px",
              fontWeight: 700,
              mb: 2,
              textAlign: "start",
            }}
          >
            {doctor.name}
          </Typography>

          {/* الملف المهني */}
          <Box
            sx={{
              width: "100%",
              bgcolor: "#EBF3F1",
              borderRadius: "20px",
              py: 0.75,
              mb: 2.5,
            }}
          >
            <Typography
              dir="rtl"
              sx={{
                color: "#006C4E",
                fontSize: "11px",
                textAlign: "center",
              }}
            >
              الملف المهني · بيانات توضيحية
            </Typography>
          </Box>

          {/* الاختصاص */}
          <Typography
            dir="rtl"
            sx={{
              color: "#0F241E",
              fontSize: "16px",
              fontWeight: 700,
              mb: 2,
              textAlign: "start",
            }}
          >
            {doctor.details}
          </Typography>

          {/* وصف الطبيب */}
          <Typography
            dir="rtl"
            sx={{
              width: "100%",
              color: "#748D85",
              fontSize: "13px",
              lineHeight: 2,
              mb: 2.5,
              textAlign: "start",
            }}
          >
            {doctor.description}
          </Typography>

          {/* الكشفية */}
          <Typography
            dir="rtl"
            sx={{
              color: "#006C4E",
              fontSize: { xs: "14px", md: "16px" },
              fontWeight: 700,
              mb: 2,
              textAlign: "start",
            }}
          >
            الكشفية ٢٥٠ ر.س + رسوم الخدمة ٢٥ ر.س = ٢٧٥ ر.س
          </Typography>

          {/* الموعد المتاح */}
          <Typography
            dir="rtl"
            sx={{
              color: "#0F241E",
              fontSize: "15px",
              fontWeight: 700,
              mb: 2.5,
              textAlign: "start",
            }}
          >
            الموعد المتاح: اليوم، ١٠:٣٠ صباحاً
          </Typography>

          {/* اختيار الطبيب والمتابعة */}
          <Button
            component={RouterLink}
            to={`/patient/visit-address?doctor=${doctorId}`}
            fullWidth
            variant="contained"
            sx={{
              bgcolor: "#006C4E",
              color: "#FFFFFF",
              borderRadius: "8px",
              minHeight: "46px",
              fontSize: "13px",
              fontWeight: 700,
              boxShadow: "none",
              mb: 2,
              "&:hover": {
                bgcolor: "#075540",
                boxShadow: "none",
              },
            }}
          >
            اختيار الطبيب والمتابعة
          </Button>

          {/* العودة إلى قائمة الأطباء */}
          <Button
            component={RouterLink}
            to="/patient/doctors"
            fullWidth
            sx={{
              bgcolor: "#EBF3F1",
              color: "#075540",
              borderRadius: "8px",
              minHeight: "46px",
              fontSize: "13px",
              fontWeight: 700,
              "&:hover": {
                bgcolor: "#EBF3F1",
              },
            }}
          >
            العودة إلى قائمة الأطباء
          </Button>
        </Box>

        {/* تقييمات المرضى */}
        <Box
          sx={{
            width: "100%",
            boxSizing: "border-box",
            bgcolor: "#FFFFFF",
            border: "1px solid #D5E2DE",
            borderRadius: "16px",
            p: { xs: 2, md: 3 },
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            gap: 2,
          }}
        >
          <Typography
            component="h2"
            dir="rtl"
            sx={{
              color: "#0F241E",
              fontSize: "18px",
              fontWeight: 700,
              textAlign: "start",
            }}
          >
            تقييمات المرضى
          </Typography>

          <Typography
            dir="rtl"
            sx={{
              color: "#0F241E",
              fontSize: "22px",
              fontWeight: 700,
              textAlign: "start",
            }}
          >
            {doctor.reviewTitle}
          </Typography>

          <Box dir="rtl" sx={{ width: "100%" }}>
            <Typography
              dir="rtl"
              sx={{
                color: "#3D5A52",
                fontSize: "13px",
                lineHeight: 1.9,
                textAlign: "start",
              }}
            >
              {doctor.reviewText}
            </Typography>

            {doctor.reviewAuthor && (
              <Typography
                dir="rtl"
                sx={{
                  color: "#748D85",
                  fontSize: "12px",
                  textAlign: "start",
                }}
              >
                {doctor.reviewAuthor}
              </Typography>
            )}
          </Box>
        </Box>
      </Box>
    </PatientLayout>
  );
}

export default DoctorProfile;
