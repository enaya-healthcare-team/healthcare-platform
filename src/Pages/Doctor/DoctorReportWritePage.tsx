import { useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Alert, Box, Breadcrumbs, Button, Link, Snackbar, TextField, Tooltip, Typography } from "@mui/material";
import { Link as RouterLink, useLocation, useNavigate, useParams } from "react-router";
import { emptyReport, reportSchema } from "../../Utils/reportSchemas";
import type { ReportForm } from "../../Utils/reportSchemas"
import { visitDetails } from "../../Utils/doctorRequestsMock";
import { cardSx, secondaryButtonSx } from "../../Components/Doctor/doctorStyles";
import StatusBadge from "../../Components/Doctor/StatusBadge";
import { toArabic } from "../../Utils/format";

const CLINICAL_HINT = "أكمل البيانات السريرية وراجعها قبل اعتماد التقرير.";
const VITAL_HINT = "قيمة رقمية بالوحدة الموضحة؛ أكّد القيم غير المعتادة.";

const CHECKLIST = [
  "تأكّد من اكتمال العلامات الحيوية.",
  "راجع التشخيص وجرعات الأدوية.",
  "حدّد الإرشادات وموعد المراجعة.",
  "بعد الاعتماد يظهر التقرير للمريض وتُغلق الزيارة.",
];

const todayIso = () => new Date().toLocaleDateString("en-CA");

function DoctorReportWritePage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();
  // TODO: load the visit and any saved draft by :id from the API
  const visit = visitDetails;
  const returned = (location.state as { report?: ReportForm } | null)?.report;
  const [draftSaved, setDraftSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const {
    register,
    control,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm<ReportForm>({
    resolver: zodResolver(reportSchema),
    defaultValues: returned ?? emptyReport,
    mode: "onTouched",
  });
  const { fields, append } = useFieldArray({ control, name: "medications" });

  const onSubmit = (data: ReportForm) => {
    navigate(`/doctor/requests/${id}/report/review`, { state: { report: data } });
  };

  const handleSaveDraft = () => {
    // TODO: save the draft through the API. Do not keep medical data in browser storage.
    void getValues();
    setDraftSaved(true);
    setError(null);
    setToast("تم حفظ المسودة");
  };

  const onInvalid = () => setError("راجع الحقول المحددة بالأحمر قبل المتابعة.");

  return (
    <Box>
      <Breadcrumbs aria-label="مسار التنقل" sx={{ fontSize: 13, mb: 2 }}>
        <Link component={RouterLink} to="/doctor/dashboard" underline="hover" color="inherit">
          بوابة الطبيب
        </Link>
        <Typography sx={{ fontSize: 13 }}>كتابة التقرير الطبي</Typography>
      </Breadcrumbs>

      <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
        كتابة التقرير الطبي
      </Typography>
      <Typography sx={{ color: "text.secondary", mb: 3 }}>وثّق الزيارة وخطة العلاج والمتابعة</Typography>

      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", lg: "2fr 1fr" }, gap: 2, alignItems: "start" }}>
        {/* Report form */}
        <Box component="form" noValidate onSubmit={handleSubmit(onSubmit, onInvalid)} sx={cardSx}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
            تقرير الزيارة #{toArabic(id ?? visit.id)}
          </Typography>

          <Box role="status" sx={{ mb: 3, textAlign: "center" }}>
            <StatusBadge tone={draftSaved ? "success" : "warning"}>
              {draftSaved ? "مسودة محفوظة" : "مسودة غير محفوظة"}
            </StatusBadge>
          </Box>

          <Typography sx={{ fontWeight: 700, mb: 1.5 }}>العلامات الحيوية</Typography>
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" }, gap: 2, mb: 3 }}>
            <TextField
              label="الحرارة °C"
              placeholder="37.5"
              {...register("temperature")}
              error={!!errors.temperature}
              helperText={errors.temperature?.message ?? VITAL_HINT}
              slotProps={{ htmlInput: { inputMode: "decimal" } }}
            />
            <TextField
              label="ضغط الدم mmHg"
              placeholder="128 / 82"
              {...register("bloodPressure")}
              error={!!errors.bloodPressure}
              helperText={errors.bloodPressure?.message ?? VITAL_HINT}
            />
            <TextField
              label="النبض / دقيقة"
              placeholder="78"
              {...register("pulse")}
              error={!!errors.pulse}
              helperText={errors.pulse?.message ?? VITAL_HINT}
              slotProps={{ htmlInput: { inputMode: "numeric" } }}
            />
          </Box>

          <TextField
            fullWidth
            multiline
            minRows={2}
            label="التشخيص الطبي"
            placeholder="أدخل التشخيص المعتمد بعد فحص المريض"
            {...register("diagnosis")}
            error={!!errors.diagnosis}
            helperText={errors.diagnosis?.message ?? CLINICAL_HINT}
            sx={{ mb: 3 }}
          />

          <Typography sx={{ fontWeight: 700, mb: 1.5 }}>الأدوية الموصى بها</Typography>
          {fields.map((field, index) => (
            <Box key={field.id} sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 2, mb: 2 }}>
              <TextField
                label="اسم الدواء والتركيز"
                placeholder="اسم الدواء"
                {...register(`medications.${index}.name`)}
                error={!!errors.medications?.[index]?.name}
                helperText={errors.medications?.[index]?.name?.message ?? CLINICAL_HINT}
              />
              <TextField
                label="الجرعة والمدة"
                placeholder="الجرعة · التكرار · المدة"
                {...register(`medications.${index}.dosage`)}
                error={!!errors.medications?.[index]?.dosage}
                helperText={errors.medications?.[index]?.dosage?.message ?? CLINICAL_HINT}
              />
            </Box>
          ))}
          <Button
            type="button"
            onClick={() => append({ name: "", dosage: "" })}
            sx={{
              fontWeight: 700,
              mb: 3,
              transition: "box-shadow 150ms, background-color 150ms",
              "@media (prefers-reduced-motion: reduce)": { transition: "none" },
            }}
          >
            + إضافة دواء آخر
          </Button>

          <TextField
            fullWidth
            multiline
            minRows={2}
            label="الإرشادات للمريض"
            placeholder="أدخل تعليمات الرعاية وعلامات الخطر التي تستوجب المراجعة"
            {...register("instructions")}
            error={!!errors.instructions}
            helperText={errors.instructions?.message ?? CLINICAL_HINT}
            sx={{ mb: 3 }}
          />

          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 2, mb: 3 }}>
            <TextField
              label="موعد المتابعة"
              type="date"
              {...register("followUpDate")}
              error={!!errors.followUpDate}
              helperText={errors.followUpDate?.message ?? "تحقّق من البيانات قبل المتابعة."}
              slotProps={{ inputLabel: { shrink: true }, htmlInput: { min: todayIso() } }}
            />
            <TextField
              label="وقت المراجعة"
              type="time"
              {...register("followUpTime")}
              error={!!errors.followUpTime}
              helperText={errors.followUpTime?.message ?? "اختر وقتًا متاحًا؛ النهاية بعد البداية."}
              slotProps={{ inputLabel: { shrink: true } }}
            />
          </Box>

          {error && (
            <Typography role="alert" sx={{ color: "error.main", mb: 2 }}>
              {error}
            </Typography>
          )}

          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "2fr 1fr" }, gap: 2 }}>
            <Button
              type="submit"
              variant="contained"
              sx={{
                minHeight: 52,
                fontWeight: 700,
                transition: "box-shadow 150ms, background-color 150ms",
                "@media (prefers-reduced-motion: reduce)": { transition: "none" },
              }}
            >
              اعتماد التقرير وإنهاء الزيارة
            </Button>
            <Button type="button" variant="contained" onClick={handleSaveDraft} sx={secondaryButtonSx}>
              حفظ المسودة
            </Button>
          </Box>
        </Box>

        {/* Side cards */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <Box sx={cardSx}>
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
              {visit.patient}
            </Typography>
            <Typography variant="body2" sx={{ color: "text.secondary", mb: 2 }}>
              {toArabic(visit.age)} سنة · سجل طبي مرتبط بالزيارة
            </Typography>
            <Box component="ul" sx={{ m: 0, mb: 2, p: 2, listStyle: "disc inside", borderRadius: 3, bgcolor: "primary.light" }}>
              {visit.conditions.map((c) => (
                <li key={c} style={{ padding: "4px 0" }}>
                  {c}
                </li>
              ))}
            </Box>
            {/* TODO: enable once the full health information request page is built */}
            <Tooltip title="ستتوفر هذه الميزة قريبًا">
              <span>
                <Button
                  fullWidth
                  variant="contained"
                  disabled
                  sx={{
                    fontWeight: 700,
                    mb: 2,
                    transition: "box-shadow 150ms, background-color 150ms",
                    "@media (prefers-reduced-motion: reduce)": { transition: "none" },
                  }}
                >
                  طلب المعلومات الكاملة للمريض
                </Button>
              </span>
            </Tooltip>
            <Typography variant="body2" sx={{ color: "text.secondary", mb: 0.5 }}>
              آخر تقرير طبي
            </Typography>
            <Link component={RouterLink} to="/doctor/reports" underline="hover" sx={{ fontWeight: 700, fontSize: 14 }}>
              {visit.lastReportDate} · عرض التقرير ←
            </Link>
          </Box>

          <Box sx={{ ...cardSx, bgcolor: "primary.light" }}>
            <Typography variant="h6" sx={{ fontWeight: 700, color: "primary.main", mb: 2 }}>
              راجع قبل الإنهاء
            </Typography>
            <Box component="ol" sx={{ m: 0, pl: 0, pr: 3, color: "text.secondary", display: "flex", flexDirection: "column", gap: 1.5 }}>
              {CHECKLIST.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </Box>
          </Box>
        </Box>
      </Box>

      <Snackbar
        open={toast !== null}
        autoHideDuration={3000}
        onClose={() => setToast(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert severity="success" role="status" variant="filled" sx={{ fontWeight: 700 }}>
          {toast}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default DoctorReportWritePage;