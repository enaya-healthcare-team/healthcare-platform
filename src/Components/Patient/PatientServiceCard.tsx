import { Box, Typography } from "@mui/material";
import type { ReactNode } from "react";

import { Link as RouterLink } from "react-router";

type PatientServiceCardProps = {
  title: string;
  description: string;
  actionText: string;
  icon: ReactNode;
  path: string;
};

function PatientServiceCard({
  title,
  description,
  actionText,
  icon,
  path,
}: PatientServiceCardProps) {
  return (
    <Box
      dir="rtl"
      sx={{
        width: "100%",
        minWidth: 0,
        boxSizing: "border-box",
        bgcolor: "#FFFFFF",
        border: "1px solid #D5E2DE",
        borderRadius: "12px",
        p: 2,
        minHeight: "130px",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: 1,
      }}
    >
      {/* الأيقونة والعنوان */}
      <Box
        sx={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          gap: 1,
        }}
      >
        <Box sx={{ color: "#006C4E", display: "flex" }}>{icon}</Box>

        <Typography
          sx={{
            color: "#0F241E",
            fontSize: "16px",
            fontWeight: 700,
          }}
        >
          {title}
        </Typography>
      </Box>

      {/* وصف الخدمة */}
      <Typography
        sx={{
          color: "#3D5A52",
          fontSize: "12px",
        }}
      >
        {description}
      </Typography>

      <Box sx={{ flexGrow: 1 }} />

      {/* رابط الإجراء والسهم */}
      <Box
        component={RouterLink}
        to={path}
        sx={{
          display: "inline-flex",
          alignItems: "center",
          gap: 0.75,
          color: "#006C4E",
          textDecoration: "none",
          fontSize: "12px",
          fontWeight: 700,
          cursor: "pointer",
          "&:hover": {
            // textDecoration: "underline",
          },
          "&:focus-visible": {
            outline: "2px solid #006C4E",
            outlineOffset: "4px",
            borderRadius: "3px",
          },
        }}
      >
        <span>{actionText}</span>
        <span aria-hidden="true">←</span>
      </Box>
    </Box>
  );
}

export default PatientServiceCard;
