import { useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router";
import { Box, Button, Snackbar, Typography } from "@mui/material";

import PatientLayout from "../../Layouts/PatientLayout";

// بيانات أطباء تجريبية
const doctors = {
  sara: "د. سارة أحمد",
  omar: "د. عمر خالد",
  layla: "د. ليلى حسن",
};

// تصميم الزر الأخضر
const primaryButton = {
  bgcolor: "#006C4E",
  color: "#FFFFFF",
  borderRadius: "8px",
  minHeight: "46px",
  fontSize: "13px",
  fontWeight: 700,
  boxShadow: "none",
  textTransform: "none",
  "&:hover": {
    bgcolor: "#075540",
    boxShadow: "none",
  },
};

// تصميم الأزرار الفاتحة
const secondaryButton = {
  bgcolor: "#EBF3F1",
  color: "#075540",
  borderRadius: "8px",
  minHeight: "46px",
  fontSize: "13px",
  fontWeight: 700,
  boxShadow: "none",
  textTransform: "none",
  "&:hover": {
    bgcolor: "#EBF3F1",
    boxShadow: "none",
  },
};

// تصميم حقل العرض
const paymentFieldStyle = {
  width: "100%",
  minHeight: "44px",
  boxSizing: "border-box",
  bgcolor: "#EBF3F1",
  border: "1px solid #D5E2DE",
  borderRadius: "10px",
  px: 2,
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-end",
};

// بيانات الحجز المنقولة من الصفحة السابقة
type BookingState = {
  address?: {
    city: string;
    street: string;
    building: string;
    notes: string;
  };
  visitType?: string;
  selectedTime?: string;
};

function ElectronicPayment() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const doctorId = searchParams.get("doctor") || "sara";

  const doctorName =
    doctors[doctorId as keyof typeof doctors] || "الطبيب المختار";

  const bookingState = location.state as BookingState | null;

  const visitType =
    bookingState?.visitType === "clinic" ? "موعد في العيادة" : "زيارة منزلية";

  const [message] = useState("");
  const [messageOpen, setMessageOpen] = useState(false);

  const handlePayment = () => {
    // محاكاة نجاح الدفع فقط
    // لا يتم خصم أي مبلغ أو الاتصال ببوابة دفع

    navigate(`/patient/payment-success?doctor=${doctorId}`, {
      state: {
        ...bookingState,
        doctorId,
        doctorName,
        simulatedSuccess: true,
      },
    });
  };

  const handlePaymentFailure = () => {
    // محاكاة فشل الدفع دون أي عملية مالية حقيقية
    navigate(`/patient/payment-failure?doctor=${doctorId}`, {
      state: {
        ...bookingState,
        doctorId,
        doctorName,
        simulatedFailure: true,
      },
    });
  };

  // العودة لمراجعة الحجز
  const handleBack = () => {
    navigate(`/patient/booking-review?doctor=${doctorId}`, {
      state: bookingState,
    });
  };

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
              fontSize: {
                xs: "24px",
                md: "28px",
              },
              fontWeight: 700,
              textAlign: "start",
            }}
          >
            الدفع الإلكتروني
          </Typography>

          <Typography
            dir="rtl"
            sx={{
              color: "#748D85",
              fontSize: "13px",
              textAlign: "start",
            }}
          >
            طلب #2048 · {doctorName} · {visitType}
          </Typography>
        </Box>

        {/* البطاقة الرئيسية */}
        <Box
          sx={{
            width: "100%",
            boxSizing: "border-box",
            bgcolor: "#FFFFFF",
            borderRadius: "16px",
            p: {
              xs: 2,
              md: 3,
            },
            display: "flex",
            flexDirection: "column",
            gap: 2,
          }}
        >
          {/* إجمالي الدفع */}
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
              sx={{
                color: "#0F241E",
                fontSize: "22px",
                fontWeight: 700,
                textAlign: "start",
              }}
            >
              الإجمالي ٢٧٥ ر.س
            </Typography>

            <Typography
              dir="rtl"
              sx={{
                color: "#3D5A52",
                fontSize: "13px",
                textAlign: "start",
              }}
            >
              الكشفية ٢٥٠ ر.س · رسوم الخدمة ٢٥ ر.س
            </Typography>
          </Box>

          {/* وسيلة الدفع */}
          <Box
            sx={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
              gap: 1,
            }}
          >
            <Typography
              dir="rtl"
              sx={{
                color: "#0F241E",
                fontSize: "13px",
                textAlign: "start",
              }}
            >
              وسيلة الدفع
            </Typography>

            <Box sx={paymentFieldStyle}>
              <Typography
                dir="rtl"
                sx={{
                  color: "#3D5A52",
                  fontSize: "13px",
                  textAlign: "start",
                }}
              >
                مدى / Visa / Mastercard / Apple Pay
              </Typography>
            </Box>

            <Typography
              dir="rtl"
              sx={{
                color: "#748D85",
                fontSize: "11px",
                textAlign: "start",
              }}
            >
              الدفع الإلكتروني فقط · لا يتوفر دفع نقدي.
            </Typography>
          </Box>

          {/* البطاقة المحفوظة */}
          <Box
            sx={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
              gap: 1,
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
              البطاقة المحفوظة
            </Typography>

            <Box sx={paymentFieldStyle}>
              <Typography
                dir="rtl"
                sx={{
                  color: "#3D5A52",
                  fontSize: "13px",
                  textAlign: "start",
                }}
              >
                مدى •••• 0841
              </Typography>
            </Box>

            <Typography
              dir="rtl"
              sx={{
                color: "#748D85",
                fontSize: "11px",
                textAlign: "start",
              }}
            >
              لن تتم أي عملية خصم فعلية.
            </Typography>
          </Box>

          {/* الأزرار */}
          <Box
            sx={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              gap: 1.5,
            }}
          >
            <Button
              type="button"
              fullWidth
              onClick={handlePayment}
              sx={primaryButton}
            >
              ادفع ٢٧٥ ر.س
            </Button>

            <Button
              type="button"
              fullWidth
              onClick={handlePaymentFailure}
              sx={secondaryButton}
            >
              محاكاة تعذّر الدفع
            </Button>

            <Button
              type="button"
              fullWidth
              onClick={handleBack}
              sx={secondaryButton}
            >
              العودة لمراجعة الحجز
            </Button>
          </Box>
        </Box>

        {/* رسالة العمليات التجريبية */}
        <Snackbar
          open={messageOpen}
          autoHideDuration={3500}
          onClose={() => setMessageOpen(false)}
          message={message}
          anchorOrigin={{
            vertical: "bottom",
            horizontal: "center",
          }}
          slotProps={{
            content: {
              sx: {
                bgcolor: "#EBF3F1",
                color: "#006C4E",
                border: "1px solid #D5E2DE",
                borderRadius: "12px",
                fontFamily: "Tajawal, sans-serif",
                fontSize: "14px",
                fontWeight: 700,
                justifyContent: "center",
                textAlign: "center",
              },
            },
          }}
        />
      </Box>
    </PatientLayout>
  );
}

export default ElectronicPayment;
