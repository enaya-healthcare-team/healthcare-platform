import { useState } from "react";
import { Avatar, Box, Button, Divider, Drawer, IconButton, Menu, MenuItem, Typography } from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import { Link as RouterLink, Outlet, useLocation, useNavigate } from "react-router";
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
  HEADER_BG,
  HEADER_HAIRLINE,
  HEADER_HEIGHT,
  HEADER_TEXT,
  HEADER_TEXT_MUTED,
  HEADER_Z_INDEX,
  SIDEBAR_BG,
} from "./doctorStyles";

const PROFILE_MENU_ID = "doctor-profile-menu";
const PROFILE_BUTTON_ID = "doctor-profile-button";
const FOCUS_RING = `2px solid ${DOCTOR_COLORS.accent}`;

function DoctorLayout() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { logout } = useAuth();

  const [profileAnchorEl, setProfileAnchorEl] = useState<HTMLElement | null>(null);
  // The mobile drawer auto-closes when the route changes: `open` is derived from the path it was opened on.
  const [mobileNav, setMobileNav] = useState<{ open: boolean; openedOn: string }>({ open: false, openedOn: pathname });
  const mobileNavOpen = mobileNav.open && mobileNav.openedOn === pathname;

  const openMobileNav = () => setMobileNav({ open: true, openedOn: pathname });
  const closeMobileNav = () => setMobileNav((prev) => ({ ...prev, open: false }));

  const profileMenuOpen = profileAnchorEl !== null;

  const handleLogout = () => {
    setProfileAnchorEl(null);
    logout();
    navigate("/login", { replace: true });
  };

  const handleOpenProfile = () => {
    setProfileAnchorEl(null);
    // TODO: point to a dedicated doctor profile page once the API/route exists.
    navigate("/doctor/verification");
  };

  return (
    <ThemeProvider theme={doctorTheme}>
      <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column", bgcolor: "background.default" }}>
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
            bgcolor: HEADER_BG,
            borderBottom: `1px solid ${HEADER_HAIRLINE}`,
          }}
        >
          {/* Start edge: mobile nav trigger + brand */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, minWidth: 0 }}>
            <IconButton
              onClick={openMobileNav}
              aria-label="فتح القائمة"
              sx={{
                display: { xs: "inline-flex", lg: "none" },
                color: HEADER_TEXT,
                "&:hover": { bgcolor: "rgba(255,255,255,0.08)" },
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
                sx={{
                  width: 40,
                  height: 40,
                  flexShrink: 0,
                  borderRadius: "12px",
                  bgcolor: DOCTOR_COLORS.mint,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Box component="img" src={logo} alt="" sx={{ height: 26 }} />
              </Box>
              <Typography sx={{ fontWeight: 700, fontSize: 22, color: HEADER_TEXT }}>عناية</Typography>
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
              color: HEADER_TEXT,
              "&:hover": { bgcolor: "rgba(255,255,255,0.08)" },
              "&:focus-visible": { outline: FOCUS_RING, outlineOffset: 2 },
            }}
          >
            <Avatar
              src={currentDoctor.photo}
              alt=""
              sx={{ width: 40, height: 40, bgcolor: "primary.main", color: "primary.contrastText" }}
            >
              <PersonOutlinedIcon sx={{ fontSize: 22 }} />
            </Avatar>
            <Box sx={{ display: "flex", flexDirection: "column", textAlign: "start" }}>
              <Typography sx={{ fontWeight: 700, fontSize: 14, lineHeight: 1.3, color: HEADER_TEXT }}>
                {currentDoctor.name}
              </Typography>
              <Typography sx={{ display: { xs: "none", sm: "block" }, fontSize: 12, color: HEADER_TEXT_MUTED, lineHeight: 1.3 }}>
                {currentDoctor.specialty}
              </Typography>
            </Box>
            <ExpandMoreIcon sx={{ display: { xs: "none", sm: "block" }, color: HEADER_TEXT_MUTED }} />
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
                bgcolor: HEADER_BG,
                color: HEADER_TEXT,
                borderRadius: "14px",
                border: `1px solid ${HEADER_HAIRLINE}`,
                "& .MuiMenuItem-root": { color: HEADER_TEXT },
                "& .MuiMenuItem-root:hover": { bgcolor: "rgba(255,255,255,0.06)" },
                "& .MuiDivider-root": { borderColor: HEADER_HAIRLINE },
              },
            },
          }}
        >
          <MenuItem onClick={handleOpenProfile}>
            <AccountCircleOutlinedIcon fontSize="small" sx={{ marginInlineEnd: 1 }} />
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
              maxWidth: 1100,
              mx: "auto",
              p: { xs: 2, md: 3 },
              pb: `${CHAT_BUTTON_SPACE}px`,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <Box sx={{ flex: 1 }}>
              <Outlet />
            </Box>
            <Typography variant="caption" sx={{ color: "text.secondary", mt: 4 }}>
              © 2026 عناية · تصميم توضيحي: الأسماء والبيانات أمثلة · الخصوصية وشروط الاستخدام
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
            "& .MuiDrawer-paper": { width: DRAWER_WIDTH, boxSizing: "border-box", bgcolor: SIDEBAR_BG, border: 0 },
          }}
        >
          <DoctorSidebar variant="drawer" onNavigate={closeMobileNav} />
        </Drawer>
      </Box>
    </ThemeProvider>
  );
}

export default DoctorLayout;
