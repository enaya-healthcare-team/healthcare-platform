import { ToggleButton, ToggleButtonGroup } from "@mui/material";

export type Role = "patient" | "doctor" | "admin";

interface RoleTabsProps {
  value: Role;
  onChange: (role: Role) => void;
}

function RoleTabs({ value, onChange }: RoleTabsProps) {
  return (
    <ToggleButtonGroup
      value={value}
      exclusive
      fullWidth
      size="small"
      // MUI passes null when the selected button is clicked again, so ignore it
      onChange={(_, v: Role | null) => {
        if (v) onChange(v);
      }}
      sx={{ mb: 1.5 }}
    >
      <ToggleButton value="patient">مريض</ToggleButton>
      <ToggleButton value="doctor">طبيب</ToggleButton>
    </ToggleButtonGroup>
  );
}

export default RoleTabs;