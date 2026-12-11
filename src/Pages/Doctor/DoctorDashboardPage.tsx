import { useState } from "react";
import { Alert, Avatar, Box, Breadcrumbs, Button, Chip, Link, Snackbar, TextField, Typography } from "@mui/material";
import { Link as RouterLink, useNavigate } from "react-router";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import PaymentsOutlinedIcon from "@mui/icons-material/PaymentsOutlined";
import TrendingUpOutlinedIcon from "@mui/icons-material/TrendingUpOutlined";
import AccountBalanceWalletOutlinedIcon from "@mui/icons-material/AccountBalanceWalletOutlined";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { currentDoctor } from "../../Utils/doctorMock";
import { BarChart, DonutChart, LineChart } from "../../Components/Doctor/DashboardCharts";
import { cardSx } from "../../Components/Doctor/doctorStyles";
import { toArabic } from "../../Utils/format";

const money = (n: number) => `${n.toLocaleString("ar-EG")} ر.س`;

// TODO: replace all the mock figures below with real values from the API
const STATS = [
  { label: "أرباح اليوم", value: money(675), note: "٣ زيارات مكتملة", icon: <PaymentsOutlinedIcon /> },
  { label: "صافي أرباح الشهر", value: money(10800), note: "٤٨ زيارة مكتملة", icon: <TrendingUpOutlinedIcon /> },
  { label: "رصيد المحفظة", value: money(5400), note: "متاح للتحويل", icon: <AccountBalanceWalletOutlinedIcon /> },
];

const WALLET = { visits: 12000, commissionRate: 10, commission: 1200, net: 10800 };
const LAST_TRANSFER = { amount: 5400, date: "١ نوفمبر ٢٠٢٦", account: "٠٨٤١" };

const SCHEDULE_DAYS = "الإثنين، الأربعاء، السبت";
const CLINIC_BOOKINGS = [
  { time: "١١:٣٠ ص", patient: "ليلى حسن", type: "حجز عيادة" },
  { time: "١٢:٣٠ م", patient: "خالد محمود", type: "حجز عيادة" },
];

const ACTIVITY = [
  { label: "الطلبات", value: "١٢", note: "طلبات اليوم", icon: <CalendarMonthOutlinedIcon /> },
  { label: "الزيارات", value: "٤٨", note: "زيارات هذا الشهر", icon: <CalendarMonthOutlinedIcon /> },
  { label: "مرضى تم معالجتهم", value: "٣٦", note: "هذا الشهر", icon: <PersonOutlineOutlinedIcon /> },
  { label: "مرضى تحت المتابعة", value: "١٨", note: "متابعة مستمرة", icon: <PersonOutlineOutlinedIcon /> },
];

// Shown left to right, as the charts are drawn
const WEEK_LABELS = ["الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت", "الأحد", "الإثنين"];
const WEEK_VISITS = [4, 7, 5, 10, 7, 11, 8];
const TREND_VISITS = [3, 5, 4, 8, 6, 9, 12];

const toMinutes = (time: string) => {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
};

function DoctorDashboardPage() {
  const navigate = useNavigate();
  const [available, setAvailable] = useState(true);
  const [toast, setToast] = useState<string | null>(null);
  const [from, setFrom] = useState("09:00");
  const [to, setTo] = useState("14:00");

  const hoursInvalid = !from || !to || toMinutes(to) <= toMinutes(from);

  return (
    <Box sx={{ width: "100%" }}>
      <Breadcrumbs aria-label="مسار التنقل" sx={{ fontSize: 13, mb: 2 }}>
        <Link component={RouterLink} to="/doctor/dashboard" underline="hover" color="inherit">
          بوابة الطبيب
        </Link>
        <Typography sx={{ fontSize: 13 }}>لوحة الطبيب والمحفظة</Typography>
      </Breadcrumbs>

      <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
        لوحة الطبيب والمحفظة
      </Typography>
      <Typography sx={{ color: "text.secondary", mb: 2 }}>نظرة واضحة على يومك المهني</Typography>

      {/* Doctor profile */}
      <Box sx={{ ...cardSx, mb: 2, display: "flex", alignItems: "center", gap: 1.5, flexWrap: "wrap" }}>
        <Avatar
          variant="rounded"
          src={currentDoctor.photo}
          alt={currentDoctor.name}
          sx={{ width: 72, height: 72, borderRadius: "12px", flexShrink: 0 }}
        />
        <Typography variant="h6" sx={{ fontWeight: 700 }}>
          {currentDoctor.name} · {currentDoctor.specialty}
        </Typography>
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, marginInlineStart: "auto" }}>
          <Chip size="small" label={`${toArabic(currentDoctor.yearsExperience)} سنوات خبرة`} />
          <Chip size="small" label={`التقييم ${toArabic(currentDoctor.rating.toString().replace(".", "٫"))} من ٥`} />
          <Chip
            size="small"
            label={available ? "متاحة للزيارات المنزلية" : "غير متاحة للزيارات المنزلية حاليًا"}
          />
        </Box>
      </Box>

      {/* Welcome banner with availability toggle */}
      <Box
        sx={{
          ...cardSx,
          mb: 2,
          bgcolor: "#0F241E",
          border: "1px solid #0F241E",
          color: "#FFFFFF",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 2,
          flexWrap: "wrap",
        }}
      >
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
            مرحبًا د. {currentDoctor.firstName}، يوم مهني موفق
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.9 }}>
            التوافر للزيارات المنزلية · يمكنك تغييره في أي وقت
          </Typography>
        </Box>
        <Button
          variant="contained"
          aria-pressed={available}
          onClick={() => {
            const next = !available;
            setAvailable(next); // TODO: save availability through the API
            setToast(next ? "تم تفعيل التوافر" : "تم إيقاف التوافر");
          }}
          sx={{
            height: 44,
            px: "24px",
            fontWeight: 700,
            bgcolor: "primary.main",
            "&:hover": { bgcolor: "primary.main" },
          }}
        >
          {available ? "متاحة الآن · إيقاف التوافر" : "غير متاحة · تفعيل التوافر"}
        </Button>
      </Box>

      {/* Stat cards */}
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" }, gap: 2, mb: 2 }}>
        {STATS.map((stat) => (
          <Box key={stat.label} sx={cardSx}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  flexShrink: 0,
                  borderRadius: "10px",
                  bgcolor: "#EAF2EF",
                  color: "#006C4E",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {stat.icon}
              </Box>
              <Typography sx={{ color: "text.secondary" }}>{stat.label}</Typography>
            </Box>
            <Typography sx={{ fontWeight: 700, fontSize: 28, mb: 0.5, fontVariantNumeric: "tabular-nums" }}>
              {stat.value}
            </Typography>
            <Typography variant="body2" sx={{ color: "primary.main" }}>
              {stat.note}
            </Typography>
          </Box>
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

          <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2, mb: 3 }}>
            <TextField
              label="من الساعة"
              type="time"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              error={hoursInvalid}
              helperText="اختر وقتًا متاحًا؛ النهاية بعد البداية."
              slotProps={{ inputLabel: { shrink: true } }}
            />
            <TextField
              label="إلى الساعة"
              type="time"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              error={hoursInvalid}
              helperText="اختر وقتًا متاحًا؛ النهاية بعد البداية."
              slotProps={{ inputLabel: { shrink: true } }}
            />
          </Box>

          <Typography sx={{ fontWeight: 700, mb: 1.5 }}>الإثنين ٩ نوفمبر</Typography>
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
            <Box sx={{ display: "flex", justifyContent: "space-between", pt: 1, borderTop: "1px solid #E3ECE9" }}>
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
          <Box key={item.label} sx={cardSx}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  flexShrink: 0,
                  borderRadius: "10px",
                  bgcolor: "#EAF2EF",
                  color: "#0077B6",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {item.icon}
              </Box>
              <Typography sx={{ color: "text.secondary" }}>{item.label}</Typography>
            </Box>
            <Typography sx={{ fontWeight: 700, fontSize: 28, mb: 0.5, fontVariantNumeric: "tabular-nums" }}>{item.value}</Typography>
            <Typography variant="body2" sx={{ color: "primary.main" }}>
              {item.note}
            </Typography>
          </Box>
        ))}
      </Box>

      {/* Charts */}
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", lg: "repeat(3, 1fr)" }, gap: 2 }}>
        <Box sx={cardSx}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
            توزيع الزيارات
          </Typography>
          <DonutChart completed={72} />
        </Box>
        <Box sx={cardSx}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
            النشاط الأسبوعي
          </Typography>
          <BarChart title="النشاط الأسبوعي" labels={WEEK_LABELS} values={WEEK_VISITS} />
        </Box>
        <Box sx={cardSx}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
            تطوّر الزيارات
          </Typography>
          <LineChart title="تطور الزيارات" labels={WEEK_LABELS} values={TREND_VISITS} />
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