import { useMemo, useState } from "react";
import { Box, Button, MenuItem, TextField, Tooltip, Typography } from "@mui/material";
import { useNavigate } from "react-router";
import { REPORT_STATUS_LABEL, medicalReports } from "../../Utils/doctorReportsMock";
import type { ReportStatus } from "../../Utils/doctorReportsMock";
import { currentDoctor } from "../../Utils/doctorMock";
import { cardSx, secondaryButtonSx } from "../../Components/Doctor/doctorStyles";
import StatusBadge from "../../Components/Doctor/StatusBadge";

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("ar-EG", { day: "numeric", month: "long", year: "numeric" });

function DoctorReportsPage() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [status, setStatus] = useState<"all" | ReportStatus>("all");

  const rangeInvalid = !!from && !!to && to < from;

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return medicalReports.filter((r) => {
      if (q && !r.patient.toLowerCase().includes(q) && !r.fileNumber.toLowerCase().includes(q)) return false;
      if (status !== "all" && r.status !== status) return false;
      if (!rangeInvalid && from && r.visitDate < from) return false;
      if (!rangeInvalid && to && r.visitDate > to) return false;
      return true;
    });
  }, [query, status, from, to, rangeInvalid]);

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
        سجل التقارير الطبية
      </Typography>
      <Typography sx={{ mb: 3 }}>
        {currentDoctor.name} ({currentDoctor.specialty})
      </Typography>

      {/* Filters */}
      <Box sx={{ ...cardSx, mb: 2, display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" }, gap: 2 }}>
        <TextField
          label="بحث عن مريض أو تقرير"
          placeholder="الاسم أو رقم الملف"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          helperText="بحث وتصفية سجل التقارير"
        />
        <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1 }}>
          <TextField
            label="من تاريخ"
            type="date"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            error={rangeInvalid}
            slotProps={{ inputLabel: { shrink: true } }}
          />
          <TextField
            label="إلى تاريخ"
            type="date"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            error={rangeInvalid}
            helperText={rangeInvalid ? "النهاية بعد البداية." : undefined}
            slotProps={{ inputLabel: { shrink: true } }}
          />
        </Box>
        <TextField
          select
          label="حالة التقرير"
          value={status}
          onChange={(e) => setStatus(e.target.value as "all" | ReportStatus)}
          helperText="بحث وتصفية سجل التقارير"
        >
          <MenuItem value="all">الكل</MenuItem>
          <MenuItem value="approved">{REPORT_STATUS_LABEL.approved}</MenuItem>
          <MenuItem value="review">{REPORT_STATUS_LABEL.review}</MenuItem>
        </TextField>
      </Box>

      {/* Reports */}
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: 2, mb: 2 }}>
        {visible.length === 0 && (
          <Box sx={{ ...cardSx, textAlign: "center", color: "text.secondary" }}>لا توجد تقارير مطابقة للبحث.</Box>
        )}
        {visible.map((r) => (
          <Box key={r.id} sx={cardSx}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
              {r.patient}
            </Typography>
            <Typography sx={{ mb: 2 }}>
              تاريخ الزيارة: {formatDate(r.visitDate)} | التشخيص: {r.diagnosis}
            </Typography>
            <StatusBadge tone={r.status === "approved" ? "success" : "warning"} sx={{ mb: 2 }}>
              {REPORT_STATUS_LABEL[r.status]}
            </StatusBadge>
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 2 }}>
              {r.status === "review" ? (
                <Button
                  variant="contained"
                  onClick={() => navigate(`/doctor/requests/${r.visitId}/report`)}
                  sx={secondaryButtonSx}
                >
                  استكمال التقرير
                </Button>
              ) : (
                // TODO: add a dated correction note instead of silently editing an approved report
                <Tooltip title="تُضاف ملاحظة تصحيح مؤرخة؛ تتوفر قريبًا">
                  <span>
                    <Button variant="contained" disabled fullWidth sx={secondaryButtonSx}>
                      تعديل التقرير
                    </Button>
                  </span>
                </Tooltip>
              )}
              <Button
                variant="contained"
                onClick={() => navigate(`/doctor/reports/${r.id}`)}
                sx={{
                  minHeight: 52,
                  fontWeight: 700,
                  transition: "box-shadow 150ms, background-color 150ms",
                  "@media (prefers-reduced-motion: reduce)": { transition: "none" },
                }}
              >
                عرض التقرير
              </Button>
            </Box>
          </Box>
        ))}
      </Box>

      <Button fullWidth variant="contained" onClick={() => navigate("/doctor/dashboard")} sx={{ ...secondaryButtonSx, mb: 2 }}>
        العودة إلى لوحة الطبيب
      </Button>
    </Box>
  );
}

export default DoctorReportsPage;