import { Avatar, Box, Button, Typography } from "@mui/material";

import MedicalServicesOutlinedIcon from "@mui/icons-material/MedicalServicesOutlined";
import patientAvatar from "../../assets/Images/patient-avatar.webp";
import logoMark from "../../assets/Images/Logo mark.svg";
import { useAuth } from "../../Hooks/useAuth";

function PatientHeader() {
  const { user } = useAuth();
  return (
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

          <Box>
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
  );
}

export default PatientHeader;
