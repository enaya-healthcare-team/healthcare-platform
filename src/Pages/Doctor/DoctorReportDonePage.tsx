import { Box, Button, Typography } from "@mui/material";
import { useNavigate } from "react-router";

const cardSx = {
  p: 3,
  borderRadius: 4,
  bgcolor: "background.paper",
  border: "1px solid",
  borderColor: "divider",
} as const;

function DoctorReportDonePage() {
  const navigate = useNavigate();

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
        تم اعتماد التقرير
      </Typography>
      <Typography sx={{ color: "text.secondary", mb: 3 }}>أُغلقت الزيارة وأصبح التقرير متاحًا للمريض.</Typography>

      <Box sx={cardSx}>
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
          تم اعتماد التقرير
        </Typography>
        <Box role="status" sx={{ mb: 3, py: 1, px: 2, borderRadius: 5, textAlign: "center", fontSize: 13, bgcolor: "#D2F7E2", color: "primary.main" }}>
          تم النشر · نموذج تقرير مكتمل
        </Box>
        <Typography sx={{ fontWeight: 700, mb: 3 }}>
          أصبح التقرير المرتبط بالزيارة المكتملة متاحًا للمريض. أُضيف الإجراء إلى سجل التدقيق.
        </Typography>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <Button
            variant="contained"
            onClick={() => navigate("/doctor/reports")} // TODO: open this specific approved report
            sx={{ minHeight: 52, fontWeight: 700 }}
          >
            عرض التقرير المعتمد
          </Button>
          <Button
            variant="contained"
            onClick={() => navigate("/doctor/requests")}
            sx={{ minHeight: 52, fontWeight: 700, bgcolor: "primary.light", color: "primary.dark", boxShadow: "none", "&:hover": { bgcolor: "primary.light", boxShadow: "none" } }}
          >
            العودة إلى سجل الزيارات
          </Button>
        </Box>
      </Box>
    </Box>
  );
}

export default DoctorReportDonePage;