import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Alert, Box, Button, Chip, FormHelperText, TextField, ToggleButton, ToggleButtonGroup, Typography } from "@mui/material";
import BeachAccessOutlinedIcon from "@mui/icons-material/BeachAccessOutlined";
import EventNoteOutlinedIcon from "@mui/icons-material/EventNoteOutlined";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import { useNavigate } from "react-router";
import DoctorPageHeader from "../../Components/Doctor/DoctorPageHeader";
import { CARD_GAP, DOCTOR_COLORS, cardSx, iconTileSx, secondaryButtonSx } from "../../Components/Doctor/doctorStyles";
import { currentAvailability, dayBookings } from "../../Utils/doctorAvailabilityMock";
import { WEEK_DAYS, availabilitySchema } from "../../Utils/doctorSchemas";
import type { AvailabilityForm } from "../../Utils/doctorSchemas";
import { toArabic } from "../../Utils/format";

const dayToggleSx = {
  minWidth: 0,
  height: 48,
  borderRadius: "12px !important",
  border: `1px solid ${DOCTOR_COLORS.border} !important`,
  bgcolor: DOCTOR_COLORS.mint,
  color: DOCTOR_COLORS.primaryDark,
  fontWeight: 700,
  "&.Mui-selected": { bgcolor: DOCTOR_COLORS.primary, color: "#FFFFFF" },
  "&.Mui-selected:hover": { bgcolor: DOCTOR_COLORS.primaryDark },
  "&:focus-visible": { outline: `2px solid ${DOCTOR_COLORS.primary}`, outlineOffset: 2 },
} as const;

function DoctorAvailabilityPage() {
  const navigate = useNavigate();
  const [saved, setSaved] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AvailabilityForm>({
    resolver: zodResolver(availabilitySchema),
    defaultValues: currentAvailability,
    mode: "onTouched",
  });

  const onSubmit = async () => {
    // TODO: replace this fake delay with the real save-availability API call
    await new Promise((r) => setTimeout(r, 600));
    setSaved(true);
  };

  return (
    <Box>
      <DoctorPageHeader title="جدول التوافر" subtitle="نظّم مواعيد العيادة والزيارات المنزلية." />

      <Box
        component="form"
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", lg: "minmax(0, 1.7fr) minmax(0, 1fr)" }, gap: CARD_GAP, alignItems: "start" }}
      >
        {/* Main column: the schedule */}
        <Box sx={{ ...cardSx, p: { xs: 2.5, md: 4 } }}>
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 2, flexWrap: "wrap", pb: 2.5, mb: 3, borderBottom: `1px solid ${DOCTOR_COLORS.border}` }}>
            <Typography variant="h6" component="h2" sx={{ fontWeight: 700 }}>
              جدول التوافر
            </Typography>
            <Chip label="متاحة للزيارات المنزلية" size="small" sx={{ bgcolor: "#D5F5E6", color: DOCTOR_COLORS.primaryDark, fontWeight: 600 }} />
          </Box>

          <Controller
            name="days"
            control={control}
            render={({ field }) => (
              <ToggleButtonGroup
                value={field.value}
                onChange={(_e, next: AvailabilityForm["days"]) => field.onChange(next)}
                aria-label="أيام الدوام"
                sx={{ display: "grid", gridTemplateColumns: { xs: "repeat(3, 1fr)", sm: "repeat(4, 1fr)", xl: "repeat(7, 1fr)" }, gap: 1 }}
              >
                {WEEK_DAYS.map((d) => (
                  <ToggleButton key={d.value} value={d.value} sx={dayToggleSx}>
                    {d.label}
                  </ToggleButton>
                ))}
              </ToggleButtonGroup>
            )}
          />
          {errors.days && <FormHelperText error>{errors.days.message}</FormHelperText>}

          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, columnGap: 3, rowGap: 2.5, mt: 3.5 }}>
            <Controller
              name="start"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  type="time"
                  label="بداية الدوام *"
                  error={!!errors.start}
                  helperText={errors.start?.message || "اختر وقتًا قبل نهاية الدوام."}
                  slotProps={{ inputLabel: { shrink: true } }}
                />
              )}
            />
            <Controller
              name="end"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  type="time"
                  label="نهاية الدوام *"
                  error={!!errors.end}
                  helperText={errors.end?.message || "يجب أن تكون النهاية بعد البداية."}
                  slotProps={{ inputLabel: { shrink: true } }}
                />
              )}
            />
            <Controller
              name="slotMinutes"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  value={field.value ?? ""}
                  onChange={(e) => field.onChange(e.target.value === "" ? undefined : Number(e.target.value))}
                  type="number"
                  label="مدة الموعد بالدقائق *"
                  error={!!errors.slotMinutes}
                  helperText={errors.slotMinutes?.message || "١٥–١٢٠ دقيقة؛ لا تسمح بمواعيد متداخلة."}
                  slotProps={{ htmlInput: { min: 15, max: 120, step: 5 } }}
                  sx={{ gridColumn: { md: "1 / -1" } }}
                />
              )}
            />
          </Box>

          {saved && (
            <Alert severity="success" sx={{ mt: 3 }} onClose={() => setSaved(false)}>
              تم حفظ جدول التوافر.
            </Alert>
          )}

          <Box sx={{ display: "flex", flexDirection: { xs: "column", sm: "row" }, gap: 1.5, mt: 4 }}>
            <Button type="submit" variant="contained" size="large" disabled={isSubmitting} sx={{ flex: { sm: 1 } }}>
              {isSubmitting ? "جارٍ الحفظ..." : "حفظ جدول التوافر"}
            </Button>
            <Button
              type="button"
              variant="contained"
              size="large"
              onClick={() => navigate("/doctor/dashboard")}
              sx={{ ...secondaryButtonSx, height: "auto", py: 1.25, px: 4 }}
            >
              العودة إلى لوحة الطبيب
            </Button>
          </Box>
        </Box>

        {/* Side column: context for the schedule */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: CARD_GAP }}>
          <Box sx={cardSx}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.25, mb: 2 }}>
              <Box sx={iconTileSx(DOCTOR_COLORS.primary)}>
                <EventNoteOutlinedIcon />
              </Box>
              <Typography component="h2" sx={{ fontWeight: 700 }}>
                حجوزات {dayBookings.dayLabel}
              </Typography>
            </Box>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.25 }}>
              {dayBookings.items.map((b) => (
                <Box
                  key={b.time}
                  sx={{ display: "flex", alignItems: "center", gap: 1.5, p: 1.5, borderRadius: "10px", bgcolor: DOCTOR_COLORS.mint }}
                >
                  <Typography sx={{ fontWeight: 700, color: "primary.main", fontVariantNumeric: "tabular-nums" }}>
                    <bdi dir="ltr">{toArabic(b.time)}</bdi>
                  </Typography>
                  <Typography>{b.patient}</Typography>
                </Box>
              ))}
            </Box>
          </Box>

          <Box sx={cardSx}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.25, mb: 2 }}>
              <Box sx={iconTileSx(DOCTOR_COLORS.primary)}>
                <BeachAccessOutlinedIcon />
              </Box>
              <Typography component="h2" sx={{ fontWeight: 700 }}>
                إجازة أو يوم محجوب
              </Typography>
            </Box>
            <Controller
              name="timeOff"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  type="date"
                  fullWidth
                  label="التاريخ (اختياري)"
                  slotProps={{ inputLabel: { shrink: true } }}
                />
              )}
            />
            <Box sx={{ display: "flex", gap: 1, alignItems: "flex-start", mt: 2, p: 1.5, borderRadius: "10px", bgcolor: "#FDF3E3", color: "#7A4A00" }}>
              <InfoOutlinedIcon sx={{ fontSize: 20, mt: "2px" }} />
              <Typography variant="body2">لا تُلغِ حجزًا مؤكدًا دون إخطار المريض.</Typography>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default DoctorAvailabilityPage;