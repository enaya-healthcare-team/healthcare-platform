import { useState } from "react";
import {
  Avatar,
  Box,
  Button,
  Divider,
  Drawer,
  IconButton,
  Menu,
  MenuItem,
  Typography,
} from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import {
  Link as RouterLink,
  Outlet,
  useLocation,
  useNavigate,
} from "react-router";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import MenuIcon from "@mui/icons-material/Menu";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";
import DoctorSidebar from "./DoctorSidebar";
import { doctorTheme } from "./doctorTheme";
import logo from "../../assets/Images/Logo mark.svg";
import { currentDoctor } from "../../Utils/doctorMock";
import { useAuth } from "../../Hooks/useAuth";
import {
  CHAT_BUTTON_SPACE,
  DOCTOR_COLORS,
  DRAWER_WIDTH,
  HEADER_HEIGHT,
  HEADER_Z_INDEX,
  PAGE_MAX_WIDTH,
  PAGE_PADDING,
  SIDEBAR_BG,
} from "./doctorStyles";

const PROFILE_MENU_ID = "doctor-profile-menu";
const PROFILE_BUTTON_ID = "doctor-profile-button";
const FOCUS_RING = `2px solid ${DOCTOR_COLORS.primary}`;
const HEADER_HOVER_BG = "rgba(0,108,78,0.06)";

function DoctorLayout() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { logout, user } = useAuth();

  const [profileAnchorEl, setProfileAnchorEl] = useState<HTMLElement | null>(
    null,
  );
  // The mobile drawer auto-closes when the route changes: `open` is derived from the path it was opened on.
  const [mobileNav, setMobileNav] = useState<{
    open: boolean;
    openedOn: string;
  }>({ open: false, openedOn: pathname });
  const mobileNavOpen = mobileNav.open && mobileNav.openedOn === pathname;

  const openMobileNav = () => setMobileNav({ open: true, openedOn: pathname });
  const closeMobileNav = () =>
    setMobileNav((prev) => ({ ...prev, open: false }));

  const profileMenuOpen = profileAnchorEl !== null;

  const handleLogout = async () => {
    setProfileAnchorEl(null);
    await logout();
    navigate("/login", { replace: true });
  };

  const handleOpenProfile = () => {
    setProfileAnchorEl(null);
    // TODO: point to a dedicated doctor profile page once the API/route exists.
    navigate("/doctor/verification");
  };

  return (
    <ThemeProvider theme={doctorTheme}>
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          bgcolor: "background.default",
        }}
      >
        {/* Top bar — sticky above the sidebar/content */}
        <Box
          component="header"
          sx={{
            position: "sticky",
            top: 0,
            zIndex: HEADER_Z_INDEX,
            height: HEADER_HEIGHT,
            px: { xs: 2, md: 4 },
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
            bgcolor: "#FFFFFF",
            borderBottom: `1px solid ${DOCTOR_COLORS.border}`,
          }}
        >
          {/* Start edge: mobile nav trigger + brand */}
          <Box
            sx={{ display: "flex", alignItems: "center", gap: 1, minWidth: 0 }}
          >
            <IconButton
              onClick={openMobileNav}
              aria-label="فتح القائمة"
              sx={{
                display: { xs: "inline-flex", lg: "none" },
                color: "text.primary",
                "&:hover": { bgcolor: HEADER_HOVER_BG },
                "&:focus-visible": { outline: FOCUS_RING, outlineOffset: 2 },
              }}
            >
              <MenuIcon />
            </IconButton>

            <Box
              component={RouterLink}
              to="/doctor/dashboard"
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 1,
                textDecoration: "none",
                color: "inherit",
                borderRadius: "10px",
                "&:focus-visible": { outline: FOCUS_RING, outlineOffset: 2 },
              }}
            >
              <Box
                component="img"
                src={logo}
                alt=""
                sx={{ height: 32, flexShrink: 0 }}
              />
              <Typography
                sx={{
                  fontWeight: 700,
                  fontSize: 22,
                  color: DOCTOR_COLORS.primary,
                }}
              >
                عناية
              </Typography>
            </Box>
          </Box>

          {/* End edge: doctor profile menu */}
          <Button
            id={PROFILE_BUTTON_ID}
            onClick={(event) => setProfileAnchorEl(event.currentTarget)}
            aria-haspopup="menu"
            aria-expanded={profileMenuOpen}
            aria-controls={profileMenuOpen ? PROFILE_MENU_ID : undefined}
            sx={{
              height: "auto",
              minHeight: 0,
              p: 0.5,
              gap: 1.5,
              color: "text.primary",
              "&:hover": { bgcolor: HEADER_HOVER_BG },
              "&:focus-visible": { outline: FOCUS_RING, outlineOffset: 2 },
            }}
          >
            <Avatar
              src={currentDoctor.photo}
              alt=""
              sx={{
                width: 40,
                height: 40,
                bgcolor: "primary.main",
                color: "primary.contrastText",
                "& img": { objectFit: "cover", objectPosition: "center 20%" },
              }}
            >
              <PersonOutlinedIcon sx={{ fontSize: 22 }} />
            </Avatar>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                textAlign: "start",
              }}
            >
              <Typography
                sx={{
                  fontWeight: 700,
                  fontSize: 14,
                  lineHeight: 1.3,
                  color: "text.primary",
                }}
              >
                {user?.name}
              </Typography>
              <Typography
                sx={{
                  display: { xs: "none", sm: "block" },
                  fontSize: 12,
                  color: "text.secondary",
                  lineHeight: 1.3,
                }}
              >
                {currentDoctor.specialty}
              </Typography>
            </Box>
            <ExpandMoreIcon
              sx={{
                display: { xs: "none", sm: "block" },
                color: "text.secondary",
              }}
            />
          </Button>
        </Box>

        {/* Profile menu — its inline-start (right in RTL) edge is pinned to the trigger. */}
        <Menu
          id={PROFILE_MENU_ID}
          anchorEl={profileAnchorEl}
          open={profileMenuOpen}
          onClose={() => setProfileAnchorEl(null)}
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
          transformOrigin={{ vertical: "top", horizontal: "right" }}
          slotProps={{
            list: { "aria-labelledby": PROFILE_BUTTON_ID },
            paper: {
              sx: {
                bgcolor: "#FFFFFF",
                color: "text.primary",
                borderRadius: "14px",
                border: `1px solid ${DOCTOR_COLORS.border}`,
                boxShadow: "0 12px 32px rgba(15,36,30,0.12)",
                "& .MuiMenuItem-root": { color: "text.primary" },
                "& .MuiMenuItem-root:hover": { bgcolor: HEADER_HOVER_BG },
                "& .MuiDivider-root": { borderColor: DOCTOR_COLORS.border },
              },
            },
          }}
        >
          <MenuItem onClick={handleOpenProfile}>
            <AccountCircleOutlinedIcon
              fontSize="small"
              sx={{ marginInlineEnd: 1 }}
            />
            الملف الشخصي
          </MenuItem>
          <Divider />
          <MenuItem onClick={handleLogout}>
            <LogoutOutlinedIcon fontSize="small" sx={{ marginInlineEnd: 1 }} />
            تسجيل الخروج
          </MenuItem>
        </Menu>

        {/* Sidebar + page content */}
        <Box sx={{ display: "flex", flex: 1, minHeight: 0 }}>
          <DoctorSidebar />

          <Box
            component="main"
            sx={{
              flex: 1,
              minWidth: 0,
              width: "100%",
              maxWidth: PAGE_MAX_WIDTH,
              mx: "auto",
              p: PAGE_PADDING,
              pb: `${CHAT_BUTTON_SPACE}px`,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <Box sx={{ flex: 1 }}>
              <Outlet />
            </Box>
            <Typography
              variant="caption"
              sx={{ color: "text.secondary", mt: 4 }}
            >
              © 2026 عناية · تصميم توضيحي: الأسماء والبيانات أمثلة · الخصوصية
              وشروط الاستخدام
            </Typography>
          </Box>
        </Box>

        {/* Mobile sidebar inside a temporary Drawer.
            Under our RTL stylis plugin MUI treats `anchor` logically, so "left" renders
            on the inline-start (right) side. */}
        <Drawer
          open={mobileNavOpen}
          onClose={closeMobileNav}
          anchor="left"
          variant="temporary"
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: "block", lg: "none" },
            "& .MuiDrawer-paper": {
              width: DRAWER_WIDTH,
              boxSizing: "border-box",
              bgcolor: SIDEBAR_BG,
              border: 0,
            },
          }}
        >
          <DoctorSidebar variant="drawer" onNavigate={closeMobileNav} />
        </Drawer>
      </Box>
    </ThemeProvider>
  );
}

export default DoctorLayout;
