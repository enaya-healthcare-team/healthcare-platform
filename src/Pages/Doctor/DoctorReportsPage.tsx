import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import {
  Box,
  Button,
  Divider,
  InputAdornment,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import { useNavigate } from "react-router";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import TaskAltOutlinedIcon from "@mui/icons-material/TaskAltOutlined";
import HourglassTopOutlinedIcon from "@mui/icons-material/HourglassTopOutlined";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import SearchOffOutlinedIcon from "@mui/icons-material/SearchOffOutlined";
import EventOutlinedIcon from "@mui/icons-material/EventOutlined";
import MedicalInformationOutlinedIcon from "@mui/icons-material/MedicalInformationOutlined";
import {
  REPORT_STATUS_LABEL,
  medicalReports,
} from "../../Utils/doctorReportsMock";
import type { ReportStatus } from "../../Utils/doctorReportsMock";
import { currentDoctor } from "../../Utils/doctorMock";
import { useAuth } from "../../Hooks/useAuth";
import {
  CARD_GAP,
  DOCTOR_COLORS,
  PAGE_SECTION_GAP,
  cardSx,
  iconTileSx,
  secondaryButtonSx,
} from "../../Components/Doctor/doctorStyles";
import DoctorPageHeader from "../../Components/Doctor/DoctorPageHeader";
import StatusBadge from "../../Components/Doctor/StatusBadge";
import { toArabic } from "../../Utils/format";

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("ar-EG", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

// Summary stat card: same layout as the dashboard stat cards (icon tile + label on top, number below).
interface SummaryCardProps {
  icon: ReactNode;
  label: string;
  value: string;
  note: string;
}

function SummaryCard({ icon, label, value, note }: SummaryCardProps) {
  return (
    <Box sx={{ ...cardSx, p: 2.5, height: "100%" }}>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
        <Box sx={iconTileSx(DOCTOR_COLORS.primary)}>{icon}</Box>
        <Typography sx={{ color: "text.secondary" }}>{label}</Typography>
      </Box>
      <Typography
        sx={{
          fontWeight: 700,
          fontSize: 32,
          lineHeight: 1.2,
          color: DOCTOR_COLORS.ink,
          fontVariantNumeric: "tabular-nums",
          mb: 0.5,
        }}
      >
        {value}
      </Typography>
      <Typography sx={{ color: "text.secondary", fontSize: 13 }}>
        {note}
      </Typography>
    </Box>
  );
}

// One info cell: icon + small secondary label on top, value directly under it.
function InfoCell({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: string;
}) {
  return (
    <Box sx={{ minWidth: 0 }}>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 0.75,
          mb: 0.5,
          color: "text.secondary",
        }}
      >
        <Box component="span" aria-hidden sx={{ display: "flex" }}>
          {icon}
        </Box>
        <Typography sx={{ fontSize: 12, color: "text.secondary" }}>
          {label}
        </Typography>
      </Box>
      <Typography sx={{ fontWeight: 600, fontSize: 14 }}>{value}</Typography>
    </Box>
  );
}

const reportCardSx = {
  p: 2.5,
  borderRadius: "16px",
  bgcolor: DOCTOR_COLORS.surface,
  border: `1px solid ${DOCTOR_COLORS.border}`,
  boxShadow: "0 1px 2px rgba(15,36,30,0.05)",
  transition:
    "box-shadow 180ms ease, transform 180ms ease, border-color 180ms ease",
  "&:hover": {
    boxShadow: "0 10px 24px rgba(15,36,30,0.10)",
    transform: "translateY(-2px)",
    borderColor: DOCTOR_COLORS.primary,
  },
  "@media (prefers-reduced-motion: reduce)": {
    transition: "none",
    "&:hover": { transform: "none" },
  },
} as const;

const textButtonSx = {
  minHeight: 40,
  fontWeight: 700,
  color: DOCTOR_COLORS.primary,
  textTransform: "none",
  "&:hover": { bgcolor: "rgba(0,108,78,0.06)" },
  "@media (prefers-reduced-motion: reduce)": { transition: "none" },
} as const;

const toggleButtonSx = {
  px: 2,
  py: 0.5,
  fontSize: 13,
  fontWeight: 700,
  textTransform: "none",
  color: DOCTOR_COLORS.slate,
  bgcolor: "transparent",
  "&:hover": { bgcolor: "rgba(0,108,78,0.06)" },
  "&.Mui-selected": {
    bgcolor: DOCTOR_COLORS.surface,
    color: DOCTOR_COLORS.primary,
    boxShadow: "0 1px 2px rgba(15,36,30,0.08)",
    "&:hover": { bgcolor: DOCTOR_COLORS.surface },
  },
  "&:focus-visible": {
    outline: `2px solid ${DOCTOR_COLORS.accent}`,
    outlineOffset: "2px",
  },
  "@media (prefers-reduced-motion: reduce)": { transition: "none" },
} as const;

function DoctorReportsPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [query, setQuery] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [status, setStatus] = useState<"all" | ReportStatus>("all");

  const rangeInvalid = !!from && !!to && to < from;
  const hasActiveFilters =
    query.trim() !== "" || from !== "" || to !== "" || status !== "all";

  const clearFilters = () => {
    setQuery("");
    setFrom("");
    setTo("");
    setStatus("all");
  };

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return medicalReports.filter((r) => {
      if (
        q &&
        !r.patient.toLowerCase().includes(q) &&
        !r.fileNumber.toLowerCase().includes(q)
      )
        return false;
      if (status !== "all" && r.status !== status) return false;
      if (!rangeInvalid && from && r.visitDate < from) return false;
      if (!rangeInvalid && to && r.visitDate > to) return false;
      return true;
    });
  }, [query, status, from, to, rangeInvalid]);

  const summary = useMemo(
    () => ({
      total: medicalReports.length,
      approved: medicalReports.filter((r) => r.status === "approved").length,
      review: medicalReports.filter((r) => r.status === "review").length,
    }),
    [],
  );

  return (
    <Box>
      <DoctorPageHeader
        breadcrumbs={[
          { label: "بوابة الطبيب", to: "/doctor/dashboard" },
          { label: "سجل التقارير الطبية" },
        ]}
        title="سجل التقارير الطبية"
        subtitle={`${user?.name} (${currentDoctor.specialty})`}
      />

      {/* Summary strip */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" },
          gap: CARD_GAP,
          mb: PAGE_SECTION_GAP,
        }}
      >
        <SummaryCard
          icon={<DescriptionOutlinedIcon aria-hidden />}
          label="إجمالي التقارير"
          value={toArabic(summary.total)}
          note="تقرير"
        />
        <SummaryCard
          icon={<TaskAltOutlinedIcon aria-hidden />}
          label="معتمدة"
          value={toArabic(summary.approved)}
          note="تقرير"
        />
        <SummaryCard
          icon={<HourglassTopOutlinedIcon aria-hidden />}
          label="قيد المراجعة"
          value={toArabic(summary.review)}
          note="تقرير"
        />
      </Box>

      {/* Filters — one compact card, single row on desktop */}
      <Box
        sx={{
          ...cardSx,
          p: 2,
          mb: PAGE_SECTION_GAP,
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: { md: "center" },
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        <TextField
          size="small"
          placeholder="ابحث باسم المريض أو رقم الملف"
          aria-label="بحث في التقارير"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          sx={{
            flex: { md: "1 1 240px" },
            minWidth: { xs: "100%", md: 220 },
            "& .MuiOutlinedInput-root": {
              borderRadius: "12px",
              backgroundColor: DOCTOR_COLORS.surface,
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: DOCTOR_COLORS.border,
              },
            },
          }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchOutlinedIcon
                    sx={{ color: "text.secondary", fontSize: 20 }}
                  />
                </InputAdornment>
              ),
            },
          }}
        />

        <ToggleButtonGroup
          exclusive
          size="small"
          value={status}
          onChange={(_, value) => {
            if (value) setStatus(value);
          }}
          aria-label="تصفية حسب حالة التقرير"
          sx={{
            bgcolor: DOCTOR_COLORS.mint,
            borderRadius: "10px",
            p: "3px",
            gap: "3px",
            "& .MuiToggleButtonGroup-grouped": {
              border: 0,
              borderRadius: "8px",
              "&:not(:first-of-type)": { marginInlineStart: 0 },
            },
          }}
        >
          <ToggleButton value="all" sx={toggleButtonSx}>
            الكل
          </ToggleButton>
          <ToggleButton value="approved" sx={toggleButtonSx}>
            {REPORT_STATUS_LABEL.approved}
          </ToggleButton>
          <ToggleButton value="review" sx={toggleButtonSx}>
            {REPORT_STATUS_LABEL.review}
          </ToggleButton>
        </ToggleButtonGroup>

        <Box sx={{ display: "flex", gap: 1, alignItems: "flex-start" }}>
          <TextField
            size="small"
            label="من تاريخ"
            type="date"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            error={rangeInvalid}
            slotProps={{ inputLabel: { shrink: true } }}
          />
          <TextField
            size="small"
            label="إلى تاريخ"
            type="date"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            error={rangeInvalid}
            helperText={rangeInvalid ? "النهاية بعد البداية." : undefined}
            slotProps={{ inputLabel: { shrink: true } }}
          />
        </Box>

        {hasActiveFilters && (
          <Button variant="text" onClick={clearFilters} sx={textButtonSx}>
            مسح التصفية
          </Button>
        )}
      </Box>

      {/* Reports */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
          gap: CARD_GAP,
          mb: PAGE_SECTION_GAP,
        }}
      >
        {visible.length === 0 ? (
          <Box
            sx={{
              ...cardSx,
              gridColumn: "1 / -1",
              py: 6,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              gap: 1.5,
            }}
          >
            <SearchOffOutlinedIcon
              aria-hidden
              sx={{ fontSize: 44, color: "text.secondary" }}
            />
            <Typography sx={{ color: "text.secondary", fontWeight: 600 }}>
              لا توجد تقارير مطابقة للبحث
            </Typography>
            <Button variant="text" onClick={clearFilters} sx={textButtonSx}>
              مسح التصفية
            </Button>
          </Box>
        ) : (
          visible.map((r) => (
            <Box key={r.id} sx={reportCardSx}>
              {/* Top row: avatar + patient + status */}
              <Box
                sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2 }}
              >
                <Box
                  aria-hidden
                  sx={{
                    width: 44,
                    height: 44,
                    flexShrink: 0,
                    borderRadius: "50%",
                    bgcolor: DOCTOR_COLORS.mint,
                    color: DOCTOR_COLORS.primary,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 700,
                    fontSize: 18,
                  }}
                >
                  {r.patient.trim().charAt(0)}
                </Box>
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography sx={{ fontWeight: 700 }} noWrap>
                    {r.patient}
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{ color: "text.secondary" }}
                  >
                    ملف {toArabic(r.fileNumber)}
                  </Typography>
                </Box>
                <StatusBadge
                  tone={r.status === "approved" ? "success" : "warning"}
                >
                  {REPORT_STATUS_LABEL[r.status]}
                </StatusBadge>
              </Box>

              {/* Middle: structured info cells (date | diagnosis) */}
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                  gap: 2,
                }}
              >
                <InfoCell
                  icon={<EventOutlinedIcon sx={{ fontSize: 16 }} />}
                  label="تاريخ الزيارة"
                  value={formatDate(r.visitDate)}
                />
                <InfoCell
                  icon={
                    <MedicalInformationOutlinedIcon sx={{ fontSize: 16 }} />
                  }
                  label="التشخيص"
                  value={r.diagnosis}
                />
              </Box>

              {/* Bottom: divider + actions */}
              <Divider sx={{ my: 2 }} />
              <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap" }}>
                <Button
                  variant="contained"
                  onClick={() => navigate(`/doctor/reports/${r.id}`)}
                >
                  عرض التقرير
                </Button>
                {r.status === "review" && (
                  <Button
                    variant="outlined"
                    onClick={() =>
                      navigate(`/doctor/requests/${r.visitId}/report`)
                    }
                    sx={secondaryButtonSx}
                  >
                    استكمال التقرير
                  </Button>
                )}
                {/* TODO: add a dated correction note instead of silently editing an approved report */}
              </Box>
            </Box>
          ))
        )}
      </Box>
    </Box>
  );
}

export default DoctorReportsPage;
