import { useState } from "react";
import {
  Box,
  Button,
  Drawer,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { Link } from "react-router";
import logo from "../../assets/Images/Logo mark.svg";

const NAV_ITEMS = [
  { label: "كيف تعمل", href: "#how-it-works" },
  { label: "الخدمات", href: "#services" },
  { label: "الأطباء", href: "#doctors" },
  { label: "الأسئلة الشائعة", href: "#faq" },
];

// Shared look for the section links and the secondary (login) button.
const sectionButtonSx = {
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
};

function Logo() {
  return (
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
  );
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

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
          px: { xs: 2, lg: 4 },
          py: 2,
        }}
      >
        <Logo />

        {/* Spacer: pushes the compact group to the visual left below lg */}
        <Box sx={{ flexGrow: 1, display: { lg: "none" } }} />

        {/* Section links: desktop only */}
        <Stack
          direction="row"
          spacing={1}
          sx={{ flex: 1, display: { xs: "none", lg: "flex" } }}
        >
          {NAV_ITEMS.map((item) => (
            <Button
              key={item.label}
              component="a"
              href={item.href}
              sx={sectionButtonSx}
            >
              {item.label}
            </Button>
          ))}
        </Stack>

        {/* Auth actions: desktop only */}
        <Stack
          direction="row"
          spacing={2}
          sx={{ display: { xs: "none", lg: "flex" } }}
        >
          <Button component={Link} to="/login" sx={sectionButtonSx}>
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

        {/* Compact actions: below lg (login + menu) */}
        <Stack
          direction="row"
          spacing={1}
          sx={{
            alignItems: "center",
            display: { xs: "flex", lg: "none" },
          }}
        >
          <Button
            component={Link}
            to="/login"
            sx={{
              backgroundColor: "#EBF3F1",
              color: "primary.main",
              borderRadius: "10px",
              px: 1.5,
              py: 0.75,
              fontSize: "13px",
              fontWeight: 500,
              whiteSpace: "nowrap",
              minWidth: 0,
              "&:hover": {
                backgroundColor: "#D5E2DE",
              },
            }}
          >
            تسجيل الدخول
          </Button>

          <IconButton
            aria-label="فتح القائمة"
            onClick={(event) => {
              // Blur before the Drawer (Modal) traps focus, so it can't keep
              // aria-hidden on an element that still has focus.
              event.currentTarget.blur();
              setMenuOpen(true);
            }}
            sx={{
              color: "primary.main",
              backgroundColor: "#EBF3F1",
              borderRadius: "10px",
              "&:hover": {
                backgroundColor: "#D5E2DE",
              },
            }}
          >
            <MenuIcon />
          </IconButton>
        </Stack>
      </Stack>

      {/* Mobile menu. anchor="left" opens from the right in RTL. */}
      <Drawer
        anchor="left"
        open={menuOpen}
        onClose={closeMenu}
        disableScrollLock
        slotProps={{ paper: { sx: { width: 280, maxWidth: "85vw" } } }}
      >
        <Box
          sx={{
            p: 2,
            display: "flex",
            flexDirection: "column",
            gap: 1,
            height: "100%",
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              mb: 1,
            }}
          >
            <Logo />

            <IconButton aria-label="إغلاق القائمة" onClick={closeMenu}>
              <CloseIcon />
            </IconButton>
          </Box>

          {NAV_ITEMS.map((item) => (
            <Button
              key={item.label}
              component="a"
              href={item.href}
              onClick={closeMenu}
              fullWidth
              sx={{ ...sectionButtonSx, justifyContent: "flex-start" }}
            >
              {item.label}
            </Button>
          ))}

          <Box
            sx={{
              mt: "auto",
              display: "flex",
              flexDirection: "column",
              gap: 1,
            }}
          >
            <Button
              component={Link}
              to="/register"
              onClick={closeMenu}
              variant="contained"
              color="primary"
              disableElevation
              fullWidth
              sx={{
                borderRadius: "10px",
                px: 2.5,
                py: 1,
                whiteSpace: "nowrap",
              }}
            >
              إنشاء حساب
            </Button>
          </Box>
        </Box>
      </Drawer>
    </Box>
  );
}

export default Navbar;
