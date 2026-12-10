import { useState } from "react";
import { useNavigate } from "react-router";
import { Box, Button, Snackbar, Typography } from "@mui/material";
import PatientLayout from "../../Layouts/PatientLayout";

const visits = [
  {
    id: "2048",
    doctor: "د. سارة أحمد",
    date: "اليوم، ٩ نوفمبر",
    type: "زيارة منزلية",
    status: "في الطريق",
    amount: "٢٧٥ ر.س",
  },
  {
    id: "2031",
    doctor: "د. سارة أحمد",
    date: "٣ نوفمبر ٢٠٢٦",
    type: "زيارة منزلية",
    status: "مكتملة",
    amount: "٢٧٥ ر.س",
  },
  {
    id: "2015",
    doctor: "د. عمر خالد",
    date: "٢٥ أكتوبر ٢٠٢٦",
    type: "موعد في العيادة",
    status: "مكتملة",
    amount: "٢٧٥ ر.س",
  },
  {
    id: "1994",
    doctor: "د. ليلى حسن",
    date: "١٨ أكتوبر ٢٠٢٦",
    type: "زيارة منزلية",
    status: "ملغاة",
    amount: "لا توجد رسوم",
  },
];

const lightField = {
  bgcolor: "#EBF3F1",
  border: "1px solid #D5E2DE",
  borderRadius: "12px",
  minHeight: "48px",
  px: 2,
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-end",
  color: "#3D5A52",
  fontSize: "13px",
};

function BookingsPayments() {
  const navigate = useNavigate();

  const [filter, setFilter] = useState("الكل");
  const [message, setMessage] = useState("");

  const filteredVisits = visits.filter((visit) => {
    if (filter === "الكل") return true;
    if (filter === "النشطة") return visit.status === "في الطريق";
    if (filter === "المكتملة") return visit.status === "مكتملة";
    return visit.status === "ملغاة";
  });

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
          <Typography dir="rtl" sx={{ color: "#748D85", fontSize: "12px" }}>
            بوابة المريض / الطلبات والمدفوعات
          </Typography>

          <Typography
            component="h1"
            dir="rtl"
            sx={{
              color: "#0F241E",
              fontSize: { xs: "24px", md: "28px" },
              fontWeight: 700,
            }}
          >
            الطلبات والمدفوعات
          </Typography>

          <Typography dir="rtl" sx={{ color: "#748D85", fontSize: "13px" }}>
            تابع زياراتك وإيصالات الدفع
          </Typography>
        </Box>

        {/* العمود الأيسر للدفع والأيمن للزيارات */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "minmax(260px, 0.8fr) minmax(0, 1.7fr)",
            },
            gap: 2,
            alignItems: "start",
          }}
        >
          {/* العمود الأيسر */}
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <Box
              sx={{
                bgcolor: "#FFFFFF",
                border: "1px solid #D5E2DE",
                borderRadius: "16px",
                p: { xs: 2, md: 3 },
                display: "flex",
                flexDirection: "column",
                alignItems: "stretch",
                gap: 2,
              }}
            >
              <Typography
                dir="rtl"
                sx={{
                  alignSelf: "flex-end",
                  fontWeight: 700,
                  fontSize: "20px",
                }}
              >
                إتمام الدفع
              </Typography>

              <Box
                sx={{
                  bgcolor: "#D1FAE5",
                  borderRadius: "20px",
                  py: 0.75,
                  textAlign: "center",
                  fontSize: "12px",
                  color: "#006C4E",
                }}
              >
                طلب #2031 · مكتمل
              </Box>

              <Typography
                dir="rtl"
                sx={{
                  alignSelf: "flex-end",
                  color: "#748D85",
                }}
              >
                الإجمالي المستحق
              </Typography>

              <Typography
                dir="rtl"
                sx={{
                  alignSelf: "flex-end",
                  fontWeight: 700,
                  fontSize: "28px",
                  color: "#006C4E",
                }}
              >
                ٢٧٥ ر.س
              </Typography>

              <Typography
                dir="rtl"
                sx={{
                  alignSelf: "flex-end",
                  color: "#006C4E",
                  fontWeight: 700,
                }}
              >
                بطاقة بنكية | نقداً
              </Typography>

              <Typography dir="rtl" sx={{ alignSelf: "flex-end" }}>
                رقم البطاقة
              </Typography>

              <Box sx={lightField}>•••• •••• •••• 4242</Box>

              <Typography
                dir="rtl"
                sx={{
                  alignSelf: "flex-end",
                  color: "#748D85",
                  fontSize: "11px",
                }}
              >
                بيانات توضيحية فقط، وليست بطاقة حقيقية.
              </Typography>

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 1.5,
                }}
              >
                <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                  <Typography dir="rtl" sx={{ alignSelf: "flex-end" }}>
                    رمز الأمان
                  </Typography>
                  <Box sx={lightField}>•••</Box>
                </Box>

                <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                  <Typography dir="rtl" sx={{ alignSelf: "flex-end" }}>
                    انتهاء الصلاحية
                  </Typography>
                  <Box sx={lightField}>MM / YY</Box>
                </Box>
              </Box>

              <Button
                fullWidth
                onClick={() => {
                  navigate("/patient/payment-success?doctor=sara", {
                    state: {
                      simulatedSuccess: true,
                      doctorId: "sara",
                      doctorName: "د. سارة أحمد",
                    },
                  });
                }}
                sx={{
                  bgcolor: "#006C4E",
                  color: "#FFFFFF",
                  borderRadius: "9px",
                  minHeight: "46px",
                  fontWeight: 700,
                  "&:hover": { bgcolor: "#075540" },
                }}
              >
                ادفع ٢٧٥ ر.س
              </Button>

              <Typography
                dir="rtl"
                sx={{
                  alignSelf: "flex-end",
                  color: "#748D85",
                  fontSize: "12px",
                }}
              >
                دفع آمن · لن تُحفظ بيانات بطاقتك
              </Typography>
            </Box>

            <Box
              sx={{
                bgcolor: "#EBF3F1",
                borderRadius: "16px",
                p: 2.5,
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-end",
                gap: 1.5,
              }}
            >
              <Typography
                dir="rtl"
                sx={{ color: "#006C4E", fontWeight: 700, fontSize: "17px" }}
              >
                إيصالاتك محفوظة
              </Typography>

              <Typography dir="rtl" sx={{ color: "#748D85", fontSize: "13px" }}>
                حمّل الإيصال من تفاصيل الزيارة بعد الدفع.
              </Typography>
            </Box>
          </Box>

          {/* العمود الأيمن: زياراتي */}
          <Box
            sx={{
              bgcolor: "#FFFFFF",
              border: "1px solid #D5E2DE",
              borderRadius: "16px",
              p: { xs: 2, md: 3 },
              display: "flex",
              flexDirection: "column",
              gap: 2,
            }}
          >
            <Typography
              component="h2"
              dir="rtl"
              sx={{
                alignSelf: "flex-end",
                color: "#0F241E",
                fontSize: "20px",
                fontWeight: 700,
              }}
            >
              زياراتي
            </Typography>

            {/* فلاتر الزيارات */}
            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                gap: 2,
                justifyContent: "flex-end",
              }}
            >
              {["الملغاة", "المكتملة", "النشطة", "الكل"].map((item) => (
                <Button
                  key={item}
                  onClick={() => setFilter(item)}
                  sx={{
                    color: "#006C4E",
                    fontWeight: 700,
                    minWidth: 0,
                    borderBottom:
                      filter === item
                        ? "2px solid #006C4E"
                        : "2px solid transparent",
                    borderRadius: 0,
                  }}
                >
                  {item}
                </Button>
              ))}
            </Box>

            {/* قائمة الزيارات */}
            {filteredVisits.map((visit) => (
              <Box
                key={visit.id}
                sx={{
                  bgcolor: "#EBF3F1",
                  borderRadius: "16px",
                  p: 2.5,
                  display: "flex",
                  flexDirection: "column",
                  gap: 1.5,
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 2,
                  }}
                >
                  <Typography
                    sx={{
                      bgcolor:
                        visit.status === "مكتملة" ? "#D1FAE5" : "transparent",
                      color: "#006C4E",
                      borderRadius: "20px",
                      px: 2,
                      py: 0.5,
                      fontSize: "12px",
                    }}
                  >
                    {visit.status}
                  </Typography>

                  <Typography
                    dir="rtl"
                    sx={{ color: "#0F241E", fontWeight: 700, fontSize: "17px" }}
                  >
                    {visit.doctor}
                  </Typography>
                </Box>

                <Typography
                  dir="rtl"
                  sx={{
                    alignSelf: "flex-end",
                    color: "#748D85",
                    fontSize: "13px",
                  }}
                >
                  #{visit.id} · {visit.date}
                </Typography>

                <Typography sx={{ color: "#006C4E", fontWeight: 700 }}>
                  {visit.amount}
                </Typography>

                <Button
                  onClick={() =>
                    setMessage(
                      `تفاصيل الزيارة #${visit.id} ستُربط بواجهة تفاصيل الزيارة.`,
                    )
                  }
                  sx={{
                    alignSelf: "flex-end",
                    color: "#006C4E",
                    fontSize: "13px",
                  }}
                >
                  {visit.type} · عرض التفاصيل ←
                </Button>
              </Box>
            ))}
          </Box>
        </Box>

        <Snackbar
          open={Boolean(message)}
          autoHideDuration={3000}
          onClose={() => setMessage("")}
          message={message}
        />
      </Box>
    </PatientLayout>
  );
}

export default BookingsPayments;
