import { useState } from "react";
import { Box, Drawer, IconButton, Typography } from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import { Link as RouterLink, Outlet, useLocation } from "react-router";
import MenuIcon from "@mui/icons-material/Menu";
import NotificationsNoneOutlinedIcon from "@mui/icons-material/NotificationsNoneOutlined";
import AdminSidebar from "./AdminSidebar";
import { doctorTheme } from "../Doctor/doctorTheme";
import logo from "../../assets/Images/Logo mark.svg";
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
} from "../Doctor/doctorStyles";

const FOCUS_RING = `2px solid ${DOCTOR_COLORS.primary}`;
const HEADER_HOVER_BG = "rgba(0,108,78,0.06)";

function AdminLayout() {
  const { pathname } = useLocation();
  const { user } = useAuth();

  // The mobile drawer auto-closes when the route changes: `open` is derived from
  // the path it was opened on.
  const [mobileNav, setMobileNav] = useState<{
    open: boolean;
    openedOn: string;
  }>({ open: false, openedOn: pathname });
  const mobileNavOpen = mobileNav.open && mobileNav.openedOn === pathname;

  const openMobileNav = () => setMobileNav({ open: true, openedOn: pathname });
  const closeMobileNav = () =>
    setMobileNav((prev) => ({ ...prev, open: false }));

  const adminName = user?.name ?? "ريم خالد";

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
              to="/admin/dashboard"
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

          {/* End edge: admin identity + notifications */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: { xs: 1, sm: 2 },
            }}
          >
            <Typography
              sx={{
                fontWeight: 700,
                fontSize: 14,
                color: "text.primary",
                whiteSpace: "nowrap",
              }}
            >
              <Box
                component="span"
                sx={{ display: { xs: "none", sm: "inline" } }}
              >
                {adminName}
              </Box>
            </Typography>
            <IconButton
              aria-label="الإشعارات"
              sx={{
                bgcolor: DOCTOR_COLORS.mint,
                color: DOCTOR_COLORS.primary,
                "&:hover": { bgcolor: "#DDF5EA" },
                "&:focus-visible": { outline: FOCUS_RING, outlineOffset: 2 },
              }}
            >
              <NotificationsNoneOutlinedIcon />
            </IconButton>
          </Box>
        </Box>

        {/* Sidebar + page content */}
        <Box sx={{ display: "flex", flex: 1, minHeight: 0 }}>
          <AdminSidebar />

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
            Under our RTL stylis plugin MUI treats `anchor` logically, so "left"
            renders on the inline-start (right) side. */}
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
          <AdminSidebar variant="drawer" onNavigate={closeMobileNav} />
        </Drawer>
      </Box>
    </ThemeProvider>
  );
}

export default AdminLayout;
