import { useState } from "react";
import type { ReactNode } from "react";
import {
  Box,
  Button,
  Link,
  ToggleButton,
  ToggleButtonGroup,
  Tooltip,
  Typography,
} from "@mui/material";
import { Link as RouterLink } from "react-router";
import PaymentsOutlinedIcon from "@mui/icons-material/PaymentsOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import EventAvailableOutlinedIcon from "@mui/icons-material/EventAvailableOutlined";
import AssignmentOutlinedIcon from "@mui/icons-material/AssignmentOutlined";
import TaskAltOutlinedIcon from "@mui/icons-material/TaskAltOutlined";
import RateReviewOutlinedIcon from "@mui/icons-material/RateReviewOutlined";
import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined";
import Diversity3OutlinedIcon from "@mui/icons-material/Diversity3Outlined";
import MonitorHeartOutlinedIcon from "@mui/icons-material/MonitorHeartOutlined";
import ChildCareOutlinedIcon from "@mui/icons-material/ChildCareOutlined";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import PersonAddAltOutlinedIcon from "@mui/icons-material/PersonAddAltOutlined";
import ReportProblemOutlinedIcon from "@mui/icons-material/ReportProblemOutlined";
import BadgeOutlinedIcon from "@mui/icons-material/BadgeOutlined";
import FileDownloadOutlinedIcon from "@mui/icons-material/FileDownloadOutlined";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import DoctorPageHeader from "../../Components/Doctor/DoctorPageHeader";
import {
  LineTrendChart,
  RevenueBarChart,
  SpecialtyBarList,
  StatusDonutChart,
  WeekBarChart,
} from "../../Components/Admin/AdminCharts";
import type {
  DonutSegment,
  SpecialtyBar,
} from "../../Components/Admin/AdminCharts";
import {
  CARD_GAP,
  CARD_PADDING,
  DOCTOR_COLORS,
  PAGE_HEADER_GAP,
  PAGE_SECTION_GAP,
  cardSx,
  helperTextSx,
  iconTileSx,
} from "../../Components/Doctor/doctorStyles";
import {
  ATTENTION_ITEMS,
  DEFAULT_PERIOD,
  MONTHLY_REVENUE,
  ORDERS_STATUS,
  ORDERS_STATUS_TOTAL,
  ORDERS_TREND,
  ORDERS_TREND_MAX,
  PERIOD_OPTIONS,
  REVENUE_MAX,
  SPECIALTY_VISITS,
  STATS,
  WEEK_ORDERS,
  WEEK_ORDERS_MAX,
} from "../../Utils/adminStatsMock";
import type { StatusTone } from "../../Utils/adminStatsMock";

const STATUS_COLORS: Record<StatusTone, string> = {
  green: DOCTOR_COLORS.primary,
  slate: DOCTOR_COLORS.slate,
  danger: DOCTOR_COLORS.danger,
};
const STATUS_ICONS: Record<StatusTone, ReactNode> = {
  green: <TaskAltOutlinedIcon />,
  slate: <RateReviewOutlinedIcon />,
  danger: <CancelOutlinedIcon />,
};

const STAT_ICONS: ReactNode[] = [
  <PaymentsOutlinedIcon key="revenue" aria-hidden />,
  <VerifiedUserOutlinedIcon key="doctors" aria-hidden />,
  <EventAvailableOutlinedIcon key="visits" aria-hidden />,
  <AssignmentOutlinedIcon key="orders" aria-hidden />,
];

const SPECIALTY_ICONS: ReactNode[] = [
  <Diversity3OutlinedIcon key="family" />,
  <MonitorHeartOutlinedIcon key="internal" />,
  <ChildCareOutlinedIcon key="kids" />,
  <HomeOutlinedIcon key="nursing" />,
];

const ATTENTION_ICONS: ReactNode[] = [
  <PersonAddAltOutlinedIcon key="accounts" aria-hidden />,
  <ReportProblemOutlinedIcon key="complaints" aria-hidden />,
  <BadgeOutlinedIcon key="join" aria-hidden />,
];
const ATTENTION_ROUTES = [
  "/admin/doctors",
  "/admin/complaints",
  "/admin/doctors",
];

const chartCardSx = { ...cardSx, display: "flex", flexDirection: "column" };
const chartBodySx = {
  flex: 1,
  minWidth: 0,
  display: "flex",
  flexDirection: "column",
};
// Chart subtitles: neutral, clamped to two lines with a reserved height so the
// three cards keep identical inner spacing.
const chartSubtitleSx = {
  color: "text.secondary",
  fontSize: 14,
  fontWeight: 400,
  lineHeight: 1.5,
  minHeight: 42,
  mb: 2,
  display: "-webkit-box",
  WebkitLineClamp: 2,
  WebkitBoxOrient: "vertical",
  overflow: "hidden",
} as const;

// Build the donut segments (color + icon) from the shared mock data.
const STATUS_SEGMENTS: DonutSegment[] = ORDERS_STATUS.map((slice) => ({
  label: slice.label,
  percent: slice.percent,
  color: STATUS_COLORS[slice.tone],
  shape: slice.shape,
  icon: STATUS_ICONS[slice.tone],
}));

const SPECIALTY_BARS: SpecialtyBar[] = SPECIALTY_VISITS.map((item, index) => ({
  label: item.label,
  percent: item.percent,
  icon: SPECIALTY_ICONS[index],
}));

function IconTile({ children }: { children: ReactNode }) {
  return <Box sx={iconTileSx(DOCTOR_COLORS.primary)}>{children}</Box>;
}

interface StatCardProps {
  icon: ReactNode;
  label: string;
  value: string;
  note: string;
}

function StatCard({ icon, label, value, note }: StatCardProps) {
  return (
    <Box sx={{ ...cardSx, p: { xs: CARD_PADDING, md: 3.5 } }}>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1,
          mb: { xs: 1, md: 2.5 },
        }}
      >
        <IconTile>{icon}</IconTile>
        <Typography sx={{ color: "text.secondary" }}>{label}</Typography>
      </Box>
      <Typography
        sx={{
          fontWeight: 700,
          fontSize: { xs: 28, md: 34 },
          lineHeight: 1.2,
          mb: { xs: 0.5, md: 1.5 },
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {value}
      </Typography>
      <Typography sx={helperTextSx}>{note}</Typography>
    </Box>
  );
}

function AdminStatsPage() {
  const [period, setPeriod] = useState(DEFAULT_PERIOD);

  return (
    <Box sx={{ width: "100%" }}>
      <DoctorPageHeader
        breadcrumbs={[
          { label: "إدارة المنصة", to: "/admin/dashboard" },
          { label: "لوحة الإحصائيات" },
        ]}
        title="لوحة الإحصائيات"
        subtitle="نظرة شاملة على أداء المنصة"
        actions={
          <>
            <ToggleButtonGroup
              value={period}
              exclusive
              size="small"
              onChange={(_event, next: string | null) => {
                if (next) setPeriod(next);
              }}
              aria-label="فترة التقرير"
              sx={{
                bgcolor: "#FFFFFF",
                borderRadius: "10px",
                p: 0.25,
                border: `1px solid ${DOCTOR_COLORS.border}`,
              }}
            >
              {PERIOD_OPTIONS.map((option) => (
                <ToggleButton
                  key={option.value}
                  value={option.value}
                  sx={{
                    border: 0,
                    borderRadius: "8px !important",
                    px: 1.5,
                    py: 0.5,
                    fontSize: 13,
                    fontWeight: 700,
                    color: "text.secondary",
                    "&.Mui-selected": {
                      bgcolor: "#DDF5EA",
                      color: DOCTOR_COLORS.primaryDark,
                      "&:hover": { bgcolor: "#DDF5EA" },
                    },
                  }}
                >
                  {option.label}
                </ToggleButton>
              ))}
            </ToggleButtonGroup>

            <Tooltip title="قريبًا" arrow>
              <span>
                <Button
                  variant="contained"
                  disabled
                  startIcon={<FileDownloadOutlinedIcon />}
                >
                  تصدير PDF
                </Button>
              </span>
            </Tooltip>
          </>
        }
      />

      {/* Stat cards */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            md: "repeat(4, 1fr)",
          },
          gap: CARD_GAP,
          mb: PAGE_SECTION_GAP,
        }}
      >
        {STATS.map((stat, index) => (
          <StatCard
            key={stat.label}
            icon={STAT_ICONS[index]}
            label={stat.label}
            value={stat.value}
            note={stat.note}
          />
        ))}
      </Box>

      {/* Activity overview */}
      <Typography variant="h6" sx={{ fontWeight: 700, mb: PAGE_HEADER_GAP }}>
        نظرة على النشاط
      </Typography>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            md: "repeat(3, 1fr)",
          },
          gap: CARD_GAP,
          alignItems: "stretch",
          mb: PAGE_SECTION_GAP,
        }}
      >
        <Box sx={chartCardSx}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
            تطور الطلبات
          </Typography>
          <Typography sx={chartSubtitleSx}>
            عدد الطلبات الواردة شهريًا خلال آخر ٦ أشهر (طلب/شهر)
          </Typography>
          <Box sx={chartBodySx}>
            <LineTrendChart points={ORDERS_TREND} yMax={ORDERS_TREND_MAX} />
          </Box>
        </Box>

        <Box sx={chartCardSx}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
            الطلبات الواردة هذا الأسبوع
          </Typography>
          <Typography sx={chartSubtitleSx}>
            عدد الطلبات في كل يوم (السبت إلى الجمعة)
          </Typography>
          <Box sx={chartBodySx}>
            <WeekBarChart points={WEEK_ORDERS} yMax={WEEK_ORDERS_MAX} />
          </Box>
        </Box>

        <Box sx={chartCardSx}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
            توزيع الطلبات حسب الحالة
          </Typography>
          <Typography sx={chartSubtitleSx}>
            نسبة الطلبات حسب الحالة خلال آخر ٦ أشهر (الإجمالي ١٠٠٪)
          </Typography>
          <Box sx={chartBodySx}>
            <StatusDonutChart
              total={ORDERS_STATUS_TOTAL}
              segments={STATUS_SEGMENTS}
              centerLabel="إجمالي الطلبات"
            />
          </Box>
        </Box>
      </Box>

      {/* Specialty share + monthly revenue */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", lg: "1fr 2fr" },
          gap: CARD_GAP,
          alignItems: "stretch",
          mb: PAGE_SECTION_GAP,
        }}
      >
        <Box sx={{ ...chartCardSx, p: { xs: CARD_PADDING, md: 3.5 } }}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
            توزيع الزيارات حسب التخصص
          </Typography>
          <Typography sx={{ ...chartSubtitleSx, minHeight: 0 }}>
            نسبة الزيارات المكتملة لكل تخصص خلال آخر ٦ أشهر (الإجمالي ١٠٠٪)
          </Typography>
          <Box sx={chartBodySx}>
            <SpecialtyBarList items={SPECIALTY_BARS} />
          </Box>
        </Box>

        <Box sx={{ ...chartCardSx, p: { xs: CARD_PADDING, md: 3.5 } }}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5 }}>
            الإيرادات الشهرية للمنصة
          </Typography>
          <Typography sx={{ ...chartSubtitleSx, minHeight: 0 }}>
            إيرادات العمولات والزيارات شهريًا خلال آخر ٦ أشهر (بالألف ريالات)
          </Typography>
          <Box sx={chartBodySx}>
            <RevenueBarChart points={MONTHLY_REVENUE} yMax={REVENUE_MAX} />
          </Box>
        </Box>
      </Box>

      {/* Needs attention today */}
      <Typography variant="h6" sx={{ fontWeight: 700, mb: PAGE_HEADER_GAP }}>
        يحتاج انتباهك اليوم
      </Typography>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" },
          gap: CARD_GAP,
        }}
      >
        {ATTENTION_ITEMS.map((item, index) => (
          <Box
            key={item.title}
            sx={{ ...cardSx, p: { xs: CARD_PADDING, md: 3.5 } }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 1,
                mb: 2.5,
              }}
            >
              <IconTile>{ATTENTION_ICONS[index]}</IconTile>
              <Typography
                sx={{
                  fontWeight: 700,
                  fontSize: { xs: 28, md: 34 },
                  lineHeight: 1.2,
                  color: DOCTOR_COLORS.primary,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {item.value}
              </Typography>
            </Box>
            <Typography sx={{ fontWeight: 700, mb: 1 }}>
              {item.title}
            </Typography>
            <Link
              component={RouterLink}
              to={ATTENTION_ROUTES[index]}
              underline="hover"
              sx={{
                fontWeight: 700,
                display: "inline-flex",
                alignItems: "center",
                gap: 0.5,
                fontSize: 14,
              }}
            >
              {item.action}
              <ArrowBackIcon sx={{ fontSize: 16 }} />
            </Link>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export default AdminStatsPage;
