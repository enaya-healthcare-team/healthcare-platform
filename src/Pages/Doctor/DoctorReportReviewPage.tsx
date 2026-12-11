import { Box, Button, Typography } from "@mui/material";
import { Navigate, useLocation, useNavigate, useParams } from "react-router";
import { visitDetails } from "../../Utils/doctorRequestsMock";
import type { ReportForm } from "../../Utils/reportSchemas";
import { cardSx, secondaryButtonSx } from "../../Components/Doctor/doctorStyles";
import { toArabic } from "../../Utils/format";

function DoctorReportReviewPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();
  const report = (location.state as { report?: ReportForm } | null)?.report;
  const visit = visitDetails;

  // Opening this page directly (or after a refresh) has no report to review
  if (!report) return <Navigate to={`/doctor/requests/${id}/report`} replace />;

  const medications = report.medications.filter((m) => m.name);

  const handleApprove = () => {
    // TODO: send the approved report through the API, then close the visit
    navigate(`/doctor/requests/${id}/report/done`, { state: { report } });
  };

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
        مراجعة واعتماد التقرير
      </Typography>
      <Typography sx={{ color: "text.secondary", mb: 3 }}>لا تعتمد التقرير إلا بعد التحقّق من المحتوى السريري.</Typography>

      <Box sx={cardSx}>
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
          مراجعة واعتماد التقرير
        </Typography>
        <Box sx={{ mb: 3, py: 1, px: 2, borderRadius: 5, textAlign: "center", fontSize: 13, bgcolor: "#FFEBD2", color: "#B45309" }}>
          خطوة اعتماد نهائي
        </Box>

        <Typography sx={{ fontWeight: 700, mb: 0.5 }}>
          {visit.patient} · زيارة #{toArabic(id ?? visit.id)}
        </Typography>
        <Typography sx={{ fontWeight: 700, mb: 2 }}>راجع العلامات الحيوية والتشخيص والأدوية والإرشادات وموعد المتابعة.</Typography>

        <Box component="dl" sx={{ m: 0, mb: 3, p: 2, borderRadius: 3, bgcolor: "primary.light", display: "grid", gridTemplateColumns: "max-content 1fr", columnGap: 3, rowGap: 1 }}>
          <dt style={{ fontWeight: 700 }}>العلامات الحيوية</dt>
          <dd style={{ margin: 0 }}>
            حرارة {toArabic(report.temperature)} · ضغط {toArabic(report.bloodPressure)} · نبض {toArabic(report.pulse)}
          </dd>
          <dt style={{ fontWeight: 700 }}>التشخيص</dt>
          <dd style={{ margin: 0 }}>{report.diagnosis}</dd>
          <dt style={{ fontWeight: 700 }}>الأدوية</dt>
          <dd style={{ margin: 0 }}>
            {medications.length === 0 ? "لا أدوية موصى بها" : medications.map((m) => `${m.name} (${m.dosage})`).join("، ")}
          </dd>
          <dt style={{ fontWeight: 700 }}>الإرشادات</dt>
          <dd style={{ margin: 0 }}>{report.instructions}</dd>
          <dt style={{ fontWeight: 700 }}>المتابعة</dt>
          <dd style={{ margin: 0 }}>
            {toArabic(report.followUpDate)} · {toArabic(report.followUpTime)}
          </dd>
        </Box>

        <Typography sx={{ fontWeight: 700, mb: 3 }}>
          نموذج تقرير مكتمل: العلامات الحيوية والتشخيص وخطة العلاج والمتابعة مدخلة. راجع كل بند قبل التوقيع.
        </Typography>

        <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mb: 2 }}>
          <Button
            variant="contained"
            onClick={handleApprove}
            sx={{
              minHeight: 52,
              fontWeight: 700,
              transition: "box-shadow 150ms, background-color 150ms",
              "@media (prefers-reduced-motion: reduce)": { transition: "none" },
            }}
          >
            اعتماد التقرير المكتمل
          </Button>
          <Button
            variant="contained"
            onClick={() => navigate(`/doctor/requests/${id}/report`, { state: { report } })}
            sx={secondaryButtonSx}
          >
            العودة لاستكمال التقرير
          </Button>
        </Box>
        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          بعد الاعتماد، لا يُعدَّل التقرير بصمت؛ تُضاف ملاحظة تصحيح مؤرخة مع سجل تدقيق.
        </Typography>
      </Box>
    </Box>
  );
}

export default DoctorReportReviewPage;