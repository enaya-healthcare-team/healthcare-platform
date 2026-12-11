// Shared styles for the doctor section only.
// Keep the doctor area visually consistent without touching the global MUI theme.
export const cardSx = {
  p: "20px",
  borderRadius: "12px",
  bgcolor: "#FFFFFF",
  border: "1px solid #E3ECE9",
  boxShadow: "0 1px 2px rgba(15,36,30,0.05)",
  transition: "box-shadow 150ms, background-color 150ms, border-color 150ms",
  "@media (prefers-reduced-motion: reduce)": { transition: "none" },
} as const;

export const secondaryButtonSx = {
  height: 40,
  minHeight: 40,
  fontWeight: 700,
  bgcolor: "#FFFFFF",
  color: "#075540",
  border: "1px solid #CFE5DE",
  boxShadow: "none",
  transition: "box-shadow 150ms, background-color 150ms, border-color 150ms",
  "&:hover": { bgcolor: "#EAF2EF", borderColor: "#006C4E", boxShadow: "none" },
  "@media (prefers-reduced-motion: reduce)": { transition: "none" },
} as const;

export const sectionTitleSx = {
  fontSize: "16px",
  fontWeight: 700,
  color: "#0F241E",
  mb: 2,
} as const;

export const tableSx = {
  width: "100%",
  borderCollapse: "collapse",
  minWidth: 640,
  "& th, & td": { textAlign: "start", padding: "10px 16px", fontSize: 14 },
  "& thead tr": { backgroundColor: "#F6F8F7" },
  "& th": { color: "#4A635B", fontWeight: 700, fontSize: 12, borderBottom: "1px solid #E3ECE9" },
  "& td": { borderBottom: "1px solid #E3ECE9" },
  "& tbody tr": { transition: "background-color 150ms" },
  "& tbody tr:hover": { backgroundColor: "#F6F8F7" },
  "& tbody tr:last-of-type td": { borderBottom: 0 },
  "@media (prefers-reduced-motion: reduce)": {
    "& tbody tr": { transition: "none" },
  },
} as const;
