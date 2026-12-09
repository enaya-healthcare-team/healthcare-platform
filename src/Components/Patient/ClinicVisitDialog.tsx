
import { Box, Button, Dialog, Typography } from "@mui/material";

type ClinicVisitDialogProps = {
  open: boolean;
  onClose: () => void;
};

function ClinicVisitDialog({
  open,
  onClose,
}: ClinicVisitDialogProps) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      slotProps={{
        paper: {
          sx: {
            borderRadius: "16px",
            p: { xs: 2, sm: 3 },
            bgcolor: "#FFFFFF",
            boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
          },
        },
      }}
    >
      <Box
        dir="rtl"
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
          gap: 2,
        }}
      >
        <Typography
          dir="rtl"
          sx={{
            fontSize: "22px",
            fontWeight: 700,
            color: "#0F241E",
          }}
        >
          نوع الزيارة · معاينة
        </Typography>

        <Typography
          dir="rtl"
          sx={{
            fontSize: "15px",
            lineHeight: 2,
            color: "#3D5A52",
            textAlign: "right",
            alignSelf: "stretch",
          }}
        >
          تم تحديد «موعد في العيادة» للمعاينة فقط.
          متابعة الحجز تعرض مثال الزيارة المنزلية الموجود،
          ولا تُنشئ زيارة أو موعداً فعلياً.
        </Typography>

        <Button
          fullWidth
          variant="contained"
          onClick={onClose}
          sx={{
            bgcolor: "#006C4E",
            color: "#FFFFFF",
            borderRadius: "12px",
            minHeight: "48px",
            fontSize: "15px",
            fontWeight: 700,
            boxShadow: "none",
            "&:hover": {
              bgcolor: "#075540",
              boxShadow: "none",
            },
          }}
        >
          إغلاق والعودة
        </Button>
      </Box>
    </Dialog>
  );
}

export default ClinicVisitDialog;
