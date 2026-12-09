import { useState } from "react";
import { Box, Switch, Typography } from "@mui/material";
import EventAvailableOutlinedIcon from "@mui/icons-material/EventAvailableOutlined";

interface StatItem {
  label: string;
  value: string;
}

// TODO: replace these mock earnings figures with real values from the API
const STATS: StatItem[] = [
  { label: "أرباح اليوم", value: "675 ر.س" },
  { label: "صافي أرباح الشهر", value: "10,800 ر.س" },
  { label: "رصيد المحفظة", value: "5,400 ر.س" },
];

// TODO: replace these mock appointments with the real schedule from the API
const TODAY_APPOINTMENTS: { time: string; patient: string; type: string }[] = [
  { time: "09:30 ص", patient: "سارة العتيبي", type: "زيارة عيادة" },
  { time: "11:00 ص", patient: "عمر الحربي", type: "استشارة فيديو" },
  { time: "01:15 م", patient: "نورة القحطاني", type: "زيارة عيادة" },
  { time: "03:45 م", patient: "خالد الدوسري", type: "متابعة" },
];

// TODO: replace these mock activity counts with real values from the API
const ACTIVITY: StatItem[] = [
  { label: "الطلبات", value: "12" },
  { label: "الزيارات", value: "48" },
  { label: "مرضى تمت معالجتهم", value: "36" },
  { label: "مرضى تحت المتابعة", value: "18" },
];

const cardSx = {
  p: 3,
  borderRadius: 4,
  bgcolor: "background.paper",
  border: "1px solid",
  borderColor: "divider",
} as const;

function DoctorDashboardPage() {
  const [available, setAvailable] = useState(true);

  return (
    <Box sx={{ width: "100%" }}>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
        لوحة الطبيب والمحفظة
      </Typography>
      <Typography sx={{ color: "text.secondary", mb: 3 }}>
        نظرة واضحة على يومك المهني
      </Typography>

      {/* Welcome banner with availability toggle */}
      <Box
        sx={{
          ...cardSx,
          mb: 3,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 2,
          flexWrap: "wrap",
        }}
      >
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
            مرحبًا بك، يومك المهني جاهز
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            {available
              ? "أنت متاحة الآن لاستقبال طلبات الحجز."
              : "توافرك متوقف مؤقتًا ولن تصلك طلبات جديدة."}
          </Typography>
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Typography sx={{ fontWeight: 700, color: available ? "primary.main" : "text.secondary" }}>
            {available ? "متاحة الآن" : "إيقاف التوافر"}
          </Typography>
          <Switch checked={available} onChange={(e) => setAvailable(e.target.checked)} />
        </Box>
      </Box>

      {/* Stat cards */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(3, 1fr)" },
          gap: 3,
          mb: 3,
        }}
      >
        {STATS.map((stat) => (
          <Box key={stat.label} sx={cardSx}>
            <Typography sx={{ color: "text.secondary", mb: 1 }}>{stat.label}</Typography>
            <Typography sx={{ fontWeight: 700, fontSize: 28, color: "primary.main" }}>
              {stat.value}
            </Typography>
          </Box>
        ))}
      </Box>

      {/* Appointments + wallet summary */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "2fr 1fr" },
          gap: 3,
          alignItems: "start",
          mb: 3,
        }}
      >
        {/* Today's appointments */}
        <Box sx={cardSx}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
            <EventAvailableOutlinedIcon sx={{ color: "primary.main" }} />
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              مواعيد اليوم
            </Typography>
          </Box>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
            {TODAY_APPOINTMENTS.map((appointment) => (
              <Box
                key={`${appointment.time}-${appointment.patient}`}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 2,
                  p: 2,
                  borderRadius: 3,
                  bgcolor: "primary.light",
                }}
              >
                <Box>
                  <Typography sx={{ fontWeight: 700 }}>{appointment.patient}</Typography>
                  <Typography variant="caption" sx={{ color: "text.secondary" }}>
                    {appointment.type}
                  </Typography>
                </Box>
                <Typography sx={{ fontWeight: 700, color: "primary.main" }}>
                  {appointment.time}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>

        {/* Wallet summary */}
        <Box sx={cardSx}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
            ملخص المحفظة
          </Typography>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
            {/* TODO: replace these mock wallet figures with real values from the API */}
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <Typography sx={{ color: "text.secondary" }}>إجمالي الأرباح</Typography>
              <Typography sx={{ fontWeight: 700 }}>12,000 ر.س</Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <Typography sx={{ color: "text.secondary" }}>عمولة المنصة (10%)</Typography>
              <Typography sx={{ fontWeight: 700 }}>1,200 ر.س</Typography>
            </Box>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                pt: 1.5,
                borderTop: "1px solid",
                borderColor: "divider",
              }}
            >
              <Typography sx={{ fontWeight: 700 }}>صافي الأرباح</Typography>
              <Typography sx={{ fontWeight: 700, color: "primary.main" }}>10,800 ر.س</Typography>
            </Box>
          </Box>
        </Box>
      </Box>

      {/* Activity cards */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(4, 1fr)" },
          gap: 3,
        }}
      >
        {ACTIVITY.map((item) => (
          <Box key={item.label} sx={cardSx}>
            <Typography sx={{ fontWeight: 700, fontSize: 28, color: "primary.main", mb: 0.5 }}>
              {item.value}
            </Typography>
            <Typography sx={{ color: "text.secondary" }}>{item.label}</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export default DoctorDashboardPage;
