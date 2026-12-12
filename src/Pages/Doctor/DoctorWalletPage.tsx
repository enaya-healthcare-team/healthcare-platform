import type { ReactNode } from "react";
import { Box, Button, Typography } from "@mui/material";
import AccountBalanceWalletOutlinedIcon from "@mui/icons-material/AccountBalanceWalletOutlined";
import PaymentsOutlinedIcon from "@mui/icons-material/PaymentsOutlined";
import TrendingUpOutlinedIcon from "@mui/icons-material/TrendingUpOutlined";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import { useNavigate } from "react-router";
import DoctorPageHeader from "../../Components/Doctor/DoctorPageHeader";
import StatusBadge from "../../Components/Doctor/StatusBadge";
import type { StatusTone } from "../../Components/Doctor/StatusBadge";
import {
  CARD_GAP,
  CARD_PADDING,
  DOCTOR_COLORS,
  PAGE_SECTION_GAP,
  cardSx,
  helperTextSx,
  iconTileSx,
  tableSx,
} from "../../Components/Doctor/doctorStyles";
import { toArabic } from "../../Utils/format";
import { TRANSFERS, WALLET, WALLET_BALANCE, money } from "../../Utils/doctorWalletMock";
import type { TransferStatus } from "../../Utils/doctorWalletMock";

const statusMeta = (status: TransferStatus): { tone: StatusTone; label: string } =>
  status === "completed"
    ? { tone: "success", label: "تم التحويل" }
    : { tone: "warning", label: "قيد المراجعة" };

interface StatCardProps {
  icon: ReactNode;
  label: string;
  value: string;
  note: string;
  action?: ReactNode;
}

// Same card style as the dashboard stat cards, with an optional inline action.
function StatCard({ icon, label, value, note, action }: StatCardProps) {
  return (
    <Box sx={{ ...cardSx, p: { xs: CARD_PADDING, md: 3.5 }, display: "flex", flexDirection: "column" }}>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: { xs: 1, md: 2.5 } }}>
        <Box sx={iconTileSx(DOCTOR_COLORS.primary)}>{icon}</Box>
        <Typography sx={{ color: "text.secondary" }}>{label}</Typography>
      </Box>
      <Typography
        sx={{
          fontWeight: 700,
          fontSize: { xs: 28, md: 34 },
          lineHeight: 1.2,
          mb: { xs: 0.5, md: 1.5 },
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {value}
      </Typography>
      <Typography sx={helperTextSx}>{note}</Typography>
      {action && <Box sx={{ mt: 2.5 }}>{action}</Box>}
    </Box>
  );
}

function DoctorWalletPage() {
  const navigate = useNavigate();

  return (
    <Box>
      <DoctorPageHeader
        breadcrumbs={[
          { label: "بوابة الطبيب", to: "/doctor/dashboard" },
          { label: "المحفظة والأرباح" },
        ]}
        title="المحفظة والأرباح"
        subtitle="رصيدك وأرباحك وتحويلاتك"
      />

      {/* Stat cards */}
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" }, gap: CARD_GAP, mb: PAGE_SECTION_GAP }}>
        <StatCard
          icon={<AccountBalanceWalletOutlinedIcon aria-hidden />}
          label="الرصيد المتاح"
          value={money(WALLET_BALANCE)}
          note="متاح للتحويل"
          action={
            <Button
              fullWidth
              variant="contained"
              onClick={() => navigate("/doctor/wallet/transfer")}
              sx={{ height: 44 }}
            >
              طلب تحويل الرصيد
            </Button>
          }
        />
        <StatCard
          icon={<PaymentsOutlinedIcon aria-hidden />}
          label="إجمالي الكشفيات"
          value={money(WALLET.visits)}
          note="الإجمالي خلال آخر ٦ أشهر"
        />
        <StatCard
          icon={<TrendingUpOutlinedIcon aria-hidden />}
          label={`صافي الأرباح بعد عمولة ${toArabic(WALLET.commissionRate)}٪`}
          value={money(WALLET.net)}
          note="بعد خصم عمولة المنصة"
        />
      </Box>

      {/* Earnings summary */}
      <Box sx={{ ...cardSx, mb: PAGE_SECTION_GAP }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.25, mb: 2 }}>
          <Box sx={iconTileSx(DOCTOR_COLORS.primary)}>
            <AccountBalanceWalletOutlinedIcon aria-hidden />
          </Box>
          <Typography component="h2" variant="h6" sx={{ fontWeight: 700 }}>
            ملخص الأرباح
          </Typography>
        </Box>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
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
      </Box>

      {/* Transfer history */}
      <Box sx={cardSx}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.25, mb: 2 }}>
          <Box sx={iconTileSx(DOCTOR_COLORS.primary)}>
            <ReceiptLongOutlinedIcon aria-hidden />
          </Box>
          <Typography component="h2" variant="h6" sx={{ fontWeight: 700 }}>
            سجل التحويلات
          </Typography>
        </Box>

        {TRANSFERS.length === 0 ? (
          <Typography sx={{ color: "text.secondary" }}>لا توجد تحويلات بعد.</Typography>
        ) : (
          <>
            {/* Desktop table */}
            <Box sx={{ display: { xs: "none", md: "block" }, overflowX: "auto" }}>
              <Box component="table" sx={tableSx}>
                <thead>
                  <tr>
                    <th>التاريخ</th>
                    <th>المبلغ</th>
                    <th>الحساب البنكي</th>
                    <th>الحالة</th>
                  </tr>
                </thead>
                <tbody>
                  {TRANSFERS.map((transfer) => {
                    const status = statusMeta(transfer.status);
                    return (
                      <tr key={transfer.id}>
                        <td>{transfer.date}</td>
                        <td style={{ fontVariantNumeric: "tabular-nums" }}>{money(transfer.amount)}</td>
                        <td>الحساب المنتهي {toArabic(transfer.last4)}</td>
                        <td>
                          <StatusBadge tone={status.tone}>{status.label}</StatusBadge>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </Box>
            </Box>

            {/* Mobile stacked cards */}
            <Box sx={{ display: { xs: "flex", md: "none" }, flexDirection: "column", gap: 2 }}>
              {TRANSFERS.map((transfer) => {
                const status = statusMeta(transfer.status);
                return (
                  <Box
                    key={transfer.id}
                    sx={{ border: `1px solid ${DOCTOR_COLORS.border}`, borderRadius: "10px", p: 2, display: "flex", flexDirection: "column", gap: 1 }}
                  >
                    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 2 }}>
                      <Typography sx={{ fontWeight: 700 }}>{transfer.date}</Typography>
                      <StatusBadge tone={status.tone}>{status.label}</StatusBadge>
                    </Box>
                    <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                      <Typography sx={{ color: "text.secondary" }}>المبلغ</Typography>
                      <Typography sx={{ fontVariantNumeric: "tabular-nums" }}>{money(transfer.amount)}</Typography>
                    </Box>
                    <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                      <Typography sx={{ color: "text.secondary" }}>الحساب البنكي</Typography>
                      <Typography>الحساب المنتهي {toArabic(transfer.last4)}</Typography>
                    </Box>
                  </Box>
                );
              })}
            </Box>
          </>
        )}
      </Box>
    </Box>
  );
}

export default DoctorWalletPage;
