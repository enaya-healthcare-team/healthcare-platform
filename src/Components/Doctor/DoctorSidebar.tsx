import { Box, List, ListItemButton, ListItemIcon, ListItemText, Typography } from "@mui/material";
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

const NAV_ITEMS = [
  { label: "لوحة الطبيب", to: "/doctor/dashboard", icon: <DashboardOutlinedIcon /> },
  { label: "الطلبات والزيارات", to: "/doctor/requests", icon: <AssignmentOutlinedIcon /> },
  { label: "التقارير الطبية للمرضى", to: "/doctor/reports", icon: <DescriptionOutlinedIcon /> },
  { label: "المحفظة والأرباح", to: "/doctor/wallet", icon: <AccountBalanceWalletOutlinedIcon /> },
  { label: "الوثائق والتحقق", to: "/doctor/verification", icon: <VerifiedUserOutlinedIcon /> },
  { label: "الدعم والشكاوى", to: "/doctor/support", icon: <SupportAgentOutlinedIcon /> },
  { label: "جدول التوافر", to: "/doctor/availability", icon: <EventAvailableOutlinedIcon /> },
];

function DoctorSidebar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <Box
      component="aside"
      sx={{
        width: 280,
        flexShrink: 0,
        alignSelf: "stretch",
        bgcolor: "background.paper",
        borderInlineEnd: "1px solid",
        borderColor: "divider",
        p: 2,
        display: { xs: "none", md: "flex" },
        flexDirection: "column",
        gap: 2,
      }}
    >
      <Typography variant="caption" sx={{ color: "text.secondary", px: 1 }}>
        بوابة الطبيب
      </Typography>

      <List component="nav" aria-label="تنقل بوابة الطبيب" sx={{ p: 0 }}>
        {NAV_ITEMS.map((item) => {
          const selected = pathname.startsWith(item.to);
          return (
            <ListItemButton
              key={item.to}
              selected={selected}
              onClick={() => navigate(item.to)}
              sx={{
                borderRadius: 2,
                mb: 0.5,
                color: selected ? "primary.main" : "text.secondary",
                "&.Mui-selected": { bgcolor: "rgba(0,108,78,0.12)" },
                "&.Mui-selected:hover": { bgcolor: "rgba(0,108,78,0.18)" },
              }}
            >
              <ListItemIcon sx={{ minWidth: 36, color: "inherit" }}>{item.icon}</ListItemIcon>
              <ListItemText
                primary={item.label}
                slotProps={{
                  primary: { sx: { fontSize: 14, fontWeight: selected ? 700 : 500 } },
                }}
              />
            </ListItemButton>
          );
        })}

        <ListItemButton onClick={handleLogout} sx={{ borderRadius: 2, color: "text.secondary" }}>
          <ListItemIcon sx={{ minWidth: 36, color: "inherit" }}>
            <LogoutOutlinedIcon />
          </ListItemIcon>
          <ListItemText
            primary="تسجيل الخروج"
            slotProps={{ primary: { sx: { fontSize: 14, fontWeight: 500 } } }}
          />
        </ListItemButton>
      </List>

      {/* Help card */}
      <Box sx={{ mt: "auto", p: 2, borderRadius: 3, bgcolor: "primary.light" }}>
        <Typography sx={{ fontWeight: 700, color: "primary.main", mb: 0.5 }}>
          معك في كل خطوة
        </Typography>
        <Typography variant="caption" sx={{ color: "text.secondary", display: "block", mb: 1.5 }}>
          مركز المساعدة والدعم متاح على مدار الساعة.
        </Typography>
        <Typography
          component="button"
          type="button"
          onClick={() => navigate("/doctor/support")}
          sx={{
            border: 0,
            background: "none",
            p: 0,
            cursor: "pointer",
            fontFamily: "inherit",
            fontWeight: 700,
            fontSize: 14,
            color: "primary.main",
          }}
        >
          مركز المساعدة
        </Typography>
      </Box>
    </Box>
  );
}

export default DoctorSidebar;