import { useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Alert, Box, Button, Chip, FormHelperText, TextField, ToggleButton, ToggleButtonGroup, Typography } from "@mui/material";
import BeachAccessOutlinedIcon from "@mui/icons-material/BeachAccessOutlined";
import EventBusyOutlinedIcon from "@mui/icons-material/EventBusyOutlined";
import EventNoteOutlinedIcon from "@mui/icons-material/EventNoteOutlined";
import WarningAmberOutlinedIcon from "@mui/icons-material/WarningAmberOutlined";
import { useNavigate } from "react-router";
import DoctorPageHeader from "../../Components/Doctor/DoctorPageHeader";
import StatusBadge from "../../Components/Doctor/StatusBadge";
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

// Local date as yyyy-mm-dd, used to reject blocked days before today.
const todayIso = () => {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
};

// Weekday keys ordered to match the JS Date#getDay() index (0 = Sunday).
const WEEKDAY_BY_JS_DAY = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"] as const;

// Weekday key (sat..fri) for a yyyy-mm-dd date.
const weekdayOfIso = (iso: string) => {
  const [year, month, day] = iso.split("-").map(Number);
  return WEEKDAY_BY_JS_DAY[new Date(year, month - 1, day).getDay()];
};

// Weekday of the mock booking day, derived from its Arabic label.
const BOOKING_WEEKDAY = WEEK_DAYS.find((d) => d.label === dayBookings.dayLabel)?.value;

// Blocked-day row label: Arabic weekday followed by the Arabic-Indic date.
const formatBlockedDate = (iso: string) => {
  const weekday = WEEK_DAYS.find((d) => d.value === weekdayOfIso(iso))?.label ?? "";
  return `${weekday} ${toArabic(iso)}`;
};

// Block date is validated on its own, separate from the schedule form.
const blockSchema = z.object({
  date: z.string().superRefine((value, ctx) => {
    if (!value) {
      ctx.addIssue({ code: "custom", message: "اختر تاريخ الإجازة." });
      return;
    }
    if (value < todayIso()) {
      ctx.addIssue({ code: "custom", message: "اختر تاريخًا قادمًا." });
    }
  }),
});

type BlockForm = z.infer<typeof blockSchema>;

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

  const {
    control: blockControl,
    handleSubmit: handleBlockSubmit,
    setError: setBlockError,
    reset: resetBlock,
    formState: { errors: blockErrors, isSubmitting: isBlocking },
  } = useForm<BlockForm>({
    resolver: zodResolver(blockSchema),
    defaultValues: { date: "" },
    mode: "onTouched",
  });

  // Days the doctor has blocked himself (kept in local state for now).
  // TODO: load the blocked days from the API
  const [blockedDays, setBlockedDays] = useState<string[]>([]);
  const [blockedNotice, setBlockedNotice] = useState(false);

  const blockDate = useWatch({ control: blockControl, name: "date" });
  const hasBookingConflict = Boolean(blockDate) && BOOKING_WEEKDAY === weekdayOfIso(blockDate);

  const onSubmit = async () => {
    // TODO: replace this fake delay with the real save-availability API call
    await new Promise((r) => setTimeout(r, 600));
    setSaved(true);
  };

  const onSubmitBlock = async ({ date }: BlockForm) => {
    if (blockedDays.includes(date)) {
      setBlockError("date", { type: "manual", message: "هذا اليوم محجوب مسبقًا." });
      return;
    }
    // TODO: replace this fake delay with the real block-day API call
    await new Promise((r) => setTimeout(r, 600));
    setBlockedDays((prev) => [...prev, date]);
    setBlockedNotice(true);
    resetBlock({ date: "" });
  };

  return (
    <Box>
      <DoctorPageHeader title="جدول التوافر" subtitle="نظّم مواعيد العيادة والزيارات المنزلية." />

      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", lg: "minmax(0, 1.7fr) minmax(0, 1fr)" }, gap: CARD_GAP, alignItems: "start" }}>
        {/* Main column (visual right in RTL): the schedule, then the blocked days */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: CARD_GAP }}>
          <Box
            component="form"
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            sx={{ ...cardSx, p: { xs: 2.5, md: 4 } }}
          >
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

          <Box sx={cardSx}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.25, mb: 2 }}>
              <Box sx={iconTileSx(DOCTOR_COLORS.primary)}>
                <EventBusyOutlinedIcon />
              </Box>
              <Typography component="h2" sx={{ fontWeight: 700 }}>
                الأيام المحجوبة
              </Typography>
              <Chip label={toArabic(blockedDays.length)} size="small" sx={{ ms: "auto", bgcolor: DOCTOR_COLORS.mint, color: DOCTOR_COLORS.primaryDark, fontWeight: 700 }} />
            </Box>
            {blockedDays.length === 0 ? (
              <Typography variant="body2" sx={{ color: DOCTOR_COLORS.slate }}>
                لا توجد أيام محجوبة.
              </Typography>
            ) : (
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1.25 }}>
                {blockedDays.map((date) => (
                  <Box
                    key={date}
                    sx={{ display: "flex", flexDirection: { xs: "column", sm: "row" }, alignItems: { xs: "flex-start", sm: "center" }, gap: 1.5, p: 1.5, borderRadius: "10px", bgcolor: DOCTOR_COLORS.mint }}
                  >
                    <Typography sx={{ fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>{formatBlockedDate(date)}</Typography>
                    <StatusBadge tone="neutral">محجوب</StatusBadge>
                    <Button
                      type="button"
                      size="small"
                      variant="text"
                      aria-label="إلغاء حجب اليوم"
                      onClick={() => setBlockedDays((prev) => prev.filter((d) => d !== date))}
                      sx={{ ms: { xs: 0, sm: "auto" } }}
                    >
                      إلغاء الحجب
                    </Button>
                  </Box>
                ))}
              </Box>
            )}
          </Box>
        </Box>

        {/* Side column (visual left in RTL): today's bookings, then the block-day card */}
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

          <Box component="form" onSubmit={handleBlockSubmit(onSubmitBlock)} noValidate sx={cardSx}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.25, mb: 2 }}>
              <Box sx={iconTileSx(DOCTOR_COLORS.primary)}>
                <BeachAccessOutlinedIcon />
              </Box>
              <Typography component="h2" sx={{ fontWeight: 700 }}>
                إجازة أو يوم محجوب
              </Typography>
            </Box>
            <Controller
              name="date"
              control={blockControl}
              render={({ field }) => (
                <TextField
                  {...field}
                  type="date"
                  fullWidth
                  label="تاريخ الإجازة *"
                  error={!!blockErrors.date}
                  helperText={blockErrors.date?.message}
                  slotProps={{ inputLabel: { shrink: true } }}
                />
              )}
            />
            {hasBookingConflict && (
              <Box sx={{ display: "flex", gap: 1, alignItems: "flex-start", mt: 1.5, color: "#B45309" }}>
                <WarningAmberOutlinedIcon sx={{ fontSize: 18, mt: "2px" }} />
                <Typography variant="body2">لديك حجوزات مؤكدة في هذا اليوم. لا تُلغِها دون إخطار المريض.</Typography>
              </Box>
            )}
            <Box sx={{ display: "flex", gap: 1, alignItems: "flex-start", mt: 1.5, color: DOCTOR_COLORS.slate }}>
              <WarningAmberOutlinedIcon sx={{ fontSize: 18, mt: "2px" }} />
              <Typography variant="body2">لا تُلغِ حجزًا مؤكدًا دون إخطار المريض.</Typography>
            </Box>

            <Button
              type="button"
              variant="contained"
              fullWidth
              disabled={isBlocking}
              onClick={handleBlockSubmit(onSubmitBlock)}
              sx={{ ...secondaryButtonSx, mt: 2 }}
            >
              {isBlocking ? "جارٍ الحجب..." : "حجب هذا اليوم"}
            </Button>
            {blockedNotice && (
              <Alert severity="success" sx={{ mt: 2 }} onClose={() => setBlockedNotice(false)}>
                تم حجب هذا اليوم. لن تصلك حجوزات جديدة فيه.
              </Alert>
            )}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default DoctorAvailabilityPage;
