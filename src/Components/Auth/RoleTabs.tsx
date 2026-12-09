import { ToggleButton, ToggleButtonGroup } from "@mui/material";

export type Role = "patient" | "doctor";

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
      // MUI passes null when the selected button is clicked again, so ignore it
      onChange={(_, v: Role | null) => {
        if (v) onChange(v);
      }}
      sx={{ mb: 3 }}
    >
      <ToggleButton value="patient">مريض</ToggleButton>
      <ToggleButton value="doctor">طبيب</ToggleButton>
    </ToggleButtonGroup>
  );
}

export default RoleTabs;