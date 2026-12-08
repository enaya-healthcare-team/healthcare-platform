import { Box, Chip, Typography } from "@mui/material";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";

type StepState = "done" | "current" | "waiting";

const STEPS: { title: string; state: StepState; note: string }[] = [
  { title: "إنشاء الحساب", state: "done", note: "مكتمل" },
  { title: "رفع المستندات", state: "done", note: "مكتمل" },
  { title: "تدقيق الإدارة", state: "current", note: "قيد الإجراء" },
  { title: "تفعيل الحساب", state: "waiting", note: "بانتظار الموافقة" },
];

function VerificationSteps() {
  return (
    <Box sx={{ p: 3, borderRadius: 4, bgcolor: "background.paper", border: "1px solid", borderColor: "divider" }}>
      <Chip
        label="قيد المراجعة"
        size="small"
        sx={{ width: "100%", mb: 2, bgcolor: "#FDE9D3", color: "#9A4A00", fontWeight: 500 }}
      />
      <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
        حسابك في أيدٍ أمينة
      </Typography>

      <Box component="ol" sx={{ listStyle: "none", m: 0, p: 0, display: "flex", flexDirection: "column", gap: 2 }}>
        {STEPS.map((step, i) => (
          <Box component="li" key={step.title} sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <Box
              sx={{
                width: 32,
                height: 32,
                borderRadius: "50%",
                display: "grid",
                placeItems: "center",
                fontSize: 13,
                fontWeight: 700,
                flexShrink: 0,
                bgcolor: step.state === "done" ? "primary.main" : "primary.light",
                color: step.state === "done" ? "primary.contrastText" : "text.secondary",
                border: step.state === "current" ? "2px solid" : "none",
                borderColor: "primary.main",
              }}
            >
              {step.state === "done" ? <CheckRoundedIcon sx={{ fontSize: 18 }} /> : i + 1}
            </Box>
            <Box>
              <Typography sx={{ fontWeight: 700 }}>{step.title}</Typography>
              <Typography variant="caption" sx={{ color: "text.secondary" }}>
                {step.note}
              </Typography>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export default VerificationSteps;