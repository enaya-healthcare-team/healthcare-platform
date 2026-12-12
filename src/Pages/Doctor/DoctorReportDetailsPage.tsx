import { Box, Button, Tooltip, Typography } from "@mui/material";
import { useNavigate, useParams } from "react-router";
import { REPORT_STATUS_LABEL, medicalReports } from "../../Utils/doctorReportsMock";
import { CARD_GAP, PAGE_SECTION_GAP, cardSx, secondaryButtonSx } from "../../Components/Doctor/doctorStyles";
import DoctorPageHeader from "../../Components/Doctor/DoctorPageHeader";

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("ar-EG", { day: "numeric", month: "long", year: "numeric" });

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Box component="section" sx={{ ...cardSx }}>
      <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
        {title}
      </Typography>
      {children}
    </Box>
  );
}

function DoctorReportDetailsPage() {
  const navigate = useNavigate();
  const { reportId } = useParams();
  // TODO: load the report by :reportId from the API
  const report = medicalReports.find((r) => r.id === reportId);

  if (!report) {
    return (
      <Box>
        <DoctorPageHeader
          title="التقرير غير موجود"
          subtitle="قد يكون الرابط قديمًا أو أن التقرير لم يعد متاحًا."
        />
        <Button variant="contained" onClick={() => navigate("/doctor/reports")} sx={secondaryButtonSx}>
          العودة للسجل
        </Button>
      </Box>
    );
  }

  return (
    <Box>
      <DoctorPageHeader title="تفاصيل التقرير الطبي" />

      <Box sx={{ ...cardSx, mb: PAGE_SECTION_GAP }}>
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
          تقرير زيارة المريض: {report.patient}
        </Typography>
        <Typography sx={{ mb: 2 }}>
          تاريخ الزيارة: {formatDate(report.visitDate)} | رقم الملف: #{report.fileNumber}
        </Typography>
        {report.alert && (
          <Box role="alert" sx={{ color: "error.main", mb: 2 }}>
            <Typography sx={{ fontSize: 14 }}>
              تقرير {REPORT_STATUS_LABEL[report.status]} · مراجعة دوائية مطلوبة
            </Typography>
            <Typography sx={{ fontSize: 14 }}>{report.alert}</Typography>
          </Box>
        )}
        {/* TODO: enable once the full health information request page is built */}
        <Tooltip title="ستتوفر هذه الميزة قريبًا">
          <span>
            <Button
              fullWidth
              variant="contained"
              disabled
              sx={{
                height: 40,
              }}
            >
              طلب المعلومات الصحية الكاملة للمريض
            </Button>
          </span>
        </Tooltip>
      </Box>

      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: CARD_GAP, mb: PAGE_SECTION_GAP }}>
        <Section title="الأعراض والشكوى">
          <Box component="ul" sx={{ m: 0, p: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 1.5 }}>
            {report.symptoms.map((s) => (
              <li key={s}>- {s}</li>
            ))}
          </Box>
        </Section>

        <Section title="الأدوية الموصى بها">
          <Box component="ul" sx={{ m: 0, p: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 1.5 }}>
            {report.medications.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </Box>
        </Section>
      </Box>

      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: CARD_GAP, mb: PAGE_SECTION_GAP }}>
        <Section title="التشخيص الطبي">
          <Typography>{report.diagnosisDetails}</Typography>
        </Section>

        <Section title="الإرشادات الطبية">
          <Typography>{report.instructions}</Typography>
        </Section>
      </Box>

      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" }, gap: 2, mb: 2 }}>
        <Button variant="contained" onClick={() => navigate("/doctor/reports")} sx={secondaryButtonSx}>
          العودة للسجل
        </Button>
        {/* TODO: add a dated correction note instead of silently editing an approved report */}
        <Tooltip title="تُضاف ملاحظة تصحيح مؤرخة؛ تتوفر قريبًا">
          <span>
            <Button fullWidth variant="contained" disabled sx={secondaryButtonSx}>
              تعديل التقرير
            </Button>
          </span>
        </Tooltip>
        {/* TODO: generate and download the PDF report */}
        <Tooltip title="تتوفر قريبًا">
          <span>
            <Button
              fullWidth
              variant="contained"
              disabled
              sx={{
                height: 40,
              }}
            >
              تحميل التقرير PDF
            </Button>
          </span>
        </Tooltip>
      </Box>
    </Box>
  );
}

export default DoctorReportDetailsPage;