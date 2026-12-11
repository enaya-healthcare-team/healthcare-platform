import { useState } from "react";
import { Box, Breadcrumbs, Button, Link, TextField, Typography } from "@mui/material";
import { Link as RouterLink, useNavigate, useParams } from "react-router";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { visitDetails } from "../../Utils/doctorRequestsMock";
import { cardSx, secondaryButtonSx } from "../../Components/Doctor/doctorStyles";

const MAX_MESSAGE = 2000;

const toArabicDigits = (value: string | number) =>
  String(value).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);

interface ChatMessage {
  from: "patient" | "doctor";
  text: string;
}

// Illustrative map only. TODO: replace with a real map and live GPS route
function RouteMap({ etaMinutes }: { etaMinutes: number }) {
  return (
    <Box sx={{ position: "relative", borderRadius: 4, overflow: "hidden", bgcolor: "#D2F7E2", minHeight: 360, height: "100%" }}>
      <Box
        component="svg"
        viewBox="0 0 830 360"
        preserveAspectRatio="xMidYMid slice"
        aria-label="خريطة توضيحية لمسار الطبيب إلى المريض"
        role="img"
        sx={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {[80, 230, 380, 530, 680].map((x) => (
          <rect key={`v${x}`} x={x} y="0" width="22" height="380" fill="#F4F8F7" />
        ))}
        {[60, 160, 270, 340].map((y) => (
          <rect key={`h${y}`} x="0" y={y} width="800" height="20" fill="#F4F8F7" />
        ))}
        <polyline
          points="110,250 110,210 262,210 262,140 412,140 412,70 640,70"
          fill="none"
          stroke="#006C4E"
          strokeWidth="9"
          strokeLinejoin="round"
        />
        <circle cx="110" cy="250" r="14" fill="#006C4E" stroke="#fff" strokeWidth="4" />
        <circle cx="640" cy="70" r="14" fill="#0F241E" stroke="#fff" strokeWidth="4" />
        <text x="582" y="45" fontSize="16" fill="#0F241E" fontFamily="Tajawal">المريض</text>
      </Box>
      <Box
        sx={{
          position: "absolute",
          top: 16,
          insetInlineEnd: 16,
          px: 2,
          py: 0.5,
          borderRadius: 5,
          bgcolor: "primary.light",
          fontSize: 12,
          fontWeight: 700,
          color: "primary.main",
        }}
      >
        مشاركة GPS مفعّلة
      </Box>
      <Typography
        sx={{ position: "absolute", bottom: 12, insetInlineEnd: 16, fontSize: 13, fontWeight: 700, color: "primary.main" }}
      >
        خريطة توضيحية • {toArabicDigits(etaMinutes)} دقيقة للوصول
      </Typography>
    </Box>
  );
}

function DoctorVisitDetailsPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  // TODO: load the visit by the :id route param from the API
  const visit = visitDetails;

  const [arrived, setArrived] = useState(false);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    { from: "patient", text: "المبنى ١٢، الطابق الثاني، بجانب الصيدلية." },
    { from: "doctor", text: `شكرًا، سأصل خلال ${toArabicDigits(visit.etaMinutes)} دقيقة.` },
  ]);

  const handleSend = () => {
    const text = draft.trim();
    if (!text) return;
    // TODO: send the message through the chat API
    setMessages((prev) => [...prev, { from: "doctor", text }]);
    setDraft("");
  };

  return (
    <Box>
      <Breadcrumbs aria-label="مسار التنقل" sx={{ fontSize: 13, mb: 2 }}>
        <Link component={RouterLink} to="/doctor/dashboard" underline="hover" color="inherit">
          بوابة الطبيب
        </Link>
        <Link component={RouterLink} to="/doctor/requests" underline="hover" color="inherit">
          الطلبات وسجل الزيارات
        </Link>
        <Typography sx={{ fontSize: 13 }}>تفاصيل الزيارة وموقع المريض</Typography>
      </Breadcrumbs>

      <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
        تفاصيل الزيارة وموقع المريض
      </Typography>
      <Typography sx={{ color: "text.secondary", mb: 3 }}>كل ما تحتاجه لتقديم رعاية أفضل</Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", lg: "repeat(3, 1fr)" },
          gap: 2,
          alignItems: "start",
        }}
      >
        {/* Map (spans two columns) */}
        <Box sx={{ gridColumn: { lg: "span 2" }, height: "100%" }}>
          <RouteMap etaMinutes={visit.etaMinutes} />
        </Box>

        {/* Patient card */}
        <Box sx={cardSx}>
          <Box sx={{ display: "inline-block", px: 2, py: 0.5, mb: 2, borderRadius: 5, bgcolor: "primary.light", fontSize: 12, color: "primary.main", fontWeight: 700 }}>
            طلب #{toArabicDigits(visit.id)} • مؤكد
          </Box>
          <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
            {visit.patient}
          </Typography>
          <Typography sx={{ color: "text.secondary" }}>
            {toArabicDigits(visit.age)} سنة • {visit.visitType}
          </Typography>
          <Typography sx={{ color: "text.secondary", mb: 2 }}>{visit.when}</Typography>
          <Typography sx={{ fontWeight: 700, mb: 0.5 }}>موقع المريض</Typography>
          <Typography sx={{ color: "text.secondary", mb: 2 }}>{visit.address}</Typography>
          <Typography variant="caption" sx={{ color: "text.secondary" }}>
            موقعك يُشارَك فقط أثناء الزيارة النشطة.
          </Typography>
        </Box>

        {/* Smart summary + medical history */}
        <Box sx={cardSx}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
            ملخص المساعد الذكي
          </Typography>
          <Typography sx={{ color: "text.secondary", mb: 3 }}>{visit.aiSummary}</Typography>
          <Typography sx={{ fontWeight: 700, color: "primary.main", mb: 1 }}>السجل الطبي المصرّح</Typography>
          <Box component="ul" sx={{ m: 0, p: 0, listStyle: "none", color: "text.secondary", display: "flex", flexDirection: "column", gap: 0.5, mb: 2 }}>
            {visit.medicalHistory.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </Box>
          {/* TODO: link to the patient's reports and attachments */}
          <Link component={RouterLink} to="/doctor/reports" underline="hover" sx={{ fontWeight: 700, display: "inline-flex", alignItems: "center", gap: 0.5 }}>
            <ArrowBackIcon sx={{ fontSize: 16 }} />
            {visit.lastReport}
          </Link>
        </Box>

        {/* Chat */}
        <Box sx={cardSx}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
            المحادثة مع المريض
          </Typography>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5, mb: 2 }} aria-live="polite">
            {messages.map((m, i) => (
              <Box
                key={i}
                sx={{
                  alignSelf: m.from === "doctor" ? "stretch" : "stretch",
                  p: 2,
                  borderRadius: 3,
                  bgcolor: m.from === "doctor" ? "primary.main" : "primary.light",
                  color: m.from === "doctor" ? "primary.contrastText" : "text.primary",
                  fontSize: 14,
                }}
              >
                {m.text}
              </Box>
            ))}
          </Box>
          <Box sx={{ display: "flex", alignItems: "flex-end", gap: 1 }}>
            <TextField
              fullWidth
              size="small"
              label="رسالة إلى المريض"
              placeholder="اكتب رسالة…"
              value={draft}
              onChange={(e) => setDraft(e.target.value.slice(0, MAX_MESSAGE))}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleSend();
                }
              }}
              helperText={`اكتب رسالة واضحة، بحد أقصى ${toArabicDigits(MAX_MESSAGE)} حرف.`}
            />
            <Button
              variant="contained"
              onClick={handleSend}
              disabled={!draft.trim()}
              sx={{
                minHeight: 40,
                px: 3,
                fontWeight: 700,
                transition: "box-shadow 150ms, background-color 150ms",
                "@media (prefers-reduced-motion: reduce)": { transition: "none" },
              }}
            >
              إرسال
            </Button>
          </Box>
        </Box>

        {/* Next stage */}
        <Box sx={cardSx}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
            المرحلة التالية
          </Typography>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
            <Button
              variant="contained"
              disabled={arrived}
              onClick={() => setArrived(true)} // TODO: notify the patient through the API
              sx={{
                minHeight: 52,
                fontWeight: 700,
                transition: "box-shadow 150ms, background-color 150ms",
                "@media (prefers-reduced-motion: reduce)": { transition: "none" },
              }}
            >
              {arrived ? "تم تأكيد الوصول" : "تأكيد الوصول"}
            </Button>
            <Button
              variant="contained"
              disabled={!arrived}
              onClick={() => navigate(`/doctor/requests/${id}/report`)}
              sx={secondaryButtonSx}
            >
              كتابة التقرير الطبي
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default DoctorVisitDetailsPage;