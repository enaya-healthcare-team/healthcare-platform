import { Box } from "@mui/material";
import type { SxProps, Theme } from "@mui/material/styles";
import type { ReactNode } from "react";

export type StatusTone = "success" | "warning" | "danger" | "neutral";

const TONES: Record<StatusTone, { bgcolor: string; color: string }> = {
  success: { bgcolor: "#D2F7E2", color: "#006C4E" },
  warning: { bgcolor: "#FFEBD2", color: "#B45309" },
  danger: { bgcolor: "#FDE4E4", color: "#B42318" },
  neutral: { bgcolor: "#EAF2EF", color: "#3D5A52" },
};

interface StatusBadgeProps {
  tone: StatusTone;
  children: ReactNode;
  sx?: SxProps<Theme>;
}

function StatusBadge({ tone, children, sx }: StatusBadgeProps) {
  return (
    <Box
      component="span"
      sx={[
        {
          display: "inline-flex",
          alignItems: "center",
          borderRadius: "999px",
          px: "12px",
          py: "2px",
          fontSize: 12,
          fontWeight: 700,
          lineHeight: 1.6,
        },
        TONES[tone],
        ...(Array.isArray(sx) ? sx : [sx ?? {}]),
      ]}
    >
      {children}
    </Box>
  );
}

export default StatusBadge;
