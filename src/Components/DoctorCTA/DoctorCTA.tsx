
import { Box, Button, Typography } from "@mui/material";

function DoctorCTA() {
  return (
    <Box
      component="section"
      sx={{
        maxWidth: "1440px",
        mx: "auto",
        px: { xs: 2, md: 4 },
        pb: 3,
      }}
    >
      <Box
        sx={{
          bgcolor: "#0F241E",
          borderRadius: "12px",
          p: { xs: 2, md: 3 },
          display: "flex",
          flexDirection: {
            xs: "column",
            md: "row",
          },
          alignItems: {
            xs: "stretch",
            md: "center",
          },
          justifyContent: "space-between",
          gap: 3,
        }}
      >
        <Box sx={{ flex: 1, textAlign: "start" }}>
          <Typography
            component="h2"
            sx={{
              color: "#FFFFFF",
              fontSize: { xs: "20px", md: "22px" },
              fontWeight: 700,
              mb: 1,
            }}
          >
            هل أنت طبيب؟ انضم إلى شبكة عناية
          </Typography>

          <Typography
            sx={{
              color: "#D5E2DE",
              fontSize: "13px",
            }}
          >
            قدّم الرعاية، ونظّم جدولك، وتابع زياراتك من مكان واحد.
          </Typography>
        </Box>

        <Button
          variant="contained"
          disableElevation
          sx={{
            bgcolor: "#FFFFFF",
            color: "#006C4E",
            minWidth: { md: "200px" },
            py: 1.5,
            borderRadius: "8px",
            fontWeight: 700,
            "&:hover": {
              bgcolor: "#EBF3F1",
            },
          }}
        >
          انضم كطبيب
        </Button>
      </Box>
    </Box>
  );
}

export default DoctorCTA;
