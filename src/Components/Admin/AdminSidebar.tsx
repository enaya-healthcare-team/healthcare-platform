import {
  Box,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
} from "@mui/material";
import type { SxProps, Theme } from "@mui/material/styles";
import { useLocation, useNavigate } from "react-router";
import { useAuth } from "../../Hooks/useAuth";
import BarChartOutlinedIcon from "@mui/icons-material/BarChartOutlined";
import ManageAccountsOutlinedIcon from "@mui/icons-material/ManageAccountsOutlined";
import AssignmentOutlinedIcon from "@mui/icons-material/AssignmentOutlined";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";
import PaymentsOutlinedIcon from "@mui/icons-material/PaymentsOutlined";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";
import {
  DOCTOR_COLORS,
  HEADER_HEIGHT,
  SIDEBAR_ACTIVE_BG,
  SIDEBAR_BG,
  SIDEBAR_FOCUS_RING,
  SIDEBAR_HOVER_BG,
  SIDEBAR_TEXT,
  SIDEBAR_WIDTH,
  SIDEBAR_Z_INDEX,
} from "../Doctor/doctorStyles";

const NAV_ITEMS = [
  { label: "الإحصائيات", to: "/admin/dashboard", icon: <BarChartOutlinedIcon /> },
  { label: "الأطباء والحسابات", to: "/admin/doctors", icon: <ManageAccountsOutlinedIcon /> },
  { label: "مراقبة الطلبات", to: "/admin/orders", icon: <AssignmentOutlinedIcon /> },
  { label: "الشكاوى والتقييمات", to: "/admin/complaints", icon: <SupportAgentOutlinedIcon /> },
  { label: "الأسعار والمدفوعات", to: "/admin/pricing", icon: <PaymentsOutlinedIcon /> },
];

// Shared item styling: hover + a clearly visible focus ring on the light surface.
const itemSx: SxProps<Theme> = {
  borderRadius: "12px",
  mb: 0.5,
  color: DOCTOR_COLORS.ink,
  transition: "background-color 150ms, color 150ms",
  "&:hover": { bgcolor: SIDEBAR_HOVER_BG },
  "&.Mui-selected": {
    bgcolor: SIDEBAR_ACTIVE_BG,
    color: DOCTOR_COLORS.primaryDark,
  },
  "&.Mui-selected:hover": { bgcolor: SIDEBAR_ACTIVE_BG },
  "&:focus-visible": { outline: SIDEBAR_FOCUS_RING, outlineOffset: "2px" },
  "@media (prefers-reduced-motion: reduce)": { transition: "none" },
};

const itemTextSx = (selected: boolean) => ({
  fontSize: 14,
  fontWeight: selected ? 700 : 500,
});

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
  borderInlineStart: `1px solid ${DOCTOR_COLORS.border}`,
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

interface AdminSidebarProps {
  // "docked" = the fixed desktop rail; "drawer" = rendered inside the mobile Drawer.
  variant?: "docked" | "drawer";
  onNavigate?: () => void;
}

function AdminSidebar({ variant = "docked", onNavigate }: AdminSidebarProps) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = async () => {
    onNavigate?.();
    await logout();
    navigate("/login", { replace: true });
  };

  const goTo = (to: string) => {
    navigate(to);
    onNavigate?.();
  };

  return (
    <Box component="aside" sx={variant === "drawer" ? drawerSx : dockedSx}>
      <Typography variant="caption" sx={{ color: "text.secondary", px: 1 }}>
        إدارة المنصة
      </Typography>

      <List component="nav" aria-label="تنقل لوحة الأدمن" sx={{ p: 0 }}>
        {NAV_ITEMS.map((item) => {
          const selected = pathname.startsWith(item.to);
          return (
            <ListItemButton
              key={item.to}
              selected={selected}
              aria-current={selected ? "page" : undefined}
              onClick={() => goTo(item.to)}
              sx={itemSx}
            >
              <ListItemIcon
                sx={{
                  minWidth: 36,
                  color: selected ? DOCTOR_COLORS.primary : "text.secondary",
                }}
              >
                {item.icon}
              </ListItemIcon>
              <ListItemText
                primary={item.label}
                slotProps={{ primary: { sx: itemTextSx(selected) } }}
              />
            </ListItemButton>
          );
        })}

        <ListItemButton onClick={handleLogout} sx={itemSx}>
          <ListItemIcon sx={{ minWidth: 36, color: "text.secondary" }}>
            <LogoutOutlinedIcon />
          </ListItemIcon>
          <ListItemText
            primary="تسجيل الخروج"
            slotProps={{ primary: { sx: itemTextSx(false) } }}
          />
        </ListItemButton>
      </List>

      {/* Help card pinned to the bottom; the rail scrolls internally on short viewports. */}
      <Box sx={{ mt: "auto", p: 2, borderRadius: "16px", bgcolor: DOCTOR_COLORS.mint }}>
        <Typography sx={{ fontWeight: 700, color: DOCTOR_COLORS.ink, mb: 0.5 }}>
          معك في كل خطوة
        </Typography>
        <Typography
          variant="caption"
          sx={{ color: "text.secondary", display: "block", mb: 1.5 }}
        >
          مركز المساعدة والدعم متاح على مدار الساعة.
        </Typography>
        <Typography
          component="button"
          type="button"
          onClick={() => goTo("/admin/help")}
          sx={{
            border: 0,
            background: "none",
            p: 0,
            cursor: "pointer",
            fontFamily: "inherit",
            fontWeight: 700,
            fontSize: 14,
            color: DOCTOR_COLORS.primary,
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

export default AdminSidebar;
