import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { Alert, Avatar, Box, Button, Link, Snackbar, Switch, TextField, Typography } from "@mui/material";
import { Link as RouterLink, useLocation, useNavigate } from "react-router";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import PaymentsOutlinedIcon from "@mui/icons-material/PaymentsOutlined";
import TrendingUpOutlinedIcon from "@mui/icons-material/TrendingUpOutlined";
import AccountBalanceWalletOutlinedIcon from "@mui/icons-material/AccountBalanceWalletOutlined";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutlineOutlined";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { currentDoctor } from "../../Utils/doctorMock";
import { BarChart, DonutChart, LineChart } from "../../Components/Doctor/DashboardCharts";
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
import { LAST_TRANSFER, WALLET, WALLET_BALANCE, money } from "../../Utils/doctorWalletMock";


// TODO: replace all the mock figures below with real values from the API
// Monthly visits, oldest → newest: حزيران، تموز، آب، أيلول، تشرين الأول، تشرين الثاني.
const MONTHLY_VISITS_SERIES = [18, 22, 20, 24, 25, 31];
const TOTAL_VISITS = MONTHLY_VISITS_SERIES.reduce((sum, visits) => sum + visits, 0);
const MONTHLY_VISITS = MONTHLY_VISITS_SERIES[MONTHLY_VISITS_SERIES.length - 1];

const STATS: { label: string; value: string; note: string; icon: ReactNode }[] = [
  { label: "أرباح اليوم", value: money(675), note: "٣ زيارات مكتملة", icon: <PaymentsOutlinedIcon /> },
  { label: "صافي أرباح الشهر", value: money(10800), note: `${toArabic(MONTHLY_VISITS)} زيارة مكتملة`, icon: <TrendingUpOutlinedIcon /> },
  { label: "رصيد المحفظة", value: money(WALLET_BALANCE), note: "متاح للتحويل", icon: <AccountBalanceWalletOutlinedIcon /> },
];


const SCHEDULE_DAYS = "الإثنين، الأربعاء، السبت";
const CLINIC_BOOKINGS = [
  { time: "١١:٣٠ ص", patient: "ليلى حسن", type: "حجز عيادة" },
  { time: "١٢:٣٠ م", patient: "خالد محمود", type: "حجز عيادة" },
];

const ACTIVITY: { label: string; value: string; note: string; icon: ReactNode }[] = [
  { label: "الطلبات", value: "١٢", note: "طلبات اليوم", icon: <CalendarMonthOutlinedIcon /> },
  { label: "الزيارات", value: toArabic(MONTHLY_VISITS), note: "زيارات هذا الشهر", icon: <CalendarMonthOutlinedIcon /> },
  { label: "مرضى تم معالجتهم", value: "٣٦", note: "هذا الشهر", icon: <PersonOutlineOutlinedIcon /> },
  { label: "مرضى تحت المتابعة", value: "١٨", note: "متابعة مستمرة", icon: <PersonOutlineOutlinedIcon /> },
];

// TODO: replace the status breakdown with the real values from the API
const STATUS_BREAKDOWN: DonutSegment[] = [
  { label: "مكتملة", percent: 76, color: DOCTOR_COLORS.primary, shape: "circle", icon: <CheckCircleOutlineIcon /> },
  { label: "قيد الانتظار", percent: 14, color: DOCTOR_COLORS.slate, shape: "circle", icon: <AccessTimeIcon /> },
  { label: "ملغاة", percent: 10, color: DOCTOR_COLORS.danger, shape: "diamond", icon: <HighlightOffIcon /> },
];

// Shown right-to-left (first entry is drawn at the right), Saturday → Friday.
const WEEK_LABELS = ["السبت", "الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة"];
const WEEK_VISITS = [5, 4, 6, 4, 5, 4, 2];
const WEEK_POINTS = WEEK_LABELS.map((label, index) => ({ label, value: WEEK_VISITS[index] }));

// Shown right-to-left: the oldest month (حزيران) on the right, the newest (تشرين الثاني) on the left.
const MONTH_LABELS = ["حزيران", "تموز", "آب", "أيلول", "تشرين الأول", "تشرين الثاني"];
const MONTH_POINTS = MONTHLY_VISITS_SERIES.map((value, index) => ({
  label: MONTH_LABELS[index],
  value,
}));

const toMinutes = (time: string) => {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
};

// Frosted pill used for the hero meta chips (white text on the dark aurora surface).
const heroChipSx = {
  display: "inline-flex",
  alignItems: "center",
  borderRadius: "999px",
  px: 1.5,
  py: 0.5,
  fontSize: 13,
  fontWeight: 700,
  color: "#FFFFFF",
  bgcolor: "rgba(255,255,255,0.12)",
  border: "1px solid rgba(255,255,255,0.20)",
  backdropFilter: "blur(8px)",
  "@supports not (backdrop-filter: blur(1px))": { bgcolor: "rgba(255,255,255,0.18)" },
  "@media (prefers-reduced-transparency: reduce)": { bgcolor: "rgba(255,255,255,0.14)", backdropFilter: "none" },
} as const;
const chartCardSx = { ...cardSx, display: "flex", flexDirection: "column" };
const chartBodySx = { flex: 1, minWidth: 0, display: "flex", flexDirection: "column" };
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
      <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: { xs: 1, md: 2.5 } }}>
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
  const { hash } = useLocation();
  useEffect(() => {
    if (hash === "#wallet") {
      document.getElementById("wallet")?.scrollIntoView({ block: "center" });
    }
  }, [hash]);
  const [available, setAvailable] = useState(true);
  const [toast, setToast] = useState<string | null>(null);
  const [from, setFrom] = useState("09:00");
  const [to, setTo] = useState("14:00");

  const hoursInvalid = !from || !to || toMinutes(to) <= toMinutes(from);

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
          isolation: "isolate",
          overflow: "hidden",
          mb: PAGE_SECTION_GAP,
          p: { xs: 2.5, md: 4 },
          minHeight: 200,
          borderRadius: "20px",
          border: "1px solid rgba(255,255,255,0.10)",
          background: HERO_BG,
          color: "#FFFFFF",
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: { xs: "flex-start", md: "center" },
          justifyContent: "space-between",
          gap: 3,
          "&::before": {
            content: '""',
            position: "absolute",
            inset: 0,
            zIndex: -1,
            backgroundImage: "radial-gradient(rgba(255,255,255,0.10) 1px, transparent 1.5px)",
            backgroundSize: "18px 18px",
            maskImage: "linear-gradient(to bottom, rgba(0,0,0,0.9), transparent 85%)",
            WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,0.9), transparent 85%)",
          },
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 2, minWidth: 0 }}>
          <Box sx={{ position: "relative", flexShrink: 0 }}>
            <Avatar
              src={currentDoctor.photo}
              alt={currentDoctor.name}
              sx={{
                width: 92,
                height: 92,
                border: "3px solid #FFFFFF",
                boxShadow: "0 10px 28px rgba(0,0,0,0.22)",
              }}
            />
            <Box
              component="span"
              aria-hidden
              sx={{
                position: "absolute",
                bottom: 2,
                insetInlineEnd: 2,
                width: 20,
                height: 20,
                borderRadius: "50%",
                bgcolor: available ? DOCTOR_COLORS.accent : "#9AA9A3",
                border: "3px solid #075540",
              }}
            />
          </Box>
          <Box sx={{ minWidth: 0 }}>
            <Typography sx={{ fontSize: 14, color: "rgba(255,255,255,0.78)", mb: 0.25 }}>
              يوم مهني موفق
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 700, fontSize: { xs: 24, md: 30 }, lineHeight: 1.3, mb: 1 }}>
              مرحبًا د. {currentDoctor.firstName}
            </Typography>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
              <Box component="span" sx={heroChipSx}>{currentDoctor.specialty}</Box>
              <Box component="span" sx={heroChipSx}>{`${toArabic(currentDoctor.yearsExperience)} سنوات خبرة`}</Box>
              <Box component="span" sx={heroChipSx}>
                {`★ ${toArabic(currentDoctor.rating.toString().replace(".", "٫"))} من ٥`}
              </Box>
            </Box>
          </Box>
        </Box>

        <Box
          sx={{
            width: { xs: "100%", md: "auto" },
            minWidth: { md: 320 },
            py: 1.75,
            px: 2.5,
            borderRadius: "16px",
            bgcolor: "rgba(255,255,255,0.10)",
            border: "1px solid rgba(255,255,255,0.20)",
            backdropFilter: "blur(10px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
            "@supports not (backdrop-filter: blur(1px))": { bgcolor: "rgba(255,255,255,0.18)" },
            "@media (prefers-reduced-transparency: reduce)": { bgcolor: "rgba(255,255,255,0.14)", backdropFilter: "none" },
          }}
        >
          <Box sx={{ minWidth: 0 }}>
            <Typography sx={{ fontWeight: 700 }}>
              {available ? "متاحة للزيارات المنزلية" : "غير متاحة حاليًا"}
            </Typography>
            <Typography sx={{ fontSize: 13, color: "rgba(255,255,255,0.78)" }}>
              {available ? "يمكنك إيقاف التوافر في أي وقت" : "فعّلي التوافر لاستقبال الطلبات"}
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
              "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": { bgcolor: DOCTOR_COLORS.accent, opacity: 1 },
              "& .MuiSwitch-track": { bgcolor: "rgba(255,255,255,0.35)", opacity: 1 },
              "& .MuiSwitch-switchBase.Mui-focusVisible": { outline: "2px solid #FFFFFF", outlineOffset: 2, borderRadius: "50%" },
            }}
          />
        </Box>
      </Box>

      {/* Stat cards */}
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" }, gap: CARD_GAP, mb: PAGE_SECTION_GAP }}>
        {STATS.map((stat) => (
          <StatCard key={stat.label} icon={stat.icon} label={stat.label} value={stat.value} note={stat.note} />
        ))}
      </Box>

      {/* Schedule + wallet */}
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", lg: "2fr 1fr" }, gap: CARD_GAP, alignItems: "start", mb: PAGE_SECTION_GAP }}>
        {/* Work schedule */}
        <Box sx={{ ...cardSx, p: { xs: CARD_PADDING, md: 3.5 } }}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
            جدول الدوام
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary", mb: 3 }}>
            الدوام الثابت · {SCHEDULE_DAYS}
          </Typography>

          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 2 }}>
            <TextField
              label="من الساعة"
              type="time"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              error={hoursInvalid}
              slotProps={{ inputLabel: { shrink: true } }}
            />
            <TextField
              label="إلى الساعة"
              type="time"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              error={hoursInvalid}
              slotProps={{ inputLabel: { shrink: true } }}
            />
          </Box>
          <Typography
            variant="caption"
            sx={{ display: "block", mt: 1, mb: 3, color: hoursInvalid ? "error.main" : "text.secondary" }}
          >
            اختر وقتًا متاحًا؛ النهاية بعد البداية.
          </Typography>

          <Typography sx={{ fontWeight: 700, mb: 1.5 }}>الإثنين ٩ نوفمبر</Typography>
          {CLINIC_BOOKINGS.length === 0 ? (
            <Typography sx={{ color: "text.secondary", mb: 2 }}>لا توجد حجوزات اليوم</Typography>
          ) : (
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5, mb: 2 }}>
              {CLINIC_BOOKINGS.map((b) => (
                <Box
                  key={b.time}
                  sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 2, p: 2, borderRadius: "10px", bgcolor: "primary.light" }}
                >
                  <Typography sx={{ fontWeight: 700, color: "primary.main" }}>{b.time}</Typography>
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
            sx={{ fontWeight: 700, display: "inline-flex", alignItems: "center", gap: 0.5 }}
          >
            تعديل جدول الدوام
            <ArrowBackIcon sx={{ fontSize: 16 }} />
          </Link>
        </Box>

        {/* Wallet */}
        <Box id="wallet" sx={{ ...cardSx, p: { xs: CARD_PADDING, md: 3.5 }, scrollMarginTop: 96 }}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
            محفظتي
          </Typography>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1, mb: 2 }}>
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Typography sx={{ color: "text.secondary" }}>إجمالي الكشفيات</Typography>
              <Typography sx={{ fontVariantNumeric: "tabular-nums" }}>{money(WALLET.visits)}</Typography>
            </Box>
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Typography sx={{ color: "text.secondary" }}>عمولة المنصة {toArabic(WALLET.commissionRate)}٪</Typography>
              <Typography sx={{ fontVariantNumeric: "tabular-nums" }}>{money(WALLET.commission)}</Typography>
            </Box>
            <Box sx={{ display: "flex", justifyContent: "space-between", pt: 1, borderTop: `1px solid ${DOCTOR_COLORS.border}` }}>
              <Typography sx={{ fontWeight: 700 }}>صافي الأرباح</Typography>
              <Typography sx={{ fontWeight: 700, color: "primary.main", fontVariantNumeric: "tabular-nums" }}>{money(WALLET.net)}</Typography>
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
          <Typography sx={{ fontWeight: 700, fontSize: 18, color: "primary.main", mb: 0.5 }}>
            {money(LAST_TRANSFER.amount)} · تم التحويل
          </Typography>
          <Typography variant="caption" sx={{ color: "text.secondary" }}>
            {LAST_TRANSFER.date} · الحساب المنتهي {LAST_TRANSFER.account}
          </Typography>
        </Box>
      </Box>

      {/* Activity */}
      <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
        نظرة على النشاط
      </Typography>
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(4, 1fr)" }, gap: CARD_GAP, mb: PAGE_SECTION_GAP }}>
        {ACTIVITY.map((item) => (
          <StatCard key={item.label} icon={item.icon} label={item.label} value={item.value} note={item.note} />
        ))}
      </Box>

      {/* Charts — equal-height cards, no overflow at md/lg */}
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(3, 1fr)" }, gap: CARD_GAP, alignItems: "stretch" }}>
        <Box sx={chartCardSx}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
            توزيع الزيارات حسب الحالة
          </Typography>
          <Typography sx={chartSubtitleSx}>توزيع الزيارات خلال آخر ٦ أشهر · الإجمالي ١٠٠٪</Typography>
          <Box sx={chartBodySx}>
            <DonutChart total={TOTAL_VISITS} segments={STATUS_BREAKDOWN} />
          </Box>
        </Box>
        <Box sx={chartCardSx}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
            الزيارات المنجزة هذا الأسبوع
          </Typography>
          <Typography sx={chartSubtitleSx}>عدد الزيارات المنجزة في كل يوم · السبت إلى الجمعة</Typography>
          <Box sx={chartBodySx}>
            <BarChart title="الزيارات المنجزة هذا الأسبوع" points={WEEK_POINTS} />
          </Box>
        </Box>
        <Box sx={chartCardSx}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
            تطور الزيارات
          </Typography>
          <Typography sx={chartSubtitleSx}>عدد الزيارات المنجزة شهريًا · آخر ٦ أشهر</Typography>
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
        <Alert severity="success" role="status" variant="filled" sx={{ fontWeight: 700 }}>
          {toast}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default DoctorDashboardPage;