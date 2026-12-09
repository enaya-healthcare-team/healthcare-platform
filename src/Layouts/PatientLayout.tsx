import { Box } from "@mui/material";
import type { ReactNode } from "react";

import PatientHeader from "../Components/Patient/PatientHeader";
import PatientSidebar from "../Components/Patient/PatientSidebar";

type PatientLayoutProps = {
  children: ReactNode;
};

function PatientLayout({ children }: PatientLayoutProps) {
  return (
    <Box
      dir="rtl"
      sx={{
        minHeight: "100vh",
        bgcolor: "#F4F8F7",
      }}
    >
      {/* الشريط العلوي */}
      <PatientHeader />

      {/* القائمة الجانبية ومحتوى الصفحة */}
      <Box
        sx={{
          display: "flex",
          alignItems: "stretch",
        }}
      >
        <Box
          sx={{
            display: { xs: "none", md: "block" },
          }}
        >
          <PatientSidebar />
        </Box>

        <Box
          component="main"
          sx={{
            flex: 1,
            minWidth: 0,
            p: { xs: 2, md: 3 },
          }}
        >
          {children}
        </Box>
      </Box>
    </Box>
  );
}

export default PatientLayout;
