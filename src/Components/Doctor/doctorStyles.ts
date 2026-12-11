// Shared styles for the doctor section only.
// Keep the doctor area visually consistent without touching the global MUI theme.

// Brand tokens shared across the doctor section (reuse, never invent new colors).
export const DOCTOR_COLORS = {
  primary: "#006C4E", // primary green
  primaryDark: "#075540", // deep green
  ink: "#0F241E", // ink / dark
  mint: "#EAF2EF", // mint surface
  border: "#E3ECE9", // border
  accent: "#2FD08F", // accent on dark
  info: "#0077B6", // info blue
} as const;

// Layout metrics (single source of truth, no repeated magic numbers).
export const HEADER_HEIGHT = 72;
export const SIDEBAR_WIDTH = 272;
export const DRAWER_WIDTH = 280;
// Header floats above the sticky sidebar but stays below MUI's temporary drawer overlay.
export const HEADER_Z_INDEX = 1200;
export const SIDEBAR_Z_INDEX = 1100;
// Room reserved so a floating chat button (bottom-inline-end) never overlaps content.
export const CHAT_BUTTON_SPACE = 88;

// Sidebar (light) surface tokens.
export const SIDEBAR_BG = "#FFFFFF";
export const SIDEBAR_TEXT = DOCTOR_COLORS.ink;
export const SIDEBAR_ACTIVE_BG = "#DDF5EA";
export const SIDEBAR_HOVER_BG = "rgba(0,108,78,0.06)";
export const SIDEBAR_FOCUS_RING = `2px solid ${DOCTOR_COLORS.primary}`;

// Header (dark) surface tokens.
export const HEADER_BG = DOCTOR_COLORS.ink;
export const HEADER_TEXT = "#FFFFFF";
export const HEADER_TEXT_MUTED = "rgba(255,255,255,0.72)";
export const HEADER_HAIRLINE = "rgba(255,255,255,0.08)";

// Hero gradient: lighter/warmer than the sidebar so the page has only one heavy dark block.
export const HERO_GRADIENT = `linear-gradient(135deg, ${DOCTOR_COLORS.primaryDark} 0%, ${DOCTOR_COLORS.primary} 100%)`;

// Small helper text under numbers: AA-compliant, never a lighter green.
export const helperTextSx = {
  color: DOCTOR_COLORS.primary,
  fontSize: 13,
  fontWeight: 600,
} as const;

// One icon-tile style. Color encodes the domain: money = green, patient/request activity = blue.
export const iconTileSx = (color: string) => ({
  width: 40,
  height: 40,
  flexShrink: 0,
  borderRadius: "10px",
  bgcolor: DOCTOR_COLORS.mint,
  color,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
});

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
