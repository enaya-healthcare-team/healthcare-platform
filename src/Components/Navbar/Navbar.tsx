import { Box, Button, Stack, Typography } from "@mui/material";
import { Link } from "react-router";
import logo from "../../assets/Images/Logo mark.svg";

function Navbar() {
  const navItems = [
    { label: "كيف تعمل", href: "#how-it-works" },
    { label: "الخدمات", href: "#services" },
    { label: "الأطباء", href: "#doctors" },
    { label: "الأسئلة الشائعة", href: "#faq" },
  ];

  return (
    <Box
      component="header"
      sx={{
        width: "100%",
        backgroundColor: "background.paper",
      }}
    >
      <Stack
        direction="row"
        spacing={2}
        sx={{
          alignItems: "center",
          maxWidth: "1440px",
          mx: "auto",
          px: 4,
          py: 2,
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            flexShrink: 0,
          }}
        >
          <Box
            component="img"
            src={logo}
            alt="شعار عناية"
            sx={{
              width: 32,
              height: 32,
            }}
          />

          <Typography
            sx={{
              fontFamily: "Tajawal",
              fontSize: "22px",
              fontWeight: 700,
              color: "primary.main",
            }}
          >
            عناية
          </Typography>
        </Box>

        <Typography
          sx={{
            fontSize: "14px",
            fontWeight: 500,
            whiteSpace: "nowrap",
            color: "text.secondary",
          }}
        >
          العربية | المساعدة
        </Typography>

        <Stack direction="row" spacing={1} sx={{ flex: 1 }}>
          {navItems.map((item) => (
            <Button
              key={item.label}
              component="a"
              href={item.href}
              sx={{
                backgroundColor: "#EBF3F1",
                color: "primary.main",
                borderRadius: "10px",
                px: 2.5,
                py: 1,
                whiteSpace: "nowrap",
                fontSize: "14px",
                fontWeight: 500,
                "&:hover": {
                  backgroundColor: "#D5E2DE",
                },
              }}
            >
              {item.label}
            </Button>
          ))}
        </Stack>

        <Button
          component={Link}
          to="/login"
          sx={{
            backgroundColor: "#EBF3F1",
            color: "primary.main",
            borderRadius: "10px",
            px: 2.5,
            py: 1,
            whiteSpace: "nowrap",
          }}
        >
          تسجيل الدخول
        </Button>

        <Button
          component={Link}
          to="/register"
          variant="contained"
          color="primary"
          disableElevation
          sx={{
            borderRadius: "10px",
            px: 2.5,
            py: 1,
            whiteSpace: "nowrap",
          }}
        >
          إنشاء حساب
        </Button>
      </Stack>
    </Box>
  );
}

export default Navbar;
