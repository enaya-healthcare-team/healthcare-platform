import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Box, Button, MenuItem, TextField, Typography } from "@mui/material";
import { useNavigate } from "react-router";
import VerificationSteps from "../../Components/Doctor/VerificationSteps";
import DocumentRow from "../../Components/Doctor/DocumentRow";
import DoctorPageHeader from "../../Components/Doctor/DoctorPageHeader";
import { CARD_GAP, cardSx } from "../../Components/Doctor/doctorStyles";
import { SPECIALTIES, doctorProfileSchema } from "../../Utils/doctorSchemas";
import type { DoctorProfileForm } from "../../Utils/doctorSchemas";

// TODO: replace these mock documents with the real uploaded files from the API
const DOCUMENTS: { title: string; fileType: string; size: string }[] = [
  { title: "شهادة مزاولة المهنة", fileType: "PDF", size: "1.4 MB" },
  { title: "شهادة الاختصاص", fileType: "PDF", size: "2.1 MB" },
  { title: "وثيقة إثبات الهوية", fileType: "JPG", size: "1.8 MB" },
];

function VerificationPage() {
  const navigate = useNavigate();
  // TODO: read this from the API (true when the request is already under review)
  const [submitted, setSubmitted] = useState(true);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<DoctorProfileForm>({
    resolver: zodResolver(doctorProfileSchema),
    // TODO: replace these mock values with the doctor's saved data
    defaultValues: { specialty: "طب الأسرة", licenseNumber: "MD-2026-0841" },
    mode: "onTouched",
  });

  const onSubmit = async (data: DoctorProfileForm) => {
    // TODO: replace this fake delay with the real submit-for-review API call
    await new Promise((r) => setTimeout(r, 800));
    reset(data); // The saved values become the new baseline
    setSubmitted(true);
  };

  const alreadySent = submitted && !isDirty;

  return (
    <Box>
      <DoctorPageHeader
        breadcrumbs={[
          { label: "بوابة الطبيب", to: "/doctor/dashboard" },
          { label: "توثيق حساب الطبيب" },
        ]}
        title="توثيق حساب الطبيب"
        subtitle="أكمل وثائقك لبدء استقبال المرضى"
      />

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "2fr 1fr" },
          gap: CARD_GAP,
          alignItems: "start",
        }}
      >
        {/* Right (wide) column: professional data and documents */}
        <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate sx={cardSx}>
          <Typography variant="h6" component="h2" sx={{ fontWeight: 700, mb: 2 }}>
            البيانات المهنية
          </Typography>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
              gap: 2,
              mb: 4,
            }}
          >
            <Controller
              name="specialty"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  select
                  fullWidth
                  label="الاختصاص الطبي *"
                  error={!!errors.specialty}
                  helperText={errors.specialty?.message || "تحقّق من البيانات قبل المتابعة."}
                >
                  {SPECIALTIES.map((name) => (
                    <MenuItem key={name} value={name}>
                      {name}
                    </MenuItem>
                  ))}
                </TextField>
              )}
            />
            <Controller
              name="licenseNumber"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  label="رقم الترخيص المهني *"
                  placeholder="MD-2026-0841"
                  error={!!errors.licenseNumber}
                  helperText={errors.licenseNumber?.message || "أدخل رقم الترخيص المطابق للوثيقة."}
                  slotProps={{ htmlInput: { dir: "ltr", style: { textAlign: "right" } } }}
                />
              )}
            />
          </Box>

          <Typography variant="h6" component="h2" sx={{ fontWeight: 700, mb: 2 }}>
            الشهادات والوثائق
          </Typography>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5, mb: 2 }}>
            {DOCUMENTS.map((doc) => (
              <DocumentRow
                key={doc.title}
                title={doc.title}
                fileType={doc.fileType}
                size={doc.size}
              />
            ))}
          </Box>

          <Typography variant="body2" sx={{ color: "text.secondary", mb: 3 }}>
            الصيغ المقبولة: PDF، JPG، PNG · حتى 10 ميغابايت للملف
          </Typography>

          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 2 }}>
            <Button
              type="submit"
              variant="contained"
              size="large"
              disabled={alreadySent || isSubmitting}
              sx={{ "&.Mui-disabled": { bgcolor: "#d3e3dc", color: "primary.main" } }}
            >
              {isSubmitting
                ? "جارٍ الإرسال..."
                : alreadySent
                  ? "تم إرسال الطلب للمراجعة"
                  : "إرسال الطلب للمراجعة"}
            </Button>
            <Button
              type="button"
              variant="contained"
              size="large"
              onClick={() => navigate("/doctor/dashboard")}
              sx={{
                bgcolor: "primary.light",
                color: "primary.main",
                boxShadow: "none",
                "&:hover": { bgcolor: "#d3e3dc", boxShadow: "none" },
              }}
            >
              الانتقال للرئيسية
            </Button>
          </Box>
        </Box>

        {/* Left (narrow) column: status and a short note */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
          <VerificationSteps />
          <Box sx={{ p: 3, borderRadius: cardSx.borderRadius, bgcolor: "primary.light" }}>
            <Typography variant="h6" component="h2" sx={{ fontWeight: 700, color: "primary.main", mb: 1 }}>
              قبل بدء العمل
            </Typography>
            <Typography sx={{ color: "text.secondary" }}>
              لن تستقبل طلبات المرضى قبل موافقة الإدارة وتفعيل الحساب. سيصلك إشعار عند تحديث حالة التحقق.
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default VerificationPage;