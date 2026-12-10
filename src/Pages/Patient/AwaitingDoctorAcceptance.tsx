import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { Box, Button, Typography } from "@mui/material";

import PatientLayout from "../../Layouts/PatientLayout";

type BookingState = {
  doctorId?: string;
  doctorName?: string;
  address?: {
    city: string;
    street: string;
    building: string;
    notes: string;
  };
  visitType?: string;
  selectedTime?: string;
};

type RequestStatus = "pending" | "accepted" | "timeout" | "cancelled";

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

function AwaitingDoctorAcceptance() {
  const navigate = useNavigate();
  const location = useLocation();

  const booking = location.state as BookingState | null;

  const doctorName = booking?.doctorName || "د. سارة أحمد";

  const visitAddress = booking?.address
    ? `${booking.address.city}، ${booking.address.street}، ${booking.address.building}`
    : "حي الروضة، شارع الياسمين، مبنى ١٢";

  const [seconds, setSeconds] = useState(48);
  const [status, setStatus] = useState<RequestStatus>("pending");

  useEffect(() => {
    if (status !== "pending") return;

    let remaining = 48;

    const timer = window.setInterval(() => {
      remaining = Math.max(0, remaining - 1);

      setSeconds(remaining);

      if (remaining === 0) {
        setStatus("timeout");
        window.clearInterval(timer);
      }
    }, 1000);

    return () => window.clearInterval(timer);
  }, [status]);

  const statusText = {
    pending: "بانتظار الرد",
    accepted: "تم قبول الطلب",
    timeout: "انتهت مهلة الرد",
    cancelled: "تم إلغاء الطلب",
  }[status];

  return (
    <PatientLayout>
      <Box
        dir="ltr"
        sx={{
          width: "100%",
          pb: 3,
          minWidth: 0,
        }}
      >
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
          <Typography
            dir="rtl"
            sx={{
              color: "#748D85",
              fontSize: "12px",
            }}
          >
            بوابة المريض / بانتظار قبول الطبيب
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
            بانتظار قبول الطبيب
          </Typography>

          <Typography
            dir="rtl"
            sx={{
              color: "#748D85",
              fontSize: "13px",
            }}
          >
            أرسلنا طلبك إلى {doctorName} · مهلة الرد ٦٠ ثانية
          </Typography>
        </Box>

        {/* العمود الأيسر ملخص الطلب، الأيمن حالة القبول */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "minmax(240px, 0.8fr) minmax(0, 1.5fr)",
            },
            gap: 2,
            alignItems: "start",
          }}
        >
          {/* ملخص الطلب */}
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 2,
            }}
          >
            <Box
              sx={{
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
                  fontWeight: 700,
                  fontSize: "18px",
                }}
              >
                ملخص الطلب
              </Typography>

              {[
                ["رقم الطلب", "#2052"],
                [
                  "نوع الزيارة",
                  booking?.visitType === "clinic"
                    ? "موعد في العيادة"
                    : "زيارة منزلية فورية",
                ],
                ["الطبيب", doctorName],
                ["عنوان الزيارة", visitAddress],
                ["الإجمالي", "٢٧٥ ر.س"],
                ["طريقة الدفع", "دفع إلكتروني آمن"],
              ].map(([label, value]) => (
                <Box
                  key={label}
                  sx={{
                    width: "100%",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    gap: 2,
                  }}
                >
                  <Typography
                    dir="rtl"
                    sx={{
                      color: "#0F241E",
                      fontSize: "12px",
                      textAlign: "left",
                    }}
                  >
                    {value}
                  </Typography>

                  <Typography
                    dir="rtl"
                    sx={{
                      color: "#748D85",
                      fontSize: "12px",
                      textAlign: "right",
                      flexShrink: 0,
                    }}
                  >
                    {label}
                  </Typography>
                </Box>
              ))}
            </Box>

            <Box
              sx={{
                bgcolor: "#EBF3F1",
                borderRadius: "16px",
                p: 2.5,
                display: "flex",
                justifyContent: "flex-end",
              }}
            >
              <Typography
                dir="rtl"
                sx={{
                  color: "#006C4E",
                  fontSize: "12px",
                }}
              >
                يمكن الإلغاء مجاناً قبل انطلاق الطبيب.
              </Typography>
            </Box>
          </Box>

          {/* بطاقة انتظار الطبيب */}
          <Box
            sx={{
              bgcolor: "#FFFFFF",
              border: "1px solid #D5E2DE",
              borderRadius: "16px",
              p: { xs: 2, md: 3 },
              display: "flex",
              flexDirection: "column",
              gap: 2.5,
            }}
          >
            {/* حالة الطلب */}
            <Box
              sx={{
                bgcolor: status === "accepted" ? "#D1FAE5" : "#FFF0DB",
                borderRadius: "24px",
                py: 0.75,
                textAlign: "center",
              }}
            >
              <Typography
                dir="rtl"
                sx={{
                  fontSize: "12px",
                  color: status === "accepted" ? "#006C4E" : "#B56B18",
                }}
              >
                {statusText}
              </Typography>
            </Box>

            {/* العدّاد */}
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-end",
                gap: 1,
              }}
            >
              <Typography
                dir="rtl"
                sx={{
                  color: "#006C4E",
                  fontSize: "30px",
                  fontWeight: 700,
                }}
              >
                {seconds} ثانية
              </Typography>

              <Typography
                dir="rtl"
                sx={{
                  color: "#748D85",
                  fontSize: "13px",
                }}
              >
                الوقت المتبقي لرد الطبيبة
              </Typography>
            </Box>

            {/* شريط التقدم */}
            <Box
              sx={{
                height: "7px",
                width: "100%",
                bgcolor: "#EBF3F1",
                borderRadius: "12px",
                overflow: "hidden",
              }}
            >
              <Box
                sx={{
                  height: "100%",
                  width: `${(seconds / 48) * 100}%`,
                  bgcolor: "#006C4E",
                  borderRadius: "12px",
                  transition: "width 1s linear",
                }}
              />
            </Box>

            {/* مراحل الطلب */}
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 2,
              }}
            >
              {[
                "تم إرسال الطلب",
                `بانتظار قبول ${doctorName}`,
                "تأكيد الحجز وانطلاق الطبيب",
              ].map((step, index) => (
                <Box
                  key={step}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "flex-end",
                    gap: 2,
                  }}
                >
                  <Typography
                    dir="rtl"
                    sx={{
                      color: "#3D5A52",
                      fontSize: "13px",
                    }}
                  >
                    {step}
                  </Typography>

                  <Box
                    sx={{
                      width: "28px",
                      height: "28px",
                      flexShrink: 0,
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      bgcolor: index === 0 ? "#006C4E" : "#EBF3F1",
                      color: index === 0 ? "#FFFFFF" : "#006C4E",
                      fontSize: "12px",
                      fontWeight: 700,
                    }}
                  >
                    {index + 1}
                  </Box>
                </Box>
              ))}
            </Box>

            {/* رسالة توضيحية */}
            <Box
              sx={{
                bgcolor: "#EBF3F1",
                borderRadius: "12px",
                p: 2,
              }}
            >
              <Typography
                dir="rtl"
                sx={{
                  color: "#3D5A52",
                  fontSize: "12px",
                  lineHeight: 2,
                  textAlign: "right",
                }}
              >
                عند انتهاء المهلة دون قبول، نبحث عن طبيب متاح من نفس الأسرة بنفس
                السعر والعنوان فنُنسّقها دون رسوم تحويل. لا يتأكد الحجز قبل قبول
                الطبيب.
              </Typography>
            </Box>

            {/* أزرار المحاكاة */}
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(3, 1fr)",
                },
                gap: 1.5,
              }}
            >
              <Button
                onClick={() => setStatus("cancelled")}
                disabled={status !== "pending"}
                sx={primaryButton}
              >
                إلغاء الطلب
              </Button>

              <Button
                onClick={() => setStatus("accepted")}
                disabled={status !== "pending"}
                sx={secondaryButton}
              >
                محاكاة قبول الطبيبة
              </Button>

              <Button
                onClick={() => {
                  setSeconds(0);
                  setStatus("timeout");
                }}
                disabled={status !== "pending"}
                sx={secondaryButton}
              >
                محاكاة عدم الرد
              </Button>
            </Box>

            {/* نتيجة المحاكاة */}
            {status !== "pending" && (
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
                    color: "#006C4E",
                    fontSize: "13px",
                    fontWeight: 700,
                  }}
                >
                  {status === "accepted"
                    ? "تمت محاكاة قبول الطبيب. لا يوجد حجز حقيقي بعد."
                    : status === "timeout"
                      ? "انتهت المهلة التجريبية دون رد."
                      : "تم إلغاء الطلب التجريبي."}
                </Typography>

                <Button
                  onClick={() => navigate("/patient/doctors")}
                  sx={secondaryButton}
                >
                  العودة إلى قائمة الأطباء
                </Button>
              </Box>
            )}
          </Box>
        </Box>
      </Box>
    </PatientLayout>
  );
}

export default AwaitingDoctorAcceptance;
