import { useState } from "react";
import type { ReactNode } from "react";
import { Alert, Avatar, Box, Breadcrumbs, Button, Link, Snackbar, Switch, TextField, Typography } from "@mui/material";
import { Link as RouterLink, useNavigate } from "react-router";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import PaymentsOutlinedIcon from "@mui/icons-material/PaymentsOutlined";
import TrendingUpOutlinedIcon from "@mui/icons-material/TrendingUpOutlined";
import AccountBalanceWalletOutlinedIcon from "@mui/icons-material/AccountBalanceWalletOutlined";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { currentDoctor } from "../../Utils/doctorMock";
import { BarChart, DonutChart, LineChart } from "../../Components/Doctor/DashboardCharts";
import {
  DOCTOR_COLORS,
  HERO_BG,
  cardSx,
  helperTextSx,
  iconTileSx,
} from "../../Components/Doctor/doctorStyles";
import { toArabic } from "../../Utils/format";

const money = (n: number) => `${n.toLocaleString("ar-EG")} ر.س`;

// Icon-tile color encodes the domain: money/earnings = green, patient/request activity = blue.
type IconTone = "money" | "activity";

// TODO: replace all the mock figures below with real values from the API
const STATS: { label: string; value: string; note: string; icon: ReactNode; tone: IconTone }[] = [
  { label: "أرباح اليوم", value: money(675), note: "٣ زيارات مكتملة", icon: <PaymentsOutlinedIcon />, tone: "money" },
  { label: "صافي أرباح الشهر", value: money(10800), note: "٤٨ زيارة مكتملة", icon: <TrendingUpOutlinedIcon />, tone: "money" },
  { label: "رصيد المحفظة", value: money(5400), note: "متاح للتحويل", icon: <AccountBalanceWalletOutlinedIcon />, tone: "money" },
];

const WALLET = { visits: 12000, commissionRate: 10, commission: 1200, net: 10800 };
const LAST_TRANSFER = { amount: 5400, date: "١ نوفمبر ٢٠٢٦", account: "٠٨٤١" };

const SCHEDULE_DAYS = "الإثنين، الأربعاء، السبت";
const CLINIC_BOOKINGS = [
  { time: "١١:٣٠ ص", patient: "ليلى حسن", type: "حجز عيادة" },
  { time: "١٢:٣٠ م", patient: "خالد محمود", type: "حجز عيادة" },
];

const ACTIVITY: { label: string; value: string; note: string; icon: ReactNode; tone: IconTone }[] = [
  { label: "الطلبات", value: "١٢", note: "طلبات اليوم", icon: <CalendarMonthOutlinedIcon />, tone: "activity" },
  { label: "الزيارات", value: "٤٨", note: "زيارات هذا الشهر", icon: <CalendarMonthOutlinedIcon />, tone: "activity" },
  { label: "مرضى تم معالجتهم", value: "٣٦", note: "هذا الشهر", icon: <PersonOutlineOutlinedIcon />, tone: "activity" },
  { label: "مرضى تحت المتابعة", value: "١٨", note: "متابعة مستمرة", icon: <PersonOutlineOutlinedIcon />, tone: "activity" },
];

// Shown left to right, as the charts are drawn
const WEEK_LABELS = ["الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت", "الأحد", "الإثنين"];
const WEEK_VISITS = [4, 7, 5, 10, 7, 11, 8];
const TREND_VISITS = [3, 5, 4, 8, 6, 9, 12];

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
const chartBodySx = { flex: 1, minWidth: 0, display: "flex", flexDirection: "column", justifyContent: "center" };

function IconTile({ tone, children }: { tone: IconTone; children: ReactNode }) {
  return <Box sx={iconTileSx(tone === "money" ? DOCTOR_COLORS.primary : DOCTOR_COLORS.info)}>{children}</Box>;
}

interface StatCardProps {
  icon: ReactNode;
  tone: IconTone;
  label: string;
  value: string;
  note: string;
}

function StatCard({ icon, tone, label, value, note }: StatCardProps) {
  return (
    <Box sx={cardSx}>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
        <IconTile tone={tone}>{icon}</IconTile>
        <Typography sx={{ color: "text.secondary" }}>{label}</Typography>
      </Box>
      <Typography sx={{ fontWeight: 700, fontSize: 28, mb: 0.5, fontVariantNumeric: "tabular-nums" }}>{value}</Typography>
      <Typography sx={helperTextSx}>{note}</Typography>
    </Box>
  );
}

function DoctorDashboardPage() {
  const navigate = useNavigate();
  const [available, setAvailable] = useState(true);
  const [toast, setToast] = useState<string | null>(null);
  const [from, setFrom] = useState("09:00");
  const [to, setTo] = useState("14:00");

  const hoursInvalid = !from || !to || toMinutes(to) <= toMinutes(from);

  return (
    <Box sx={{ width: "100%" }}>
      <Breadcrumbs aria-label="مسار التنقل" sx={{ fontSize: 13, mb: 1 }}>
        <Link component={RouterLink} to="/doctor/dashboard" underline="hover" color="inherit">
          بوابة الطبيب
        </Link>
        <Typography sx={{ fontSize: 13 }}>لوحة الطبيب والمحفظة</Typography>
      </Breadcrumbs>

      <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
        لوحة الطبيب والمحفظة
      </Typography>
      <Typography sx={{ color: "text.secondary", mb: 2 }}>نظرة واضحة على يومك المهني</Typography>

      {/* Hero: profile + welcome + availability — the page's only dark "aurora" block */}
      <Box
        sx={{
          position: "relative",
          isolation: "isolate",
          overflow: "hidden",
          mb: 2,
          p: { xs: 2.5, md: 3.5 },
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
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" }, gap: 2, mb: 2 }}>
        {STATS.map((stat) => (
          <StatCard key={stat.label} icon={stat.icon} tone={stat.tone} label={stat.label} value={stat.value} note={stat.note} />
        ))}
      </Box>

      {/* Schedule + wallet */}
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", lg: "2fr 1fr" }, gap: 2, alignItems: "start", mb: 4 }}>
        {/* Work schedule */}
        <Box sx={cardSx}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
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
        <Box sx={cardSx}>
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
            onClick={() => navigate("/doctor/wallet")} // TODO: open the transfer request flow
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
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(4, 1fr)" }, gap: 2, mb: 2 }}>
        {ACTIVITY.map((item) => (
          <StatCard key={item.label} icon={item.icon} tone={item.tone} label={item.label} value={item.value} note={item.note} />
        ))}
      </Box>

      {/* Charts — equal-height cards, no overflow at md/lg */}
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", lg: "repeat(3, 1fr)" }, gap: 2, alignItems: "stretch" }}>
        <Box sx={chartCardSx}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
            توزيع الزيارات
          </Typography>
          <Box sx={chartBodySx}>
            <DonutChart completed={72} />
          </Box>
        </Box>
        <Box sx={chartCardSx}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
            النشاط الأسبوعي
          </Typography>
          <Box sx={chartBodySx}>
            <BarChart title="النشاط الأسبوعي" labels={WEEK_LABELS} values={WEEK_VISITS} />
          </Box>
        </Box>
        <Box sx={chartCardSx}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
            تطوّر الزيارات
          </Typography>
          <Box sx={chartBodySx}>
            <LineChart title="تطور الزيارات" labels={WEEK_LABELS} values={TREND_VISITS} />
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
