import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { Box, Button, Snackbar, Typography } from "@mui/material";
import { useNavigate, useSearchParams } from "react-router";
import PatientLayout from "../../Layouts/PatientLayout";

type AddressForm = {
  city: string;
  street: string;
  building: string;
  notes: string;
};

const addressFields: {
  key: keyof AddressForm;
  label: string;
  helper: string;
  required: boolean;
}[] = [
  {
    key: "city",
    label: "المدينة",
    helper: "أدخل مدينة ضمن نطاق الخدمة.",
    required: true,
  },
  {
    key: "street",
    label: "الحي والشارع",
    helper: "عنوان واضح ضمن نطاق التغطية.",
    required: true,
  },
  {
    key: "building",
    label: "المبنى والطابق",
    helper: "أضف تفاصيل تسهّل الوصول.",
    required: true,
  },
  {
    key: "notes",
    label: "ملاحظات الوصول (اختياري)",
    helper: "قد تساعد ملاحظاتك على معرفة الموقع.",
    required: false,
  },
];

function VisitAddress() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const doctorId = searchParams.get("doctor") || "sara";
  const [address, setAddress] = useState<AddressForm>({
    city: "الرياض",
    street: "حي الروضة، شارع الياسمين",
    building: "مبنى ١٢، الطابق الثاني",
    notes: "بجانب الصيدلية",
  });

  const [message, setMessage] = useState("");
  const [messageOpen, setMessageOpen] = useState(false);

  const showMessage = (text: string) => {
    setMessage(text);
    setMessageOpen(true);
  };

  const updateAddress = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;

    setAddress((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // طلب إذن الموقع فقط عند ضغط المستخدم
  const handleCurrentLocation = () => {
    if (!navigator.geolocation) {
      showMessage("المتصفح لا يدعم تحديد الموقع.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      () => {
        showMessage("تم تحديد الموقع. يرجى تأكيد العنوان المكتوب يدوياً.");
      },
      () => {
        showMessage("تعذّر تحديد الموقع. يمكنك إدخال العنوان يدوياً.");
      },
      {
        enableHighAccuracy: false,
        timeout: 10000,
      },
    );
  };

  // التحقق من الحقول قبل المتابعة

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (
      !address.city.trim() ||
      !address.street.trim() ||
      !address.building.trim()
    ) {
      showMessage("يرجى تعبئة حقول العنوان المطلوبة.");
      return;
    }

    navigate(`/patient/booking-review?doctor=${doctorId}`, {
      state: {
        address: { ...address },
      },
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
              fontSize: { xs: "24px", md: "28px" },
              fontWeight: 700,
              textAlign: "start",
            }}
          >
            عنوان الزيارة
          </Typography>

          <Typography
            dir="rtl"
            sx={{
              color: "#748D85",
              fontSize: "13px",
              textAlign: "start",
            }}
          >
            حدّد موقعاً دقيقاً ليصل الطبيب إليك.
          </Typography>
        </Box>

        {/* بطاقة العنوان */}
        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{
            width: "100%",
            boxSizing: "border-box",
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
            dir="rtl"
            sx={{
              color: "#0F241E",
              fontSize: "17px",
              fontWeight: 700,
              alignSelf: "flex-end",
            }}
          >
            عنوان الزيارة
          </Typography>

          {/* استخدام الموقع الحالي */}
          <Button
            type="button"
            fullWidth
            onClick={handleCurrentLocation}
            sx={{
              bgcolor: "#EBF3F1",
              color: "#075540",
              borderRadius: "9px",
              minHeight: "44px",
              fontSize: "13px",
              fontWeight: 700,
              textTransform: "none",
              "&:hover": {
                bgcolor: "#EBF3F1",
              },
            }}
          >
            استخدام موقعي الحالي
          </Button>

          <Typography
            dir="rtl"
            sx={{
              alignSelf: "flex-end",
              fontSize: "12px",
              color: "#748D85",
              textAlign: "start",
            }}
          >
            لن نطلب إذن الموقع إلا بعد اختيارك، ويمكنك إدخال العنوان يدوياً.
          </Typography>

          {/* حقول العنوان */}
          {addressFields.map((field) => (
            <Box
              key={field.key}
              sx={{
                width: "100%",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-end",
                gap: 1,
              }}
            >
              <Typography
                component="label"
                htmlFor={field.key}
                dir="rtl"
                sx={{
                  color: "#0F241E",
                  fontSize: "13px",
                  fontWeight: 600,
                }}
              >
                {field.label}
                {field.required ? " *" : ""}
              </Typography>

              <Box
                component="input"
                id={field.key}
                name={field.key}
                type="text"
                dir="rtl"
                value={address[field.key]}
                onChange={updateAddress}
                required={field.required}
                sx={{
                  boxSizing: "border-box",
                  width: "100%",
                  minHeight: "44px",
                  border: "1px solid #D5E2DE",
                  borderRadius: "10px",
                  bgcolor: "#EBF3F1",
                  px: 2,
                  color: "#3D5A52",
                  fontFamily: "Tajawal, sans-serif",
                  fontSize: "13px",
                  textAlign: "start",
                  outline: "none",
                  "&:focus": {
                    borderColor: "#006C4E",
                  },
                }}
              />

              <Typography
                dir="rtl"
                sx={{
                  alignSelf: "flex-end",
                  color: "#748D85",
                  fontSize: "11px",
                  textAlign: "start",
                }}
              >
                {field.helper}
              </Typography>
            </Box>
          ))}

          {/* التنبيه */}
          <Box
            sx={{
              width: "100%",
              bgcolor: "#FFF0DB",
              borderRadius: "20px",
              py: 0.75,
            }}
          >
            <Typography
              dir="rtl"
              sx={{
                textAlign: "center",
                color: "#B56B18",
                fontSize: "11px",
              }}
            >
              عند رفض الموقع يُرجى إدخال العنوان يدوياً
            </Typography>
          </Box>

          {/* تأكيد العنوان */}
          <Button
            type="submit"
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
              textTransform: "none",
              "&:hover": {
                bgcolor: "#075540",
                boxShadow: "none",
              },
            }}
          >
            تأكيد العنوان والمتابعة
          </Button>
        </Box>

        {/* رسالة التفاعل */}
        <Snackbar
          open={messageOpen}
          autoHideDuration={3000}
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
                textAlign: "center",
                justifyContent: "center",
              },
            },
          }}
        />
      </Box>
    </PatientLayout>
  );
}

export default VisitAddress;
