import { Box, List, ListItemButton, ListItemIcon, ListItemText, Typography } from "@mui/material";
import type { SxProps, Theme } from "@mui/material/styles";
import { useLocation, useNavigate } from "react-router";
import { useAuth } from "../../Hooks/useAuth";
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import AssignmentOutlinedIcon from "@mui/icons-material/AssignmentOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import AccountBalanceWalletOutlinedIcon from "@mui/icons-material/AccountBalanceWalletOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";
import EventAvailableOutlinedIcon from "@mui/icons-material/EventAvailableOutlined";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";
import {
  HEADER_HEIGHT,
  SIDEBAR_BG,
  SIDEBAR_FOCUS_RING,
  SIDEBAR_TEXT,
  SIDEBAR_WIDTH,
  SIDEBAR_Z_INDEX,
} from "./doctorStyles";

const NAV_ITEMS = [
  { label: "لوحة الطبيب", to: "/doctor/dashboard", icon: <DashboardOutlinedIcon /> },
  { label: "الطلبات والزيارات", to: "/doctor/requests", icon: <AssignmentOutlinedIcon /> },
  { label: "التقارير الطبية للمرضى", to: "/doctor/reports", icon: <DescriptionOutlinedIcon /> },
  { label: "المحفظة والأرباح", to: "/doctor/wallet", icon: <AccountBalanceWalletOutlinedIcon /> },
  { label: "الوثائق والتحقق", to: "/doctor/verification", icon: <VerifiedUserOutlinedIcon /> },
  { label: "الدعم والشكاوى", to: "/doctor/support", icon: <SupportAgentOutlinedIcon /> },
  { label: "جدول التوافر", to: "/doctor/availability", icon: <EventAvailableOutlinedIcon /> },
];

// Shared item styling: hover + a clearly visible focus ring on the dark surface.
const itemSx: SxProps<Theme> = {
  position: "relative",
  borderRadius: "10px",
  mb: 0.5,
  color: SIDEBAR_TEXT,
  transition: "background-color 150ms, color 150ms",
  "&:hover": { bgcolor: "rgba(255,255,255,0.05)" },
  "&.Mui-selected": {
    bgcolor: "rgba(255,255,255,0.08)",
    color: "#FFFFFF",
    "&::before": {
      content: '""',
      position: "absolute",
      insetInlineStart: 0,
      top: 8,
      bottom: 8,
      width: "3px",
      borderRadius: "999px",
      bgcolor: "#2FD08F",
    },
  },
  "&.Mui-selected:hover": { bgcolor: "rgba(255,255,255,0.08)" },
  "&:focus-visible": { outline: SIDEBAR_FOCUS_RING, outlineOffset: "2px" },
  "@media (prefers-reduced-motion: reduce)": { transition: "none" },
};

const itemTextSx = (selected: boolean) => ({ fontSize: 14, fontWeight: selected ? 700 : 500 });

const dockedSx: SxProps<Theme> = {
  width: SIDEBAR_WIDTH,
  flexShrink: 0,
  alignSelf: "flex-start",
  position: "sticky",
  top: `${HEADER_HEIGHT}px`,
  height: `calc(100vh - ${HEADER_HEIGHT}px)`,
  zIndex: SIDEBAR_Z_INDEX,
  bgcolor: SIDEBAR_BG,
  color: SIDEBAR_TEXT,
  borderInlineStart: "1px solid rgba(255,255,255,0.06)",
  p: 2,
  overflowY: "auto",
  display: { xs: "none", lg: "flex" },
  flexDirection: "column",
  gap: 2,
};

const drawerSx: SxProps<Theme> = {
  width: "100%",
  height: "100%",
  bgcolor: SIDEBAR_BG,
  color: SIDEBAR_TEXT,
  p: 2,
  overflowY: "auto",
  display: "flex",
  flexDirection: "column",
  gap: 2,
};

interface DoctorSidebarProps {
  // "docked" = the fixed desktop rail; "drawer" = rendered inside the mobile Drawer.
  variant?: "docked" | "drawer";
  onNavigate?: () => void;
}

function DoctorSidebar({ variant = "docked", onNavigate }: DoctorSidebarProps) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  const goTo = (to: string) => {
    navigate(to);
    onNavigate?.();
  };

  return (
    <Box component="aside" sx={variant === "drawer" ? drawerSx : dockedSx}>
      <Typography variant="caption" sx={{ color: "rgba(207,227,219,0.7)", px: 1 }}>
        بوابة الطبيب
      </Typography>

      <List component="nav" aria-label="تنقل بوابة الطبيب" sx={{ p: 0 }}>
        {NAV_ITEMS.map((item) => {
          const selected = pathname.startsWith(item.to);
          return (
            <ListItemButton
              key={item.to}
              selected={selected}
              onClick={() => goTo(item.to)}
              sx={itemSx}
            >
              <ListItemIcon sx={{ minWidth: 36, color: "inherit" }}>{item.icon}</ListItemIcon>
              <ListItemText primary={item.label} slotProps={{ primary: { sx: itemTextSx(selected) } }} />
            </ListItemButton>
          );
        })}

        <ListItemButton onClick={handleLogout} sx={itemSx}>
          <ListItemIcon sx={{ minWidth: 36, color: "inherit" }}>
            <LogoutOutlinedIcon />
          </ListItemIcon>
          <ListItemText primary="تسجيل الخروج" slotProps={{ primary: { sx: itemTextSx(false) } }} />
        </ListItemButton>
      </List>

      {/* Help card pinned to the bottom; the rail scrolls internally on short viewports. */}
      <Box sx={{ mt: "auto", p: 2, borderRadius: "12px", bgcolor: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)" }}>
        <Typography sx={{ fontWeight: 700, color: "#FFFFFF", mb: 0.5 }}>
          معك في كل خطوة
        </Typography>
        <Typography variant="caption" sx={{ color: SIDEBAR_TEXT, display: "block", mb: 1.5 }}>
          مركز المساعدة والدعم متاح على مدار الساعة.
        </Typography>
        <Typography
          component="button"
          type="button"
          onClick={() => goTo("/doctor/support")}
          sx={{
            border: 0,
            background: "none",
            p: 0,
            cursor: "pointer",
            fontFamily: "inherit",
            fontWeight: 700,
            fontSize: 14,
            color: "#2FD08F",
            borderRadius: "6px",
            "&:focus-visible": { outline: SIDEBAR_FOCUS_RING, outlineOffset: "2px" },
          }}
        >
          مركز المساعدة
        </Typography>
      </Box>
    </Box>
  );
}

export default DoctorSidebar;
