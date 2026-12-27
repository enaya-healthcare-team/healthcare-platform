import { useState } from "react";
import {
  Avatar,
  Box,
  Button,
  Drawer,
  IconButton,
  Typography,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import MedicalServicesOutlinedIcon from "@mui/icons-material/MedicalServicesOutlined";
import patientAvatar from "../../assets/Images/patient-avatar.webp";
import logoMark from "../../assets/Images/Logo mark.svg";
import { useAuth } from "../../Hooks/useAuth";
import PatientSidebar from "./PatientSidebar";

function PatientHeader() {
  const { user } = useAuth();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const closeMobileNav = () => setMobileNavOpen(false);

  return (
    <>
      <Box
        component="header"
        dir="rtl"
        sx={{
          width: "100%",
          minHeight: "70px",
          bgcolor: "#FFFFFF",
          borderBottom: "1px solid #D5E2DE",
          display: "flex",
          alignItems: "stretch",
        }}
      >
        {/* الشعار: بمحاذاة الـ Sidebar */}
        <Box
          sx={{
            width: { xs: "auto", md: "250px" },
            flexShrink: 0,
            px: { xs: 2, md: 2 },
            display: "flex",
            alignItems: "center",
            gap: 1,
            borderLeft: {
              xs: "none",
              md: "1px solid #D5E2DE",
            },
          }}
        >
          <IconButton
            onClick={() => setMobileNavOpen(true)}
            aria-label="فتح القائمة"
            sx={{
              display: { xs: "inline-flex", md: "none" },
              color: "#0F241E",
            }}
          >
            <MenuIcon />
          </IconButton>

          <Box
            component="img"
            src={logoMark}
            alt="شعار عناية"
            sx={{ width: 30, height: 30 }}
          />

          <Typography
            sx={{
              color: "#006C4E",
              fontSize: "22px",
              fontWeight: 700,
            }}
          >
            عناية
          </Typography>
        </Box>

        {/* منطقة الـ Header فوق محتوى الصفحة */}
        <Box
          sx={{
            flex: 1,
            minWidth: 0,
            px: { xs: 2, md: 3 },
            py: 1.5,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
          }}
        >
          {/* اسم المريض بمحاذاة المحتوى */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              minWidth: 0,
            }}
          >
            <Avatar
              src={patientAvatar}
              alt="الصورة الشخصية للمريض"
              sx={{
                width: 40,
                height: 40,
                objectFit: "cover",
              }}
            />

            <Box sx={{ display: { xs: "none", sm: "block" } }}>
              <Typography
                sx={{
                  color: "#0F241E",
                  fontSize: "14px",
                  fontWeight: 700,
                }}
              >
                {user?.name}
              </Typography>

              <Typography
                sx={{
                  color: "#3D5A52",
                  fontSize: "12px",
                }}
              >
                حساب المريض
              </Typography>
            </Box>
          </Box>

          {/* زر الطوارئ على اليسار */}
          <Button
            variant="contained"
            startIcon={<MedicalServicesOutlinedIcon />}
            sx={{
              bgcolor: "#FCE8E8",
              color: "#B42318",
              boxShadow: "none",
              borderRadius: "20px",
              px: 2,
              py: 0.8,
              fontSize: "13px",
              fontWeight: 700,
              flexShrink: 0,
              "&:hover": {
                bgcolor: "#F9D5D5",
                boxShadow: "none",
              },
            }}
          >
            طوارئ
          </Button>
        </Box>
      </Box>

      {/* قائمة الجانب داخل Drawer للجوال.
          في RTL يعامل MUI خاصية anchor منطقياً، لذا "left" تظهر من جهة اليمين. */}
      <Drawer
        open={mobileNavOpen}
        onClose={closeMobileNav}
        anchor="left"
        variant="temporary"
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": {
            width: "250px",
            boxSizing: "border-box",
            bgcolor: "#FFFFFF",
            border: 0,
          },
        }}
      >
        <PatientSidebar variant="drawer" onNavigate={closeMobileNav} />
      </Drawer>
    </>
  );
}

export default PatientHeader;
