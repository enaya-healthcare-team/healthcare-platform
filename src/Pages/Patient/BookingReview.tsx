import { useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router";
import { Box, Button, Snackbar, Typography } from "@mui/material";
import PatientLayout from "../../Layouts/PatientLayout";
import ClinicVisitDialog from "../../Components/Patient/ClinicVisitDialog";
type VisitAddressData = {
  city: string;
  street: string;
  building: string;
  notes: string;
};

const doctors = {
  sara: { name: "د. سارة أحمد", specialty: "طب الأسرة" },
  omar: { name: "د. عمر خالد", specialty: "الباطنية" },
  layla: { name: "د. ليلى حسن", specialty: "طب الأسرة" },
};

const visitTimes = ["١٢:٣٠ م", "١١:٣٠ ص", "١٠:٣٠ ص"];

const cardStyle = {
  bgcolor: "#FFFFFF",
  border: "1px solid #D5E2DE",
  borderRadius: "16px",
  p: { xs: 2, md: 3 },
};

const greenButton = {
  bgcolor: "#006C4E",
  color: "#FFFFFF",
  borderRadius: "8px",
  minHeight: "44px",
  fontWeight: 700,
  fontSize: "13px",
  boxShadow: "none",
  "&:hover": { bgcolor: "#075540", boxShadow: "none" },
};

const lightButton = {
  bgcolor: "#EBF3F1",
  color: "#075540",
  borderRadius: "8px",
  minHeight: "44px",
  fontWeight: 700,
  fontSize: "13px",
  boxShadow: "none",
  "&:hover": { bgcolor: "#EBF3F1", boxShadow: "none" },
};

function BookingReview() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const doctorId = searchParams.get("doctor") || "sara";
  const doctor = doctors[doctorId as keyof typeof doctors];

  const address = (location.state as { address?: VisitAddressData } | null)
    ?.address;

  const [visitType, setVisitType] = useState("home");
  const [selectedTime, setSelectedTime] = useState("١٠:٣٠ ص");
  const [messageOpen, setMessageOpen] = useState(false);
  const [clinicDialogOpen, setClinicDialogOpen] = useState(false);

  const fullAddress = address
    ? `${address.city}، ${address.street}، ${address.building}`
    : "حي الروضة، شارع الياسمين، مبنى ١٢";

  const goToAddress = () => {
    navigate(`/patient/visit-address?doctor=${doctorId}`);
  };

  if (!doctor) {
    return (
      <PatientLayout>
        <Box dir="rtl" sx={{ p: 3 }}>
          <Typography>الطبيب المطلوب غير موجود.</Typography>
          <Button onClick={() => navigate("/patient/doctors")} sx={greenButton}>
            العودة إلى قائمة الأطباء
          </Button>
        </Box>
      </PatientLayout>
    );
  }

  return (
    <PatientLayout>
      <Box dir="ltr" sx={{ width: "100%", pb: 3 }}>
        {/* عنوان الصفحة */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            gap: 1,
            mb: 3,
          }}
        >
          <Typography dir="rtl" sx={{ fontSize: "12px", color: "#748D85" }}>
            بوابة المريض / تأكيد الحجز
          </Typography>

          <Typography
            component="h1"
            dir="rtl"
            sx={{ fontSize: "28px", fontWeight: 700, color: "#0F241E" }}
          >
            تأكيد الحجز
          </Typography>

          <Typography dir="rtl" sx={{ fontSize: "13px", color: "#748D85" }}>
            راجع تفاصيل زيارتك قبل التأكيد
          </Typography>
        </Box>

        {/* العمود الأيسر ملخص الطلب، العمود الأيمن تفاصيل الحجز */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "minmax(240px, 0.75fr) minmax(0, 1.6fr)",
            },
            gap: 2,
            alignItems: "start",
          }}
        >
          {/* ملخص الطلب */}
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <Box sx={cardStyle}>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-end",
                  gap: 1.5,
                }}
              >
                <Typography
                  dir="rtl"
                  sx={{ fontWeight: 700, color: "#0F241E" }}
                >
                  ملخص الطلب
                </Typography>

                <Typography
                  dir="rtl"
                  sx={{ fontSize: "13px", color: "#3D5A52" }}
                >
                  {visitType === "home" ? "زيارة منزلية" : "موعد في العيادة"} ·{" "}
                  {doctor.name}
                </Typography>

                <Typography
                  dir="rtl"
                  sx={{ fontSize: "12px", color: "#748D85" }}
                >
                  الكشفية: ٢٥٠ ر.س
                </Typography>

                <Typography
                  dir="rtl"
                  sx={{ fontSize: "12px", color: "#748D85" }}
                >
                  رسوم الخدمة: ٢٥ ر.س
                </Typography>

                <Box
                  sx={{ width: "100%", borderTop: "1px solid #D5E2DE", my: 1 }}
                />

                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    width: "100%",
                  }}
                >
                  <Typography sx={{ color: "#006C4E", fontWeight: 700 }}>
                    ٢٧٥ ر.س
                  </Typography>
                  <Typography
                    dir="rtl"
                    sx={{ color: "#006C4E", fontWeight: 700 }}
                  >
                    الإجمالي
                  </Typography>
                </Box>

                <Typography
                  dir="rtl"
                  sx={{ fontSize: "12px", color: "#748D85" }}
                >
                  طريقة الدفع
                </Typography>

                <Button
                  onClick={() =>
                    navigate(`/patient/payment?doctor=${doctorId}`, {
                      state: {
                        address,
                        visitType,
                        selectedTime,
                      },
                    })
                  }
                  fullWidth
                  sx={lightButton}
                >
                  دفع إلكتروني آمن
                </Button>

                <Button
                  fullWidth
                  variant="contained"
                  sx={greenButton}
                  onClick={() =>
                    navigate(`/patient/payment?doctor=${doctorId}`, {
                      state: {
                        address,
                        visitType,
                        selectedTime,
                      },
                    })
                  }
                >
                  تأكيد الحجز
                </Button>

                <Typography
                  dir="rtl"
                  sx={{ fontSize: "11px", lineHeight: 1.9, color: "#748D85" }}
                >
                  يمكن الإلغاء مجاناً قبل انطلاق الطبيب. بعد الانطلاق تُطبّق
                  سياسة الإلغاء. الأسعار المعروضة للتجربة وسيتم تأكيدها عند ربط
                  نظام الحجز والدفع.
                </Typography>
              </Box>
            </Box>

            {/* بطاقة الثقة */}
            <Box
              sx={{
                bgcolor: "#EBF3F1",
                borderRadius: "16px",
                p: 2.5,
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-end",
                gap: 1,
              }}
            >
              <Typography dir="rtl" sx={{ color: "#006C4E", fontWeight: 700 }}>
                رعاية آمنة وموثوقة
              </Typography>

              <Typography
                dir="rtl"
                sx={{ color: "#748D85", fontSize: "12px", lineHeight: 1.9 }}
              >
                يتشارك مختصّو الدعم مع الطبيب فقط ما يلزم لتأكيد حجزك.
              </Typography>
            </Box>
          </Box>

          {/* تفاصيل الحجز */}
          <Box
            sx={{
              ...cardStyle,
              display: "flex",
              flexDirection: "column",
              gap: 2.5,
            }}
          >
            {/* 1 نوع الزيارة */}
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
              <Typography
                dir="rtl"
                sx={{
                  alignSelf: "flex-end",
                  color: "#0F241E",
                  fontWeight: 700,
                }}
              >
                ١ نوع الزيارة
              </Typography>

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 1.5,
                }}
              >
                <Button
                  onClick={() => {
                    setVisitType("clinic");
                    setClinicDialogOpen(true);
                  }}
                  sx={visitType === "clinic" ? greenButton : lightButton}
                >
                  موعد في العيادة
                </Button>

                <Button
                  onClick={() => setVisitType("home")}
                  sx={visitType === "home" ? greenButton : lightButton}
                >
                  زيارة منزلية فورية
                </Button>
              </Box>
            </Box>

            {/* 2 الطبيب المناسب */}
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
              <Typography
                dir="rtl"
                sx={{
                  alignSelf: "flex-end",
                  color: "#0F241E",
                  fontWeight: 700,
                }}
              >
                ٢ الطبيب المناسب لك
              </Typography>

              <Box
                sx={{
                  bgcolor: "#F4F8F7",
                  borderRadius: "14px",
                  p: 2,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-end",
                  gap: 1.5,
                }}
              >
                <Typography
                  dir="rtl"
                  sx={{ color: "#0F241E", fontWeight: 700 }}
                >
                  {doctor.name}
                </Typography>

                <Typography
                  dir="rtl"
                  sx={{ color: "#748D85", fontSize: "12px" }}
                >
                  {doctor.specialty} · معلومات مهنية توضيحية
                </Typography>

                <Typography
                  dir="rtl"
                  sx={{ color: "#006C4E", fontWeight: 700 }}
                >
                  الكشفية: ٢٥٠ ر.س
                </Typography>

                <Button
                  onClick={() => navigate("/patient/doctors")}
                  sx={{ color: "#006C4E", fontSize: "12px", p: 0 }}
                >
                  اختيار طبيب آخر ←
                </Button>
              </Box>
            </Box>

            {/* 3 وقت الزيارة */}
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
              <Typography
                dir="rtl"
                sx={{
                  alignSelf: "flex-end",
                  color: "#0F241E",
                  fontWeight: 700,
                }}
              >
                ٣ وقت الزيارة
              </Typography>

              <Typography
                dir="rtl"
                sx={{
                  alignSelf: "flex-end",
                  color: "#006C4E",
                  fontWeight: 700,
                  fontSize: "13px",
                }}
              >
                أقرب وصول متاح: اليوم، {selectedTime}
              </Typography>

              <Typography
                dir="rtl"
                sx={{
                  alignSelf: "flex-end",
                  color: "#748D85",
                  fontSize: "12px",
                }}
              >
                أوقات مقترحة للزيارة · متاحة عند تغيير نوع الزيارة
              </Typography>

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                  gap: 1.5,
                }}
              >
                {visitTimes.map((time) => (
                  <Button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    sx={{
                      ...lightButton,
                      bgcolor: selectedTime === time ? "#D5E2DE" : "#EBF3F1",
                    }}
                  >
                    {time}
                  </Button>
                ))}
              </Box>
            </Box>

            {/* 4 عنوان الزيارة */}
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
              <Typography
                dir="rtl"
                sx={{
                  alignSelf: "flex-end",
                  color: "#0F241E",
                  fontWeight: 700,
                }}
              >
                ٤ عنوان الزيارة
              </Typography>

              <Box
                sx={{
                  bgcolor: "#EBF3F1",
                  borderRadius: "14px",
                  p: 2,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-end",
                  gap: 1.5,
                  width: "100%",
                  boxSizing: "border-box",
                }}
              >
                <Typography
                  dir="rtl"
                  sx={{
                    color: "#0F241E",
                    fontSize: "13px",
                    fontWeight: 700,
                    textAlign: "start",
                  }}
                >
                  {fullAddress}
                </Typography>

                <Typography
                  dir="rtl"
                  sx={{ color: "#748D85", fontSize: "12px" }}
                >
                  الموقع محدد على الخريطة · إضافة تفاصيل للوصول
                </Typography>

                <Button
                  onClick={goToAddress}
                  sx={{ color: "#006C4E", fontSize: "12px", p: 0 }}
                >
                  تغيير الموقع على الخريطة ←
                </Button>
              </Box>
            </Box>
          </Box>
        </Box>
        {/* نافذة معلومات عن نوع الزيارة */}
        <ClinicVisitDialog
          open={clinicDialogOpen}
          onClose={() => setClinicDialogOpen(false)}
        />
        {/* رسالة مؤقتة حتى تنفيذ واجهة الدفع */}
        <Snackbar
          open={messageOpen}
          autoHideDuration={3500}
          onClose={() => setMessageOpen(false)}
          message="تمت مراجعة البيانات. سيتم ربط تأكيد الحجز بمرحلة الدفع لاحقاً."
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
          slotProps={{
            content: {
              sx: {
                bgcolor: "#EBF3F1",
                color: "#006C4E",
                border: "1px solid #D5E2DE",
                borderRadius: "12px",
                fontFamily: "Tajawal, sans-serif",
                fontWeight: 700,
              },
            },
          }}
        />
      </Box>
    </PatientLayout>
  );
}

export default BookingReview;
