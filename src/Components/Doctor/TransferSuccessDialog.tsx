import { Box, Chip, Dialog, DialogContent, IconButton, Typography } from "@mui/material";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import { DOCTOR_COLORS } from "./doctorStyles";
import { money } from "../../Utils/doctorWalletMock";

interface TransferSuccessDialogProps {
  open: boolean;
  amount: number;
  last4: string;
  onClose: () => void;
}

// Confirmation shown over the transfer form once the request is sent.
function TransferSuccessDialog({ open, amount, last4, onClose }: TransferSuccessDialogProps) {
  const rows = [
    { label: "الحساب البنكي", value: `الحساب المنتهي ${last4}` },
    { label: "الحالة", value: <Chip label="قيد مراجعة الإدارة" size="small" sx={{ bgcolor: "#FDE9D3", color: "#9A4A00", fontWeight: 600 }} /> },
  ];

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="xs"
      aria-labelledby="transfer-success-title"
      slotProps={{ paper: { sx: { borderRadius: "16px" } } }}
    >
      <DialogContent sx={{ textAlign: "center", p: { xs: 3, sm: 4 }, position: "relative" }}>
        <IconButton
          aria-label="إغلاق"
          onClick={onClose}
          autoFocus
          sx={{ position: "absolute", top: 12, insetInlineEnd: 12, color: "text.primary", bgcolor: "action.hover" }}
        >
          <CloseRoundedIcon />
        </IconButton>

        <Box
          sx={{ width: 64, height: 64, mx: "auto", mb: 2, borderRadius: "50%", bgcolor: "#D5F5E6", color: DOCTOR_COLORS.primary, display: "flex", alignItems: "center", justifyContent: "center" }}
        >
          <CheckRoundedIcon sx={{ fontSize: 36 }} />
        </Box>

        <Typography id="transfer-success-title" component="h2" variant="h6" sx={{ fontWeight: 700 }}>
          تم إرسال طلب التحويل
        </Typography>
        <Typography role="status" sx={{ fontSize: 32, fontWeight: 700, color: "primary.main", mt: 1, mb: 3, fontVariantNumeric: "tabular-nums" }}>
          {money(amount)}
        </Typography>

        <Box sx={{ textAlign: "start", border: `1px solid ${DOCTOR_COLORS.border}`, borderRadius: "12px", mb: 3 }}>
          {rows.map((row, i) => (
            <Box
              key={row.label}
              sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 2, p: 2, borderTop: i ? `1px solid ${DOCTOR_COLORS.border}` : 0 }}
            >
              <Typography sx={{ color: "text.secondary" }}>{row.label}</Typography>
              <Typography component="div" sx={{ fontWeight: 600 }}>
                {row.value}
              </Typography>
            </Box>
          ))}
        </Box>

        <Typography sx={{ color: "text.secondary", lineHeight: 1.8 }}>
          سنراجع طلبك قريبًا، وتقديمه لا يعني اكتمال التحويل بعد.
          <br />
          حُجز المبلغ مؤقتًا لمنع سحبه مرتين.
        </Typography>
      </DialogContent>
    </Dialog>
  );
}

export default TransferSuccessDialog;