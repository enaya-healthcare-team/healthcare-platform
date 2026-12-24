import { useState } from "react";
import type { ReactNode } from "react";
import {
  Alert,
  Box,
  Button,
  Link,
  Snackbar,
  Switch,
  Typography,
} from "@mui/material";
import { Link as RouterLink, useNavigate } from "react-router";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import PaymentsOutlinedIcon from "@mui/icons-material/PaymentsOutlined";
import TrendingUpOutlinedIcon from "@mui/icons-material/TrendingUpOutlined";
import AccountBalanceWalletOutlinedIcon from "@mui/icons-material/AccountBalanceWalletOutlined";
import AssignmentOutlinedIcon from "@mui/icons-material/AssignmentOutlined";
import EventAvailableOutlinedIcon from "@mui/icons-material/EventAvailableOutlined";
import TaskAltOutlinedIcon from "@mui/icons-material/TaskAltOutlined";
import HourglassTopOutlinedIcon from "@mui/icons-material/HourglassTopOutlined";
import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import MonitorHeartOutlinedIcon from "@mui/icons-material/MonitorHeartOutlined";
import MedicalServicesOutlinedIcon from "@mui/icons-material/MedicalServicesOutlined";
import MedicationOutlinedIcon from "@mui/icons-material/MedicationOutlined";
import BloodtypeOutlinedIcon from "@mui/icons-material/BloodtypeOutlined";
import BiotechOutlinedIcon from "@mui/icons-material/BiotechOutlined";
import HealthAndSafetyOutlinedIcon from "@mui/icons-material/HealthAndSafetyOutlined";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import Diversity3OutlinedIcon from "@mui/icons-material/Diversity3Outlined";
import ChildCareOutlinedIcon from "@mui/icons-material/ChildCareOutlined";
import PsychologyOutlinedIcon from "@mui/icons-material/PsychologyOutlined";
import HealingOutlinedIcon from "@mui/icons-material/HealingOutlined";
import WorkspacePremiumOutlinedIcon from "@mui/icons-material/WorkspacePremiumOutlined";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import { currentDoctor } from "../../Utils/doctorMock";
import {
  BarChart,
  DonutChart,
  LineChart,
} from "../../Components/Doctor/DashboardCharts";
import type { DonutSegment } from "../../Components/Doctor/DashboardCharts";
import DoctorPageHeader from "../../Components/Doctor/DoctorPageHeader";
import {
  CARD_GAP,
  CARD_PADDING,
  DOCTOR_COLORS,
  HERO_BG,
  PAGE_SECTION_GAP,
  cardSx,
  helperTextSx,
  iconTileSx,
} from "../../Components/Doctor/doctorStyles";
import { toArabic } from "../../Utils/format";
import {
  LAST_TRANSFER,
  WALLET,
  WALLET_BALANCE,
  money,
} from "../../Utils/doctorWalletMock";
import { currentAvailability } from "../../Utils/doctorAvailabilityMock";
import { WEEK_DAYS } from "../../Utils/doctorSchemas";
import { useAuth } from "../../Hooks/useAuth";

// TODO: replace all the mock figures below with real values from the API
// Monthly visits, oldest → newest: حزيران، تموز، آب، أيلول، تشرين الأول، تشرين الثاني.
const MONTHLY_VISITS_SERIES = [18, 22, 20, 24, 25, 31];
const TOTAL_VISITS = MONTHLY_VISITS_SERIES.reduce(
  (sum, visits) => sum + visits,
  0,
);
const MONTHLY_VISITS = MONTHLY_VISITS_SERIES[MONTHLY_VISITS_SERIES.length - 1];

const STATS: { label: string; value: string; note: string; icon: ReactNode }[] =
  [
    {
      label: "أرباح اليوم",
      value: money(675),
      note: "٣ زيارات مكتملة",
      icon: <PaymentsOutlinedIcon aria-hidden />,
    },
    {
      label: "صافي أرباح الشهر",
      value: money(10800),
      note: `${toArabic(MONTHLY_VISITS)} زيارة مكتملة`,
      icon: <TrendingUpOutlinedIcon aria-hidden />,
    },
    {
      label: "رصيد المحفظة",
      value: money(WALLET_BALANCE),
      note: "متاح للتحويل",
      icon: <AccountBalanceWalletOutlinedIcon aria-hidden />,
    },
  ];

// Read-only schedule summary, sourced from the same mock/constants as the availability page.
const SCHEDULE_DAYS = currentAvailability.days
  .map((value) => WEEK_DAYS.find((day) => day.value === value)?.label ?? "")
  .filter((label) => label !== "")
  .join(" · ");
// Formats a 24-hour "HH:mm" value as Arabic 12-hour time, e.g. "14:00" → "٢:٠٠ م".
const toArabicTime = (value: string) => {
  const [hours, minutes] = value.split(":").map(Number);
  const period = hours < 12 ? "ص" : "م";
  const hour12 = hours % 12 === 0 ? 12 : hours % 12;
  return `${toArabic(hour12)}:${toArabic(String(minutes).padStart(2, "0"))} ${period}`;
};
const SCHEDULE_HOURS = `${toArabicTime(currentAvailability.start)} – ${toArabicTime(currentAvailability.end)}`;
const CLINIC_BOOKINGS = [
  { time: "١١:٣٠ ص", patient: "ليلى حسن", type: "حجز عيادة" },
  { time: "١٢:٣٠ م", patient: "خالد محمود", type: "حجز عيادة" },
];

const ACTIVITY: {
  label: string;
  value: string;
  note: string;
  icon: ReactNode;
}[] = [
  {
    label: "الطلبات",
    value: "١٢",
    note: "طلبات اليوم",
    icon: <AssignmentOutlinedIcon aria-hidden />,
  },
  {
    label: "الزيارات",
    value: toArabic(MONTHLY_VISITS),
    note: "زيارات هذا الشهر",
    icon: <EventAvailableOutlinedIcon aria-hidden />,
  },
  {
    label: "مرضى تم معالجتهم",
    value: "٣٦",
    note: "هذا الشهر",
    icon: <HealthAndSafetyOutlinedIcon aria-hidden />,
  },
  {
    label: "مرضى تحت المتابعة",
    value: "١٨",
    note: "متابعة مستمرة",
    icon: <MonitorHeartOutlinedIcon aria-hidden />,
  },
];

// TODO: replace the status breakdown with the real values from the API
const STATUS_BREAKDOWN: DonutSegment[] = [
  {
    label: "مكتملة",
    percent: 76,
    color: DOCTOR_COLORS.primary,
    shape: "circle",
    icon: <TaskAltOutlinedIcon />,
  },
  {
    label: "قيد الانتظار",
    percent: 14,
    color: DOCTOR_COLORS.slate,
    shape: "circle",
    icon: <HourglassTopOutlinedIcon />,
  },
  {
    label: "ملغاة",
    percent: 10,
    color: DOCTOR_COLORS.danger,
    shape: "diamond",
    icon: <CancelOutlinedIcon />,
  },
];

// Shown right-to-left (first entry is drawn at the right), Saturday → Friday.
const WEEK_LABELS = [
  "السبت",
  "الأحد",
  "الإثنين",
  "الثلاثاء",
  "الأربعاء",
  "الخميس",
  "الجمعة",
];
const WEEK_VISITS = [5, 4, 6, 4, 5, 4, 2];
const WEEK_POINTS = WEEK_LABELS.map((label, index) => ({
  label,
  value: WEEK_VISITS[index],
}));

// Shown right-to-left: the oldest month (حزيران) on the right, the newest (تشرين الثاني) on the left.
const MONTH_LABELS = [
  "حزيران",
  "تموز",
  "آب",
  "أيلول",
  "تشرين الأول",
  "تشرين الثاني",
];
const MONTH_POINTS = MONTHLY_VISITS_SERIES.map((value, index) => ({
  label: MONTH_LABELS[index],
  value,
}));

// Decorative icon for the hero specialty chip, picked from the specialty name.
// Family medicine is the mock default; anything unknown falls back to HealingOutlined.
function getSpecialtyIcon(specialty: string) {
  const sx = { fontSize: 16 };
  if (specialty.includes("الأسرة"))
    return <Diversity3OutlinedIcon aria-hidden sx={sx} />;
  if (specialty.includes("قلب"))
    return <MonitorHeartOutlinedIcon aria-hidden sx={sx} />;
  if (specialty.includes("أطفال"))
    return <ChildCareOutlinedIcon aria-hidden sx={sx} />;
  if (specialty.includes("نفس"))
    return <PsychologyOutlinedIcon aria-hidden sx={sx} />;
  return <HealingOutlinedIcon aria-hidden sx={sx} />;
}

// Frosted pill used for the hero meta chips (white text on the dark aurora surface).
const heroChipSx = {
  display: "inline-flex",
  alignItems: "center",
  gap: 0.75,
  height: 30,
  borderRadius: "999px",
  px: 1.25,
  fontSize: 13,
  fontWeight: 700,
  color: "#FFFFFF",
  bgcolor: "rgba(255,255,255,0.12)",
  border: "1px solid rgba(255,255,255,0.28)",
  backdropFilter: "blur(14px)",
  "@supports not (backdrop-filter: blur(1px))": {
    bgcolor: "rgba(255,255,255,0.18)",
  },
  "@media (prefers-reduced-transparency: reduce)": {
    bgcolor: "rgba(255,255,255,0.14)",
    backdropFilter: "none",
  },
} as const;
const chartCardSx = { ...cardSx, display: "flex", flexDirection: "column" };
const chartBodySx = {
  flex: 1,
  minWidth: 0,
  display: "flex",
  flexDirection: "column",
};
// Chart subtitles: neutral, never bold/green, clamped to two lines and given a
// reserved height so the three cards keep identical inner spacing.
const chartSubtitleSx = {
  color: "text.secondary",
  fontSize: 14,
  fontWeight: 400,
  lineHeight: 1.5,
  minHeight: 42,
  mb: 2,
  display: "-webkit-box",
  WebkitLineClamp: 2,
  WebkitBoxOrient: "vertical",
  overflow: "hidden",
} as const;

function IconTile({ children }: { children: ReactNode }) {
  return <Box sx={iconTileSx(DOCTOR_COLORS.primary)}>{children}</Box>;
}

interface StatCardProps {
  icon: ReactNode;
  label: string;
  value: string;
  note: string;
}

function StatCard({ icon, label, value, note }: StatCardProps) {
  return (
    <Box sx={{ ...cardSx, p: { xs: CARD_PADDING, md: 3.5 } }}>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1,
          mb: { xs: 1, md: 2.5 },
        }}
      >
        <IconTile>{icon}</IconTile>
        <Typography sx={{ color: "text.secondary" }}>{label}</Typography>
      </Box>
      <Typography
        sx={{
          fontWeight: 700,
          fontSize: { xs: 28, md: 34 },
          lineHeight: 1.2,
          mb: { xs: 0.5, md: 1.5 },
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {value}
      </Typography>
      <Typography sx={helperTextSx}>{note}</Typography>
    </Box>
  );
}

function DoctorDashboardPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [available, setAvailable] = useState(true);
  const [toast, setToast] = useState<string | null>(null);

  const heroDate = new Intl.DateTimeFormat("ar-SY", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(new Date());

  return (
    <Box sx={{ width: "100%" }}>
      <DoctorPageHeader
        breadcrumbs={[
          { label: "بوابة الطبيب", to: "/doctor/dashboard" },
          { label: "لوحة الطبيب والمحفظة" },
        ]}
        title="لوحة الطبيب والمحفظة"
        subtitle="نظرة واضحة على يومك المهني"
      />

      {/* Hero: profile + welcome + availability — the page's only dark "aurora" block */}
      <Box
        sx={{
          position: "relative",
          overflow: "hidden",
          mb: PAGE_SECTION_GAP,
          p: { xs: 2.5, md: "28px 32px" },
          borderRadius: "20px",
          background: HERO_BG,
          color: "#FFFFFF",
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: { xs: "stretch", md: "center" },
          justifyContent: "space-between",
          gap: 3,
        }}
      >
        {/* Decorative medical icons — presentation only */}
        <Box
          aria-hidden
          sx={{
            position: "absolute",
            inset: 0,
            zIndex: 0,
            pointerEvents: "none",
            overflow: "hidden",
            color: "rgba(255,255,255,0.10)",
            lineHeight: 0,
          }}
        >
          {/* Start side (right in RTL, behind the greeting) — very low contrast */}
          <MonitorHeartOutlinedIcon
            aria-hidden
            sx={{
              position: "absolute",
              insetInlineStart: -16,
              top: -20,
              fontSize: 84,
              color: "rgba(255,255,255,0.06)",
              transform: "rotate(-16deg)",
              display: { xs: "none", md: "block" },
            }}
          />
          <MedicalServicesOutlinedIcon
            aria-hidden
            sx={{
              position: "absolute",
              insetInlineStart: -30,
              top: "44%",
              fontSize: 76,
              color: "rgba(255,255,255,0.06)",
              transform: "rotate(10deg)",
              display: { xs: "none", md: "block" },
            }}
          />
          {/* One very large icon cropped at the bottom-right corner */}
          <HealthAndSafetyOutlinedIcon
            aria-hidden
            sx={{
              position: "absolute",
              insetInlineStart: -54,
              bottom: -84,
              fontSize: 200,
              color: "rgba(255,255,255,0.05)",
              transform: "rotate(12deg)",
            }}
          />
          {/* Middle — spread zigzag across the zone between the greeting and the availability panel */}
          <MonitorHeartOutlinedIcon
            aria-hidden
            sx={{
              position: "absolute",
              insetInlineStart: "26%",
              top: "10%",
              fontSize: 44,
              color: "rgba(255,255,255,0.11)",
              transform: "rotate(-18deg)",
              display: { xs: "none", md: "block" },
            }}
          />
          <MedicalServicesOutlinedIcon
            aria-hidden
            sx={{
              position: "absolute",
              insetInlineStart: "36%",
              bottom: "12%",
              fontSize: 56,
              color: "rgba(255,255,255,0.11)",
              transform: "rotate(12deg)",
              display: { xs: "none", md: "block" },
            }}
          />
          <MedicationOutlinedIcon
            aria-hidden
            sx={{
              position: "absolute",
              insetInlineStart: "46%",
              top: "38%",
              fontSize: 40,
              color: "rgba(255,255,255,0.11)",
              transform: "rotate(-6deg)",
              display: { xs: "none", md: "block" },
            }}
          />
          <BloodtypeOutlinedIcon
            aria-hidden
            sx={{
              position: "absolute",
              insetInlineStart: "56%",
              bottom: "8%",
              fontSize: 60,
              color: "rgba(255,255,255,0.11)",
              transform: "rotate(22deg)",
              display: { xs: "none", md: "block" },
            }}
          />
          <BiotechOutlinedIcon
            aria-hidden
            sx={{
              position: "absolute",
              insetInlineStart: "64%",
              top: "14%",
              fontSize: 46,
              color: "rgba(255,255,255,0.11)",
              transform: "rotate(-14deg)",
              display: { xs: "none", md: "block" },
            }}
          />
          {/* End side (left) — kept clear of the availability panel's center */}
          <MedicationOutlinedIcon
            aria-hidden
            sx={{
              position: "absolute",
              insetInlineEnd: -24,
              top: -10,
              fontSize: 72,
              transform: "rotate(-10deg)",
              display: { xs: "none", md: "block" },
            }}
          />
          <Box
            component="svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            sx={{
              position: "absolute",
              insetInlineEnd: -30,
              bottom: -30,
              width: 116,
              height: 116,
              transform: "rotate(18deg)",
              display: { xs: "none", md: "block" },
            }}
          >
            <path d="M11 2v2" />
            <path d="M5 2v2" />
            <path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" />
            <path d="M8 15a6 6 0 0 0 12 0v-3" />
            <circle cx="20" cy="10" r="2" />
          </Box>
        </Box>

        <Box sx={{ position: "relative", zIndex: 1, minWidth: 0 }}>
          <Typography
            sx={{ fontWeight: 700, fontSize: 32, lineHeight: 1.25, mb: 0.5 }}
          >
            مرحبًا د. {user?.name}
          </Typography>
          <Typography
            sx={{ fontSize: 14, color: "rgba(255,255,255,0.8)", mb: 1.5 }}
          >
            {heroDate}
          </Typography>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
            <Box component="span" sx={heroChipSx}>
              {getSpecialtyIcon(currentDoctor.specialty)}
              {currentDoctor.specialty}
            </Box>
            <Box component="span" sx={heroChipSx}>
              <WorkspacePremiumOutlinedIcon aria-hidden sx={{ fontSize: 16 }} />
              {`${toArabic(currentDoctor.yearsExperience)} سنوات خبرة`}
            </Box>
            <Box component="span" sx={heroChipSx}>
              <StarRoundedIcon
                aria-hidden
                sx={{ fontSize: 16, color: "#FFD66B" }}
              />
              {`${toArabic(currentDoctor.rating.toString().replace(".", "٫"))} من ٥`}
            </Box>
          </Box>
        </Box>

        <Box
          sx={{
            position: "relative",
            zIndex: 1,
            width: { xs: "100%", md: "auto" },
            minWidth: { md: 340 },
            p: 2,
            borderRadius: "16px",
            bgcolor: "rgba(255,255,255,0.12)",
            border: "1px solid rgba(255,255,255,0.28)",
            backdropFilter: "blur(14px)",
            boxShadow:
              "inset 0 1px 0 rgba(255,255,255,0.25), 0 8px 24px rgba(0,0,0,0.12)",
            display: "flex",
            alignItems: "center",
            gap: 2,
            "@supports not (backdrop-filter: blur(1px))": {
              bgcolor: "rgba(255,255,255,0.18)",
            },
            "@media (prefers-reduced-transparency: reduce)": {
              bgcolor: "rgba(255,255,255,0.14)",
              backdropFilter: "none",
            },
          }}
        >
          <Box
            sx={{
              width: 40,
              height: 40,
              flexShrink: 0,
              borderRadius: "12px",
              bgcolor: "rgba(255,255,255,0.16)",
              border: "1px solid rgba(255,255,255,0.28)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <HomeOutlinedIcon aria-hidden sx={{ fontSize: 22 }} />
          </Box>
          <Box sx={{ minWidth: 0, flex: 1 }}>
            <Typography sx={{ fontWeight: 700, fontSize: 16 }}>
              {available ? "متاحة للزيارات المنزلية" : "غير متاحة حاليًا"}
            </Typography>
            <Typography
              sx={{ fontSize: 12.5, color: "rgba(255,255,255,0.78)" }}
            >
              {available
                ? "يمكنك إيقاف التوافر في أي وقت"
                : "فعّلي التوافر لاستقبال الطلبات"}
            </Typography>
          </Box>
          <Switch
            checked={available}
            onChange={(_event, next) => {
              setAvailable(next); // TODO: save availability through the API
              setToast(next ? "تم تفعيل التوافر" : "تم إيقاف التوافر");
            }}
            slotProps={{ input: { "aria-label": "التوافر للزيارات المنزلية" } }}
            sx={{
              "& .MuiSwitch-switchBase.Mui-checked": { color: "#FFFFFF" },
              "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                bgcolor: DOCTOR_COLORS.accent,
                opacity: 1,
              },
              "& .MuiSwitch-track": {
                bgcolor: "rgba(255,255,255,0.35)",
                opacity: 1,
              },
              "& .MuiSwitch-switchBase.Mui-focusVisible": {
                outline: "2px solid #FFFFFF",
                outlineOffset: 2,
                borderRadius: "50%",
              },
            }}
          />
        </Box>
      </Box>

      {/* Stat cards */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" },
          gap: CARD_GAP,
          mb: PAGE_SECTION_GAP,
        }}
      >
        {STATS.map((stat) => (
          <StatCard
            key={stat.label}
            icon={stat.icon}
            label={stat.label}
            value={stat.value}
            note={stat.note}
          />
        ))}
      </Box>

      {/* Schedule + wallet */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", lg: "2fr 1fr" },
          gap: CARD_GAP,
          alignItems: "start",
          mb: PAGE_SECTION_GAP,
        }}
      >
        {/* Work schedule */}
        <Box sx={{ ...cardSx, p: { xs: CARD_PADDING, md: 3.5 } }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2 }}>
            <IconTile>
              <CalendarMonthOutlinedIcon aria-hidden />
            </IconTile>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              جدول الدوام
            </Typography>
          </Box>
          <Typography variant="body2" sx={{ color: "text.secondary", mb: 0.5 }}>
            الدوام الثابت · {SCHEDULE_DAYS}
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: "text.secondary",
              mb: 3,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {SCHEDULE_HOURS}
          </Typography>

          <Typography sx={{ fontWeight: 700, mb: 1.5 }}>
            الإثنين ٩ نوفمبر
          </Typography>
          {CLINIC_BOOKINGS.length === 0 ? (
            <Typography sx={{ color: "text.secondary", mb: 2 }}>
              لا توجد حجوزات اليوم
            </Typography>
          ) : (
            <Box
              sx={{ display: "flex", flexDirection: "column", gap: 1.5, mb: 2 }}
            >
              {CLINIC_BOOKINGS.map((b) => (
                <Box
                  key={b.time}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 2,
                    p: 2,
                    borderRadius: "10px",
                    bgcolor: "primary.light",
                  }}
                >
                  <Typography sx={{ fontWeight: 700, color: "primary.main" }}>
                    {b.time}
                  </Typography>
                  <Typography>{b.patient}</Typography>
                  <Typography variant="body2" sx={{ color: "text.secondary" }}>
                    {b.type}
                  </Typography>
                </Box>
              ))}
            </Box>
          )}

          <Link
            component={RouterLink}
            to="/doctor/availability"
            underline="hover"
            sx={{
              fontWeight: 700,
              display: "inline-flex",
              alignItems: "center",
              gap: 0.5,
            }}
          >
            تعديل جدول الدوام
            <ArrowBackIcon sx={{ fontSize: 16 }} />
          </Link>
        </Box>

        {/* Wallet */}
        <Box sx={{ ...cardSx, p: { xs: CARD_PADDING, md: 3.5 } }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2 }}>
            <IconTile>
              <AccountBalanceWalletOutlinedIcon aria-hidden />
            </IconTile>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              محفظتي
            </Typography>
          </Box>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1, mb: 2 }}>
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Typography sx={{ color: "text.secondary" }}>
                إجمالي الكشفيات
              </Typography>
              <Typography sx={{ fontVariantNumeric: "tabular-nums" }}>
                {money(WALLET.visits)}
              </Typography>
            </Box>
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Typography sx={{ color: "text.secondary" }}>
                عمولة المنصة {toArabic(WALLET.commissionRate)}٪
              </Typography>
              <Typography sx={{ fontVariantNumeric: "tabular-nums" }}>
                {money(WALLET.commission)}
              </Typography>
            </Box>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                pt: 1,
                borderTop: `1px solid ${DOCTOR_COLORS.border}`,
              }}
            >
              <Typography sx={{ fontWeight: 700 }}>صافي الأرباح</Typography>
              <Typography
                sx={{
                  fontWeight: 700,
                  color: "primary.main",
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {money(WALLET.net)}
              </Typography>
            </Box>
          </Box>
          <Button
            fullWidth
            variant="contained"
            onClick={() => navigate("/doctor/wallet/transfer")}
            sx={{
              height: 44,
              mb: 3,
            }}
          >
            طلب تحويل الرصيد
          </Button>
          <Typography variant="body2" sx={{ color: "text.secondary", mb: 1 }}>
            آخر تحويل
          </Typography>
          <Typography
            sx={{
              fontWeight: 700,
              fontSize: 18,
              color: "primary.main",
              mb: 0.5,
            }}
          >
            {money(LAST_TRANSFER.amount)} · تم التحويل
          </Typography>
          <Typography
            variant="caption"
            sx={{ color: "text.secondary", display: "block" }}
          >
            {LAST_TRANSFER.date} · الحساب المنتهي {LAST_TRANSFER.account}
          </Typography>
          <Link
            component={RouterLink}
            to="/doctor/wallet"
            underline="hover"
            sx={{
              fontWeight: 700,
              display: "inline-flex",
              alignItems: "center",
              gap: 0.5,
              mt: 2,
            }}
          >
            عرض المحفظة والأرباح
            <ArrowBackIcon sx={{ fontSize: 16 }} />
          </Link>
        </Box>
      </Box>

      {/* Activity */}
      <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
        نظرة على النشاط
      </Typography>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            md: "repeat(4, 1fr)",
          },
          gap: CARD_GAP,
          mb: PAGE_SECTION_GAP,
        }}
      >
        {ACTIVITY.map((item) => (
          <StatCard
            key={item.label}
            icon={item.icon}
            label={item.label}
            value={item.value}
            note={item.note}
          />
        ))}
      </Box>

      {/* Charts — equal-height cards, no overflow at md/lg */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            md: "repeat(3, 1fr)",
          },
          gap: CARD_GAP,
          alignItems: "stretch",
        }}
      >
        <Box sx={chartCardSx}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
            توزيع الزيارات حسب الحالة
          </Typography>
          <Typography sx={chartSubtitleSx}>
            توزيع الزيارات خلال آخر ٦ أشهر · الإجمالي ١٠٠٪
          </Typography>
          <Box sx={chartBodySx}>
            <DonutChart total={TOTAL_VISITS} segments={STATUS_BREAKDOWN} />
          </Box>
        </Box>
        <Box sx={chartCardSx}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
            الزيارات المنجزة هذا الأسبوع
          </Typography>
          <Typography sx={chartSubtitleSx}>
            عدد الزيارات المنجزة في كل يوم · السبت إلى الجمعة
          </Typography>
          <Box sx={chartBodySx}>
            <BarChart
              title="الزيارات المنجزة هذا الأسبوع"
              points={WEEK_POINTS}
            />
          </Box>
        </Box>
        <Box sx={chartCardSx}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
            تطور الزيارات
          </Typography>
          <Typography sx={chartSubtitleSx}>
            عدد الزيارات المنجزة شهريًا · آخر ٦ أشهر
          </Typography>
          <Box sx={chartBodySx}>
            <LineChart title="تطور الزيارات" points={MONTH_POINTS} />
          </Box>
        </Box>
      </Box>

      <Snackbar
        open={toast !== null}
        autoHideDuration={3000}
        onClose={() => setToast(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity="success"
          role="status"
          variant="filled"
          sx={{ fontWeight: 700 }}
        >
          {toast}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default DoctorDashboardPage;
