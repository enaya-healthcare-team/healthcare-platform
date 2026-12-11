import { useEffect, useState } from "react";
import { Box, Breadcrumbs, Button, Link, Tab, Tabs, Typography } from "@mui/material";
import { Link as RouterLink, useNavigate } from "react-router";
import {
  STATUS_LABEL,
  TABS,
  TOTAL_REQUESTS,
  incomingRequest,
  initialRequests,
} from "../../Utils/doctorRequestsMock";
import type { DoctorRequest, RequestStatus } from "../../Utils/doctorRequestsMock";
import { cardSx } from "../../Components/Doctor/doctorStyles";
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
      <Breadcrumbs aria-label="مسار التنقل" sx={{ fontSize: 13, mb: 2 }}>
        <Link component={RouterLink} to="/doctor/dashboard" underline="hover" color="inherit">
          بوابة الطبيب
        </Link>
        <Typography sx={{ fontSize: 13 }}>الطلبات وسجل الزيارات</Typography>
      </Breadcrumbs>

      <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
        الطلبات وسجل الزيارات
      </Typography>
      <Typography sx={{ color: "text.secondary", mb: 3 }}>
        راجع الطلبات الواردة والزيارات السابقة
      </Typography>

      {/* Incoming request card */}
      {shownState !== "handled" && (
        <Box
          sx={{
            ...cardSx,
            bgcolor: "primary.light",
            mb: 2,
            display: "flex",
            flexDirection: "column",
            gap: 2,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 2, flexWrap: "wrap" }}>
            <Typography variant="h5" sx={{ fontWeight: 700 }}>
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
                  minHeight: 56,
                  px: 4,
                  flex: "1 1 180px",
                  fontWeight: 700,
                  transition: "box-shadow 150ms, background-color 150ms",
                  "@media (prefers-reduced-motion: reduce)": { transition: "none" },
                }}
              >
                محاكاة انتهاء المهلة
              </Button>
              <Button
                variant="contained"
                onClick={handleAccept}
                sx={{
                  minHeight: 56,
                  px: 4,
                  flex: "1 1 180px",
                  fontWeight: 700,
                  transition: "box-shadow 150ms, background-color 150ms",
                  "@media (prefers-reduced-motion: reduce)": { transition: "none" },
                }}
              >
                مراجعة وقبول
              </Button>
              <Button
                variant="contained"
                onClick={handleReject}
                sx={{
                  minHeight: 56,
                  px: 4,
                  flex: "1 1 180px",
                  fontWeight: 700,
                  transition: "box-shadow 150ms, background-color 150ms",
                  "@media (prefers-reduced-motion: reduce)": { transition: "none" },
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
                  minHeight: 56,
                  px: 5,
                  fontWeight: 700,
                  transition: "box-shadow 150ms, background-color 150ms",
                  "@media (prefers-reduced-motion: reduce)": { transition: "none" },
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
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
          جميع الطلبات
        </Typography>

        <Tabs
          value={tab}
          onChange={(_, value) => setTab(value)}
          aria-label="تصفية الطلبات"
          sx={{ mb: 2, "& .MuiTab-root": { fontWeight: 700, minWidth: 0, px: 2 } }}
        >
          {TABS.map((t) => (
            <Tab key={t.key} value={t.key} label={t.label} />
          ))}
        </Tabs>

        <Box sx={{ overflowX: "auto" }}>
          <Box
            component="table"
            sx={{
              width: "100%",
              borderCollapse: "collapse",
              minWidth: 640,
              "& th, & td": { textAlign: "start", py: 2, paddingInlineEnd: 2, fontSize: 14 },
              "& th": { color: "text.secondary", fontWeight: 500, borderBottom: "2px solid", borderColor: "divider" },
              "& td": { borderBottom: "1px solid", borderColor: "divider" },
              "& tbody tr": { transition: "background-color 150ms" },
              "& tbody tr:hover": { backgroundColor: "action.hover" },
              "& tbody tr:last-of-type td": { borderBottom: 0 },
            }}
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
                      <td>{r.amount === null ? "–" : `${toArabicDigits(r.amount)} ر.س`}</td>
                      <td>
                        <StatusBadge tone={statusTone(r.status)}>{STATUS_LABEL[r.status]}</StatusBadge>
                      </td>
                      <td>
                        <Link component={RouterLink} to={action.to} underline="hover" sx={{ fontWeight: 700 }}>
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