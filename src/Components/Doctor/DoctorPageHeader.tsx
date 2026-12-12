import type { ReactNode } from "react";
import { Box, Breadcrumbs, Link, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router";
import { PAGE_HEADER_GAP } from "./doctorStyles";

export interface DoctorBreadcrumb {
  label: string;
  to?: string;
}

interface DoctorPageHeaderProps {
  breadcrumbs?: DoctorBreadcrumb[];
  title: string;
  subtitle?: string;
  actions?: ReactNode;
}

// Single shared page header: breadcrumb, one h1, optional subtitle and inline-end actions.
function DoctorPageHeader({ breadcrumbs, title, subtitle, actions }: DoctorPageHeaderProps) {
  return (
    <Box sx={{ mb: PAGE_HEADER_GAP }}>
      {breadcrumbs && breadcrumbs.length > 0 && (
        <Breadcrumbs aria-label="مسار التنقل" sx={{ fontSize: 13, mb: 1.5 }}>
          {breadcrumbs.map((crumb, index) => {
            const isLast = index === breadcrumbs.length - 1;
            if (isLast || !crumb.to) {
              return (
                <Typography key={`${crumb.label}-${index}`} sx={{ fontSize: 13 }}>
                  {crumb.label}
                </Typography>
              );
            }
            return (
              <Link
                key={`${crumb.label}-${index}`}
                component={RouterLink}
                to={crumb.to}
                underline="hover"
                color="inherit"
                sx={{ fontSize: 13 }}
              >
                {crumb.label}
              </Link>
            );
          })}
        </Breadcrumbs>
      )}

      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: { xs: "stretch", md: "flex-start" },
          justifyContent: "space-between",
          gap: 2,
          flexWrap: "wrap",
        }}
      >
        <Box sx={{ minWidth: 0 }}>
          <Typography component="h1" variant="h5" sx={{ fontWeight: 700, mb: subtitle ? 0.5 : 0 }}>
            {title}
          </Typography>
          {subtitle && (
            <Typography sx={{ color: "text.secondary", fontSize: 15 }}>{subtitle}</Typography>
          )}
        </Box>

        {actions && (
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: 1,
              justifyContent: { xs: "flex-start", md: "flex-end" },
            }}
          >
            {actions}
          </Box>
        )}
      </Box>
    </Box>
  );
}

export default DoctorPageHeader;
