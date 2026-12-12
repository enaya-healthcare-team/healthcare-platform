import { useEffect, useState } from "react";
import { Box, Button, InputAdornment, Link, Tab, Tabs, TextField, Typography } from "@mui/material";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import { Link as RouterLink, useNavigate } from "react-router";
import {
  STATUS_LABEL,
  TABS,
  TOTAL_REQUESTS,
  incomingRequest,
  initialRequests,
} from "../../Utils/doctorRequestsMock";
import type { DoctorRequest, RequestStatus } from "../../Utils/doctorRequestsMock";
import { DOCTOR_COLORS, PAGE_SECTION_GAP, cardSx, tableSx } from "../../Components/Doctor/doctorStyles";
import DoctorPageHeader from "../../Components/Doctor/DoctorPageHeader";
import StatusBadge from "../../Components/Doctor/StatusBadge";
import type { StatusTone } from "../../Components/Doctor/StatusBadge";

const statusTone = (status: RequestStatus): StatusTone => {
  if (status === "completed") return "success";
  if (status === "rejected") return "danger";
  if (status === "expired") return "neutral";
  return "warning";
};

const toArabicDigits = (value: string | number) =>
  String(value).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);

const formatCountdown = (seconds: number) =>
  `00:${String(seconds).padStart(2, "0")}`;

// What the action link in each row says and where it goes
const rowAction = (status: RequestStatus, id: string, serviceName: string) => {
  if (status === "completed")
    return serviceName === "موعد عيادة"
      ? { label: "عرض الزيارة", to: `/doctor/requests/${id}` }
      : { label: "عرض التقرير", to: "/doctor/reports" };
  if (status === "rejected" || status === "expired")
    return { label: "عرض التفاصيل", to: `/doctor/requests/${id}` };
  return { label: "تفاصيل الزيارة", to: `/doctor/requests/${id}` };
};

type IncomingState = "pending" | "expired" | "handled";

function DoctorRequestsPage() {
  const navigate = useNavigate();
  const [requests, setRequests] = useState<DoctorRequest[]>(initialRequests);
  const [tab, setTab] = useState<(typeof TABS)[number]["key"]>("all");
  const [incomingState, setIncomingState] = useState<IncomingState>("pending");
  const [seconds, setSeconds] = useState(incomingRequest.responseSeconds);

  // Countdown for the incoming request; each tick lowers the seconds left
  useEffect(() => {
    if (incomingState !== "pending") return;
    const timer = window.setInterval(() => setSeconds((s) => Math.max(0, s - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [incomingState]);

  // The request expires when the countdown reaches zero
  const expired = incomingState === "pending" && seconds === 0;
  const shownState: IncomingState = expired ? "expired" : incomingState;

  const addToList = (status: RequestStatus) => {
    setRequests((prev) => [
      {
        id: incomingRequest.id,
        patient: incomingRequest.patient,
        service: "زيارة منزلية",
        amount: status === "rejected" || status === "expired" ? null : 250,
        status,
      },
      ...prev,
    ]);
  };

  const handleAccept = () => {
    // TODO: call the accept-request API
    addToList("accepted");
    setIncomingState("handled");
    navigate(`/doctor/requests/${incomingRequest.id}`);
  };

  const handleReject = () => {
    // TODO: call the reject-request API (the system then looks for another doctor)
    addToList("rejected");
    setIncomingState("handled");
  };

  const handleBackToRequests = () => {
    addToList("expired");
    setIncomingState("handled");
  };

  const currentTab = TABS.find((t) => t.key === tab)!;
  const visible = requests.filter(
    (r) => !currentTab.statuses || (currentTab.statuses as readonly string[]).includes(r.status),
  );

  return (
    <Box>
      <DoctorPageHeader
        breadcrumbs={[
          { label: "بوابة الطبيب", to: "/doctor/dashboard" },
          { label: "الطلبات وسجل الزيارات" },
        ]}
        title="الطلبات وسجل الزيارات"
        subtitle="راجع الطلبات الواردة والزيارات السابقة"
      />

      {/* Incoming request card */}
      {shownState !== "handled" && (
        <Box
          sx={{
            ...cardSx,
            bgcolor: "primary.light",
            mb: PAGE_SECTION_GAP,
            display: "flex",
            flexDirection: "column",
            gap: 2,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 2, flexWrap: "wrap" }}>
            <Typography variant="h5" component="h2" sx={{ fontWeight: 700 }}>
              {shownState === "pending"
                ? `طلب زيارة منزلية جديد • #${incomingRequest.id}`
                : `انتهت مهلة الطلب • #${incomingRequest.id}`}
            </Typography>
            <Typography
              role={shownState === "pending" ? "timer" : undefined}
              sx={{ fontSize: 13, fontWeight: 700, color: "primary.main" }}
            >
              {shownState === "pending"
                ? `متبقي للرد ${toArabicDigits(formatCountdown(seconds))}`
                : "انتهت المهلة • تم إغلاق العرض"}
            </Typography>
          </Box>

          <Typography sx={{ color: "text.secondary" }}>
            {incomingRequest.patient} · يبعد {incomingRequest.distanceKm} كم · {incomingRequest.specialty}
          </Typography>
          <Typography sx={{ color: "text.secondary" }}>
            ملخص أولي: {incomingRequest.summary}
          </Typography>

          {shownState === "pending" ? (
            <Box sx={{ display: "flex", alignItems: "center", gap: 2, flexWrap: "wrap" }}>
              <Button
                variant="contained"
                onClick={() => setSeconds(0)}
                sx={{
                  height: 40,
                  px: 3,
                  flex: "1 1 180px",
                }}
              >
                محاكاة انتهاء المهلة
              </Button>
              <Button
                variant="contained"
                onClick={handleAccept}
                sx={{
                  height: 44,
                  px: 3,
                  flex: "1 1 180px",
                }}
              >
                مراجعة وقبول
              </Button>
              <Button
                variant="contained"
                onClick={handleReject}
                sx={{
                  height: 40,
                  px: 3,
                  flex: "1 1 180px",
                }}
              >
                رفض الطلب
              </Button>
              <Typography variant="caption" sx={{ color: "text.secondary", flex: "1 1 200px" }}>
                بانتهاء المهلة يُغلق القبول ويُبحث عن طبيب من الاختصاص نفسه.
              </Typography>
            </Box>
          ) : (
            <Box sx={{ display: "flex", alignItems: "center", gap: 2, flexWrap: "wrap" }}>
              <Button
                variant="contained"
                onClick={handleBackToRequests}
                sx={{
                  height: 44,
                  px: "24px",
                }}
              >
                العودة إلى الطلبات
              </Button>
              <Typography variant="caption" sx={{ color: "text.secondary", flex: "1 1 240px" }}>
                لم يعد الطلب متاحًا للقبول. يبحث النظام عن طبيب آخر من طب الأسرة: لن يُسند الطلب لطبيبين.
              </Typography>
            </Box>
          )}
        </Box>
      )}

      {/* All requests */}
      <Box sx={cardSx}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 2,
            mb: 1,
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            جميع الطلبات
          </Typography>

          <TextField
            size="small"
            placeholder="ابحث برقم الطلب أو اسم المريض"
            aria-label="بحث في الطلبات"
            sx={{
              width: { xs: "100%", sm: 320 },
              maxWidth: 320,
              "& .MuiOutlinedInput-root": {
                borderRadius: "12px",
                backgroundColor: DOCTOR_COLORS.surface,
                "& .MuiOutlinedInput-notchedOutline": { borderColor: DOCTOR_COLORS.border },
                "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: DOCTOR_COLORS.primary },
              },
            }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchOutlinedIcon sx={{ color: "text.secondary", fontSize: 20 }} />
                  </InputAdornment>
                ),
              },
            }}
          />
        </Box>

        <Tabs
          value={tab}
          onChange={(_, value) => setTab(value)}
          aria-label="تصفية الطلبات"
          sx={{ mb: 2, "& .MuiTab-root": { minWidth: 0, px: 2 } }}
        >
          {TABS.map((t) => (
            <Tab key={t.key} value={t.key} label={t.label} />
          ))}
        </Tabs>

        <Box sx={{ overflowX: "auto" }}>
          <Box
            component="table"
            sx={tableSx}
          >
            <thead>
              <tr>
                <th>المريض / الطلب</th>
                <th>الخدمة</th>
                <th>المبلغ</th>
                <th>الحالة</th>
                <th>الإجراء</th>
              </tr>
            </thead>
            <tbody>
              {visible.length === 0 ? (
                <tr>
                  <td colSpan={5} style={{ textAlign: "center", color: "#3D5A52" }}>
                    لا توجد طلبات في هذا التصنيف.
                  </td>
                </tr>
              ) : (
                visible.map((r) => {
                  const action = rowAction(r.status, r.id, r.service);
                  return (
                    <tr key={`${r.id}-${r.status}`}>
                      <td style={{ fontWeight: 700 }}>
                        {r.patient} • #{toArabicDigits(r.id)}
                      </td>
                      <td>{r.service}</td>
                      <td style={{ fontVariantNumeric: "tabular-nums" }}>{r.amount === null ? "–" : `${toArabicDigits(r.amount)} ر.س`}</td>
                      <td>
                        <StatusBadge tone={statusTone(r.status)}>{STATUS_LABEL[r.status]}</StatusBadge>
                      </td>
                      <td>
                        <Link component={RouterLink} to={action.to} underline="hover" sx={{ fontWeight: 700, color: "primary.main" }}>
                          {action.label}
                        </Link>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </Box>
        </Box>

        <Typography variant="caption" sx={{ color: "text.secondary", display: "block", mt: 2 }}>
          عرض {toArabicDigits(visible.length)} طلبات من أصل {toArabicDigits(TOTAL_REQUESTS)}
        </Typography>
      </Box>
    </Box>
  );
}

export default DoctorRequestsPage;