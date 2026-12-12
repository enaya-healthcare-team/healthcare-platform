import { useMemo, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Box, Button, Chip, MenuItem, TextField, Typography } from "@mui/material";
import AccountBalanceWalletOutlinedIcon from "@mui/icons-material/AccountBalanceWalletOutlined";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import { useNavigate } from "react-router";
import DoctorPageHeader from "../../Components/Doctor/DoctorPageHeader";
import TransferSuccessDialog from "../../Components/Doctor/TransferSuccessDialog";
import { CARD_GAP, DOCTOR_COLORS, cardSx, iconTileSx, secondaryButtonSx } from "../../Components/Doctor/doctorStyles";
import { BANK_ACCOUNTS, LAST_TRANSFER, WALLET, WALLET_BALANCE, money } from "../../Utils/doctorWalletMock";
import { makeTransferSchema } from "../../Utils/doctorSchemas";
import type { TransferForm } from "../../Utils/doctorSchemas";
import { toArabic } from "../../Utils/format";

function DoctorWalletTransferPage() {
  const navigate = useNavigate();
  const [done, setDone] = useState<{ amount: number; last4: string } | null>(null);
  const schema = useMemo(() => makeTransferSchema(WALLET_BALANCE), []);

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<TransferForm>({
    resolver: zodResolver(schema),
    defaultValues: { amount: WALLET_BALANCE, accountId: BANK_ACCOUNTS[0].id },
    mode: "onTouched",
  });

  const onSubmit = async (data: TransferForm) => {
    // TODO: replace this fake delay with the real transfer-request API call
    await new Promise((r) => setTimeout(r, 800));
    const account = BANK_ACCOUNTS.find((a) => a.id === data.accountId) ?? BANK_ACCOUNTS[0];
    setDone({ amount: data.amount, last4: account.last4 });
  };

  return (
    <Box>
      <DoctorPageHeader title="طلب تحويل الرصيد" subtitle="راجع الحساب البنكي والمبلغ قبل الإرسال." />

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", lg: "minmax(0, 1.7fr) minmax(0, 1fr)" },
          gap: CARD_GAP,
          alignItems: "start",
        }}
      >
        {/* Main column: the request form */}
        <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate sx={{ ...cardSx, p: { xs: 2.5, md: 4 } }}>
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 2, flexWrap: "wrap", pb: 2.5, mb: 3, borderBottom: `1px solid ${DOCTOR_COLORS.border}` }}>
            <Typography variant="h6" component="h2" sx={{ fontWeight: 700 }}>
              طلب تحويل الرصيد
            </Typography>
            <Chip
              label={`الرصيد المتاح ${money(WALLET_BALANCE)}`}
              size="small"
              sx={{ bgcolor: "#D5F5E6", color: DOCTOR_COLORS.primaryDark, fontWeight: 600 }}
            />
          </Box>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
            <Controller
              name="amount"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  value={field.value ?? ""}
                  onChange={(e) => field.onChange(e.target.value === "" ? undefined : Number(e.target.value))}
                  type="number"
                  fullWidth
                  label="مبلغ التحويل *"
                  error={!!errors.amount}
                  helperText={errors.amount?.message || "أكبر من صفر ولا يتجاوز الرصيد المتاح."}
                  slotProps={{ htmlInput: { min: 1, max: WALLET_BALANCE, inputMode: "numeric" } }}
                />
              )}
            />

            <Controller
              name="accountId"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  select
                  fullWidth
                  label="الحساب البنكي *"
                  error={!!errors.accountId}
                  helperText={errors.accountId?.message || "اختر حسابًا موثّقًا باسم صاحب الحساب."}
                >
                  {BANK_ACCOUNTS.map((a) => (
                    <MenuItem key={a.id} value={a.id}>
                      الحساب المنتهي {a.last4}
                    </MenuItem>
                  ))}
                </TextField>
              )}
            />
          </Box>

          <Box sx={{ display: "flex", gap: 1, alignItems: "flex-start", mt: 3, p: 1.5, borderRadius: "10px", bgcolor: "#FDF3E3", color: "#7A4A00" }}>
            <InfoOutlinedIcon sx={{ fontSize: 20, mt: "2px" }} />
            <Typography variant="body2">
              يُحجز المبلغ عند تقديم الطلب لمنع تكرار السحب. تراجع الإدارة الطلب قبل التحويل.
            </Typography>
          </Box>

          <Box sx={{ display: "flex", flexDirection: { xs: "column", sm: "row" }, gap: 1.5, mt: 4 }}>
            <Button type="submit" variant="contained" size="large" disabled={isSubmitting} sx={{ flex: { sm: 1 } }}>
              {isSubmitting ? "جارٍ الإرسال..." : "تأكيد طلب التحويل"}
            </Button>
            <Button
              type="button"
              variant="contained"
              size="large"
              onClick={() => navigate("/doctor/dashboard#wallet")}
              sx={{ ...secondaryButtonSx, height: "auto", py: 1.25, px: 4 }}
            >
              العودة إلى المحفظة
            </Button>
          </Box>
        </Box>

        {/* Side column: wallet context */}
        <Box sx={cardSx}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.25, mb: 2 }}>
            <Box sx={iconTileSx(DOCTOR_COLORS.primary)}>
              <AccountBalanceWalletOutlinedIcon />
            </Box>
            <Typography component="h2" sx={{ fontWeight: 700 }}>
              ملخص المحفظة
            </Typography>
          </Box>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1, mb: 2 }}>
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Typography sx={{ color: "text.secondary" }}>إجمالي الكشفيات</Typography>
              <Typography sx={{ fontVariantNumeric: "tabular-nums" }}>{money(WALLET.visits)}</Typography>
            </Box>
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Typography sx={{ color: "text.secondary" }}>عمولة المنصة {toArabic(WALLET.commissionRate)}٪</Typography>
              <Typography sx={{ fontVariantNumeric: "tabular-nums" }}>{money(WALLET.commission)}</Typography>
            </Box>
            <Box sx={{ display: "flex", justifyContent: "space-between", pt: 1, borderTop: `1px solid ${DOCTOR_COLORS.border}` }}>
              <Typography sx={{ fontWeight: 700 }}>صافي الأرباح</Typography>
              <Typography sx={{ fontWeight: 700, color: "primary.main", fontVariantNumeric: "tabular-nums" }}>{money(WALLET.net)}</Typography>
            </Box>
          </Box>
          <Typography variant="body2" sx={{ color: "text.secondary", mb: 0.5 }}>
            آخر تحويل
          </Typography>
          <Typography sx={{ fontWeight: 700, color: "primary.main" }}>
            {money(LAST_TRANSFER.amount)} · تم التحويل
          </Typography>
          <Typography variant="caption" sx={{ color: "text.secondary" }}>
            {LAST_TRANSFER.date} · الحساب المنتهي {LAST_TRANSFER.account}
          </Typography>
        </Box>
      </Box>

      {done && (
        <TransferSuccessDialog
          open
          amount={done.amount}
          last4={done.last4}
          onClose={() => navigate("/doctor/dashboard#wallet")}
        />
      )}
    </Box>
  );
}

export default DoctorWalletTransferPage;