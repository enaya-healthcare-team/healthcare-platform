import { useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router";
import { Box, Button, Snackbar, Typography } from "@mui/material";

import PatientLayout from "../../Layouts/PatientLayout";

type PaymentState = {
  simulatedFailure?: boolean;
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

function PaymentFailure() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const payment = location.state as PaymentState | null;

  const doctorId = payment?.doctorId || searchParams.get("doctor") || "sara";

  const [message, setMessage] = useState("");
  const [messageOpen, setMessageOpen] = useState(false);

  const showMessage = (text: string) => {
    setMessage(text);
    setMessageOpen(true);
  };

  // التحقق تجريبي، وليس اتصالاً ببوابة الدفع
  const handleCheckStatus = () => {
    showMessage(
      "هذه عملية تجريبية. التحقق الفعلي من حالة الدفع غير مفعّل بعد.",
    );
  };

  // العودة لصفحة الدفع مع الاحتفاظ بمعلومات الحجز
  const handleChangePayment = () => {
    navigate(`/patient/payment?doctor=${doctorId}`, {
      state: payment,
    });
  };

  // رسالة توضيحية لحين ربط خدمة دعم الدفع
  const handleSupport = () => {
    showMessage("دعم الدفع غير مربوط بعد. سيتم تفعيله مع نظام Backend.");
  };

  if (!payment?.simulatedFailure) {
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
            تعذّر إتمام الدفع
          </Typography>

          <Typography
            dir="rtl"
            sx={{
              color: "#748D85",
              fontSize: "13px",
            }}
          >
            لم تُسجّل دفعة ناجحة. تحقق من حالة العملية قبل المحاولة.
          </Typography>
        </Box>

        {/* بطاقة تعذّر الدفع */}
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
            component="h2"
            dir="rtl"
            sx={{
              alignSelf: "flex-end",
              color: "#0F241E",
              fontSize: "18px",
              fontWeight: 700,
            }}
          >
            تعذّر إتمام الدفع
          </Typography>

          {/* حالة الدفع */}
          <Box
            sx={{
              width: "100%",
              bgcolor: "#EBF3F1",
              borderRadius: "24px",
              py: 0.75,
            }}
          >
            <Typography
              dir="rtl"
              sx={{
                textAlign: "center",
                color: "#3D5A52",
                fontSize: "12px",
              }}
            >
              الدفع غير مكتمل
            </Typography>
          </Box>

          {/* المبلغ ورقم الزيارة */}
          <Typography
            dir="rtl"
            sx={{
              alignSelf: "flex-end",
              color: "#0F241E",
              fontSize: "20px",
              fontWeight: 700,
            }}
          >
            ٢٧٥ ر.س · زيارة #2031
          </Typography>

          {/* رسالة التنبيه */}
          <Typography
            dir="rtl"
            sx={{
              alignSelf: "flex-end",
              color: "#3D5A52",
              fontSize: "13px",
              lineHeight: 2,
              textAlign: "start",
            }}
          >
            إذا ظهر خصم في البنك، لا تكرّر الدفع. انتظر تحديث الحالة أو تواصل مع
            الدعم باستخدام رقم الزيارة.
          </Typography>

          {/* أزرار الإجراءات */}
          <Box
            sx={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              gap: 1.5,
            }}
          >
            <Button fullWidth onClick={handleCheckStatus} sx={primaryButton}>
              التحقق من حالة الدفع
            </Button>

            <Button
              fullWidth
              onClick={handleChangePayment}
              sx={secondaryButton}
            >
              تغيير وسيلة الدفع
            </Button>

            <Button fullWidth onClick={handleSupport} sx={secondaryButton}>
              التواصل مع دعم الدفع
            </Button>
          </Box>
        </Box>

        {/* رسائل العمليات التجريبية */}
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

export default PaymentFailure;
