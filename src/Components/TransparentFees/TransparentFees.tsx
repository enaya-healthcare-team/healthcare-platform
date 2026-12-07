import { Box, Typography } from "@mui/material";

function TransparentFees() {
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
          bgcolor: "#FFFFFF",
          borderRadius: "12px",
          p: { xs: 2, md: 3 },
          minHeight: "80px",
        }}
      >
        <Typography
          component="h2"
          sx={{
            color: "text.primary",
            fontSize: { xs: "20px", md: "22px" },
            fontWeight: 700,
            textAlign: "start",
            mb: 1,
          }}
        >
          رسوم واضحة، دون مفاجآت
        </Typography>

        <Typography
          sx={{
            color: "text.secondary",
            fontSize: "13px",
            textAlign: "start",
            lineHeight: 1.7,
          }}
        >
          تظهر التكلفة التفصيلية وسياسة الإلغاء قبل تأكيد طلبك.
        </Typography>
      </Box>
    </Box>
  );
}

export default TransparentFees;
