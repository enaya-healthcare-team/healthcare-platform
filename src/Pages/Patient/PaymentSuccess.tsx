import { useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { Box, Button, Dialog, Typography } from "@mui/material";

import PatientLayout from "../../Layouts/PatientLayout";

type PaymentState = {
  simulatedSuccess?: boolean;
  doctorId?: string;
  doctorName?: string;
  visitType?: string;
  selectedTime?: string;
  address?: {
    city: string;
    street: string;
    building: string;
    notes: string;
  };
};

const primaryButton = {
  width: "100%",
  bgcolor: "#006C4E",
  color: "#FFFFFF",
  borderRadius: "8px",
  minHeight: "46px",
  fontSize: "13px",
  fontWeight: 700,
  boxShadow: "none",
  "&:hover": {
    bgcolor: "#075540",
    boxShadow: "none",
  },
};

const secondaryButton = {
  width: "100%",
  bgcolor: "#EBF3F1",
  color: "#075540",
  borderRadius: "8px",
  minHeight: "46px",
  fontSize: "13px",
  fontWeight: 700,
  boxShadow: "none",
  "&:hover": {
    bgcolor: "#EBF3F1",
    boxShadow: "none",
  },
};

function PaymentSuccess() {
  const navigate = useNavigate();
  const location = useLocation();

  const payment = location.state as PaymentState | null;

  const [trackingOpen, setTrackingOpen] = useState(false);

  // هذه الصفحة للعرض التجريبي فقط
  // لا نعرض نجاح الدفع عند فتح الرابط مباشرة
  if (!payment?.simulatedSuccess) {
    return (
      <PatientLayout>
        <Box
          dir="ltr"
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            gap: 2,
            py: 3,
          }}
        >
          <Typography
            dir="rtl"
            sx={{
              fontSize: "22px",
              fontWeight: 700,
              color: "#0F241E",
            }}
          >
            لا توجد نتيجة دفع تجريبية
          </Typography>

          <Button
            onClick={() => navigate("/patient/doctors")}
            sx={primaryButton}
          >
            العودة إلى قائمة الأطباء
          </Button>
        </Box>
      </PatientLayout>
    );
  }

  const doctorName = payment.doctorName || "د. سارة أحمد";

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
            }}
          >
            تم الدفع بنجاح
          </Typography>

          <Typography
            dir="rtl"
            sx={{
              color: "#748D85",
              fontSize: "13px",
            }}
          >
            زيارة #2031 · المبلغ ٢٧٥ ر.س
          </Typography>
        </Box>

        {/* بطاقة نجاح الدفع */}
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
            gap: 2.5,
          }}
        >
          {/* عنوان البطاقة */}
          <Typography
            dir="rtl"
            sx={{
              alignSelf: "flex-end",
              color: "#0F241E",
              fontSize: "18px",
              fontWeight: 700,
            }}
          >
            تم الدفع بنجاح
          </Typography>

          {/* حالة الدفع */}
          <Box
            sx={{
              width: "100%",
              bgcolor: "#D1FAE5",
              borderRadius: "24px",
              py: 0.75,
            }}
          >
            <Typography
              dir="rtl"
              sx={{
                textAlign: "center",
                color: "#006C4E",
                fontSize: "12px",
              }}
            >
              مدفوع
            </Typography>
          </Box>

          {/* المبلغ */}
          <Typography
            dir="rtl"
            sx={{
              alignSelf: "flex-end",
              color: "#006C4E",
              fontSize: "28px",
              fontWeight: 700,
            }}
          >
            ٢٧٥ ر.س
          </Typography>

          {/* تفاصيل الإيصال */}
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
              gap: 0.75,
            }}
          >
            <Typography
              dir="rtl"
              sx={{
                fontSize: "14px",
                fontWeight: 700,
                color: "#0F241E",
              }}
            >
              المستفيد: عناية
            </Typography>

            <Typography
              dir="rtl"
              sx={{
                fontSize: "14px",
                fontWeight: 700,
                color: "#0F241E",
              }}
            >
              الزيارة #2031 · {doctorName}
            </Typography>

            <Typography
              dir="rtl"
              sx={{
                fontSize: "14px",
                fontWeight: 700,
                color: "#0F241E",
              }}
            >
              بطاقة تنتهي بـ 4242
            </Typography>

            <Typography
              dir="rtl"
              sx={{
                fontSize: "14px",
                fontWeight: 700,
                color: "#0F241E",
              }}
            >
              مرجع الإيصال: RC-2031
            </Typography>
          </Box>

          {/* أزرار الإجراءات */}
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 1.5,
            }}
          >
            <Button
              fullWidth
              onClick={() =>
                navigate("/patient/bookings-payments", {
                  state: {
                    receiptVisitId: "2031",
                  },
                })
              }
              sx={primaryButton}
            >
              عرض الإيصال
            </Button>

            <Button
              fullWidth
              onClick={() =>
                navigate("/patient/awaiting-doctor", {
                  state: {
                    ...payment,
                  },
                })
              }
              sx={secondaryButton}
            >
              متابعة طلب الطبيب
            </Button>
          </Box>
        </Box>

        {/* رسالة متابعة الطلب */}
        <Dialog
          open={trackingOpen}
          onClose={() => setTrackingOpen(false)}
          maxWidth="xs"
          fullWidth
        >
          <Box
            sx={{
              p: 3,
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
              gap: 2,
            }}
          >
            <Typography
              dir="rtl"
              sx={{
                fontWeight: 700,
                color: "#0F241E",
              }}
            >
              متابعة طلب الطبيب
            </Typography>

            <Typography
              dir="rtl"
              sx={{
                color: "#3D5A52",
                fontSize: "14px",
              }}
            >
              سيتم ربط هذا الزر بواجهة انتظار قبول الطبيب بعد تنفيذها.
            </Typography>

            <Button
              fullWidth
              onClick={() => setTrackingOpen(false)}
              sx={primaryButton}
            >
              إغلاق
            </Button>
          </Box>
        </Dialog>
      </Box>
    </PatientLayout>
  );
}

export default PaymentSuccess;
