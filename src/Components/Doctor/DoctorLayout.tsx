import { Avatar, Box, Typography } from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import { Outlet } from "react-router";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import DoctorSidebar from "./DoctorSidebar";
import { doctorTheme } from "./doctorTheme";
import logo from "../../assets/Images/Logo mark.svg";
import { currentDoctor } from "../../Utils/doctorMock";

function DoctorLayout() {
  return (
    <ThemeProvider theme={doctorTheme}>
      <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column", bgcolor: "background.default" }}>
        {/* Top bar */}
        <Box
          component="header"
          sx={{
            height: 72,
            px: 4,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
            bgcolor: "background.paper",
            borderBottom: "1px solid",
            borderColor: "divider",
          }}
        >
          {/* Right side: logo */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Box component="img" src={logo} alt="" sx={{ height: 32 }} />
            <Typography sx={{ fontWeight: 700, fontSize: 22, color: "primary.main" }}>عناية</Typography>
          </Box>

          {/* Left side: doctor profile */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <Avatar src={currentDoctor.photo} alt="" sx={{ width: 40, height: 40, bgcolor: "primary.main", color: "primary.contrastText" }}>
              <PersonOutlinedIcon sx={{ fontSize: 22 }} />
            </Avatar>
            <Box sx={{ display: "flex", flexDirection: "column", textAlign: "start" }}>
              <Typography sx={{ fontWeight: 700, fontSize: 14, lineHeight: 1.3 }}>
                {currentDoctor.name}
              </Typography>
              <Typography sx={{ fontSize: 12, color: "text.secondary", lineHeight: 1.3 }}>
                {currentDoctor.specialty}
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* Sidebar + page content */}
        <Box sx={{ display: "flex", flex: 1, minHeight: 0 }}>
          <DoctorSidebar />

          <Box
            component="main"
            sx={{ flex: 1, minWidth: 0, width: "100%", maxWidth: 1100, mx: "auto", p: 4, display: "flex", flexDirection: "column" }}
          >
            <Box sx={{ flex: 1 }}>
              <Outlet />
            </Box>
            <Typography variant="caption" sx={{ color: "text.secondary", mt: 4 }}>
              © 2026 عناية · تصميم توضيحي: الأسماء والبيانات أمثلة · الخصوصية وشروط الاستخدام
            </Typography>
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default DoctorLayout;
