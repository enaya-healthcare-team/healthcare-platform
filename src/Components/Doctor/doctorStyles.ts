// Shared styles for the doctor section only.
// Keep the doctor area visually consistent without touching the global MUI theme.
export const cardSx = {
  p: 2.5,
  borderRadius: 3,
  bgcolor: "background.paper",
  border: "1px solid",
  borderColor: "divider",
  boxShadow: "0 1px 2px rgba(15,36,30,0.05)",
  transition: "box-shadow 150ms, background-color 150ms",
  "@media (prefers-reduced-motion: reduce)": { transition: "none" },
} as const;

export const secondaryButtonSx = {
  minHeight: 52,
  fontWeight: 700,
  bgcolor: "primary.light",
  color: "primary.dark",
  boxShadow: "none",
  transition: "box-shadow 150ms, background-color 150ms",
  "&:hover": { bgcolor: "primary.light", boxShadow: "none" },
  "@media (prefers-reduced-motion: reduce)": { transition: "none" },
} as const;
