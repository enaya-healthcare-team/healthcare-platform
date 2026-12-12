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
  slate: "#5F7F78", // muted slate (waiting / neutral status)
  danger: "#C62828", // cancelled / danger status
  surface: "#FFFFFF", // card and chart marker surface
} as const;

// Doctor dashboard charts — the only colors the hand-built SVG charts may use.
export const CHART_GRID = DOCTOR_COLORS.border;
export const CHART_AREA_FILL = "rgba(0,108,78,0.12)";
export const CHART_ROW_BG = "rgba(0,108,78,0.06)";

// Layout metrics (single source of truth, no repeated magic numbers).
export const HEADER_HEIGHT = 72;
export const SIDEBAR_WIDTH = 272;
export const DRAWER_WIDTH = 280;
// Header floats above the sticky sidebar but stays below MUI's temporary drawer overlay.
export const HEADER_Z_INDEX = 1200;
export const SIDEBAR_Z_INDEX = 1100;
// Room reserved so a floating chat button (bottom-inline-end) never overlaps content.
export const CHAT_BUTTON_SPACE = 88;

// Page-level layout tokens shared by every doctor page (width, padding, vertical rhythm).
export const PAGE_MAX_WIDTH = 1440;
export const PAGE_PADDING = { xs: 2, md: 3, lg: 4 } as const;
export const PAGE_HEADER_GAP = 3; // 24px under the page header
export const PAGE_SECTION_GAP = 4; // 32px between distinct page sections
export const CARD_GAP = 3; // 24px between cards / grid cells
export const CARD_PADDING = 3; // 24px card inner padding

// Sidebar (light) surface tokens.
export const SIDEBAR_BG = "#FFFFFF";
export const SIDEBAR_TEXT = DOCTOR_COLORS.ink;
export const SIDEBAR_ACTIVE_BG = "#DDF5EA";
export const SIDEBAR_HOVER_BG = "rgba(0,108,78,0.06)";
export const SIDEBAR_FOCUS_RING = `2px solid ${DOCTOR_COLORS.primary}`;

// Hero "aurora" surface: the page's only dark block, layered radials over a deep-green base.
export const HERO_BG = [
  "radial-gradient(600px 260px at 85% 0%, rgba(47,208,143,0.28), transparent 60%)",
  "radial-gradient(500px 240px at 10% 100%, rgba(0,119,182,0.18), transparent 60%)",
  "linear-gradient(135deg, #0B3D30 0%, #075540 45%, #006C4E 100%)",
].join(", ");

// Small helper text under numbers: AA-compliant, never a lighter green.
export const helperTextSx = {
  color: DOCTOR_COLORS.primary,
  fontSize: 13,
  fontWeight: 600,
} as const;

// One icon-tile style. Every dashboard tile uses the doctor-section primary green.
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
  p: CARD_PADDING,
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
