import { useState } from "react";
import {
  Box,
  CircularProgress,
  Divider,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
} from "@mui/material";

import { Link as RouterLink, useLocation, useNavigate } from "react-router";
import { useAuth } from "../../Hooks/useAuth";

import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import SmartToyOutlinedIcon from "@mui/icons-material/SmartToyOutlined";
import EventNoteOutlinedIcon from "@mui/icons-material/EventNoteOutlined";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutlineOutlined";
import MedicalInformationOutlinedIcon from "@mui/icons-material/MedicalInformationOutlined";
import RateReviewOutlinedIcon from "@mui/icons-material/RateReviewOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";
import HelpOutlineIcon from "@mui/icons-material/HelpOutlineOutlined";

const menuItems = [
  {
    label: "الرئيسية",
    icon: <HomeOutlinedIcon />,
    path: "/patient/dashboard",
  },
  {
    label: "المساعد الذكي",
    icon: <SmartToyOutlinedIcon />,
    path: "/patient/assistant",
  },
  {
    label: "حجوزاتي ومدفوعاتي",
    icon: <EventNoteOutlinedIcon />,
    path: "/patient/bookings-payments",
  },
  {
    label: "الرسائل",
    icon: <ChatBubbleOutlineIcon />,
    path: "/patient/messages",
  },
  {
    label: "السجل الطبي",
    icon: <MedicalInformationOutlinedIcon />,
    path: "/patient/medical-record",
  },
  {
    label: "التقييمات والدعم",
    icon: <RateReviewOutlinedIcon />,
    path: "/patient/support",
  },
  {
    label: "الإعدادات والخصوصية",
    icon: <SettingsOutlinedIcon />,
    path: "/patient/settings",
  },
];

type PatientSidebarProps = {
  activePath?: string;
  variant?: "docked" | "drawer";
  onNavigate?: () => void;
};

function PatientSidebar({
  activePath,
  variant = "docked",
  onNavigate,
}: PatientSidebarProps) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();

  const [loggingOut, setLoggingOut] = useState(false);

  const currentPath =
    pathname === "/patient" && activePath ? activePath : pathname;

  const handleLogout = async () => {
    if (loggingOut) return;
    setLoggingOut(true);
    await logout();
    navigate("/login");
  };

  return (
    <Box
      component="aside"
      dir="rtl"
      sx={
        variant === "drawer"
          ? {
              width: "100%",
              height: "100%",
              bgcolor: "#FFFFFF",
              p: 2,
              overflowY: "auto",
            }
          : {
              width: "250px",
              minHeight: "100vh",
              bgcolor: "#FFFFFF",
              borderLeft: "1px solid #D5E2DE",
              p: 2,
              flexShrink: 0,
            }
      }
    >
      {/* عنوان القائمة */}
      <Box
        dir="rtl"
        sx={{
          width: "100%",
          display: "flex",
          justifyContent: "flex-start",
          alignItems: "center",
          mb: 3,
          px: 1.5,
        }}
      >
        <Typography
          sx={{
            color: "#0F241E",
            fontSize: "18px",
            fontWeight: 700,
            fontFamily: "Tajawal, sans-serif",
            textAlign: "start",
          }}
        >
          بوابة المريض
        </Typography>
      </Box>

      {/* روابط التنقل */}
      <List disablePadding>
        {menuItems.map((item) => {
          const isActive = currentPath === item.path;

          return (
            <ListItemButton
              key={item.path}
              component={RouterLink}
              to={item.path}
              selected={isActive}
              onClick={() => onNavigate?.()}
              sx={{
                borderRadius: "8px",
                mb: 0.5,
                gap: 1.5,
                color: isActive ? "#006C4E" : "#0F241E",

                "&.Mui-selected": {
                  bgcolor: "#D1FAE5",
                  color: "#006C4E",
                },

                "&.Mui-selected:hover": {
                  bgcolor: "#D1FAE5",
                },

                "&:hover": {
                  bgcolor: "#EBF3F1",
                },
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: "auto",
                  color: isActive ? "#006C4E" : "#3D5A52",
                }}
              >
                {item.icon}
              </ListItemIcon>

              <ListItemText
                primary={item.label}
                slotProps={{
                  primary: {
                    sx: {
                      fontSize: "14px",
                      fontWeight: isActive ? 700 : 500,
                      textAlign: "right",
                    },
                  },
                }}
              />
            </ListItemButton>
          );
        })}

        <Divider sx={{ my: 2 }} />

        {/* تسجيل الخروج */}
        <ListItemButton
          onClick={handleLogout}
          disabled={loggingOut}
          sx={{
            borderRadius: "8px",
            gap: 1.5,
          }}
        >
          <ListItemIcon
            sx={{
              minWidth: "auto",
              color: "#3D5A52",
            }}
          >
            {loggingOut ? (
              <CircularProgress size={18} sx={{ color: "#3D5A52" }} />
            ) : (
              <LogoutOutlinedIcon />
            )}
          </ListItemIcon>

          <ListItemText
            primary={loggingOut ? "جارٍ تسجيل الخروج..." : "تسجيل الخروج"}
            slotProps={{
              primary: {
                sx: {
                  fontSize: "14px",
                  textAlign: "right",
                },
              },
            }}
          />
        </ListItemButton>
      </List>

      {/* كارد المساعدة */}
      <Box
        dir="rtl"
        sx={{
          bgcolor: "#EBF3F1",
          borderRadius: "12px",
          p: 2,
          mt: 4,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 1,
        }}
      >
        <Typography
          sx={{
            color: "#006C4E",
            fontSize: "15px",
            fontWeight: 700,
          }}
        >
          معك في كل خطوة
        </Typography>

        <Typography
          sx={{
            color: "#3D5A52",
            fontSize: "12px",
            lineHeight: 1.7,
          }}
        >
          مركز المساعدة والدعم متاح على مدار الساعة.
        </Typography>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            mt: 1,
            color: "#006C4E",
          }}
        >
          <HelpOutlineIcon fontSize="small" />

          <Typography
            sx={{
              fontSize: "13px",
              fontWeight: 700,
            }}
          >
            مركز المساعدة
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}

export default PatientSidebar;
