import { useEffect, useRef, useState } from "react";
import { Box, Typography } from "@mui/material";
import type { ReactNode } from "react";
import TrendingUpOutlinedIcon from "@mui/icons-material/TrendingUpOutlined";
import { toArabic } from "../../Utils/format";
import { CHART_AREA_FILL, CHART_GRID, CHART_ROW_BG, DOCTOR_COLORS } from "./doctorStyles";

export interface DonutSegment {
  label: string;
  percent: number;
  color: string;
  shape: "circle" | "diamond";
  icon: ReactNode;
}

export interface BarPoint {
  label: string;
  value: number;
}

export interface LinePoint {
  label: string;
  value: number;
}

// Every chart keeps a FIXED plot height, so it never stretches to the tallest
// card in the row and never becomes tall and thin; the footer then sits right
// below the plot and any leftover space stays at the bottom of the card.
const PLOT_H = 240;
const PLOT_H_MOBILE = 200;
// Gutter reserved on the inline-start (right, in RTL) edge for the y tick labels.
const Y_GUTTER = 34;
const GUTTER_PX = `${Y_GUTTER}px`;
// The tallest bar / highest point uses this share of the plot height, leaving
// room for the value labels above the bars and the pill above the line.
const USE_PCT = 80;
// Axis and legend text is always a real 12px; value labels are 13px.
const LABEL_PX = 12;
const VALUE_PX = 13;

// Measures its own box in CSS pixels. The line chart keeps its SVG viewBox equal
// to the measured size, so nothing inside is ever scaled (no non-uniform scaling).
function useElementSize() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const update = () => {
      const rect = node.getBoundingClientRect();
      setSize({ width: Math.round(rect.width), height: Math.round(rect.height) });
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return { ref, ...size };
}

// Footer shared by the bar and line charts. margin-top:auto pins it to the
// bottom of the card while keeping a fixed 16px gap above its divider.
function ChartFooter({ label, value }: { label: string; value: ReactNode }) {
  return (
    <Box
      sx={{
        mt: "auto",
        pt: 2,
        borderTop: `1px solid ${DOCTOR_COLORS.border}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 1,
        minWidth: 0,
      }}
    >
      <Typography sx={{ fontSize: 13, color: "text.secondary", minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
        {label}
      </Typography>
      {value}
    </Box>
  );
}

interface DonutProps {
  total: number;
  segments: DonutSegment[];
}

const DONUT_SIZE = 176;
const DONUT_THICKNESS = 22;

// Visits split by status: three arcs plus a legend of pill rows. The card is
// compact (diameter 176, 40px legend rows) so it lines up with the two plot cards.
export function DonutChart({ total, segments }: DonutProps) {
  const center = DONUT_SIZE / 2;
  const r = (DONUT_SIZE - DONUT_THICKNESS) / 2;
  const circumference = 2 * Math.PI * r;
  const arcs = segments.map((segment, index) => {
    const length = (segment.percent / 100) * circumference;
    const offsetPercent = segments.slice(0, index).reduce((sum, item) => sum + item.percent, 0);
    return { segment, length, rotation: -90 + (offsetPercent / 100) * 360 };
  });
  const ariaLabel = `توزيع الزيارات حسب الحالة: ${segments
    .map((segment) => `${segment.label} ${toArabic(segment.percent)}٪`)
    .join("، ")}`;

  return (
    <Box dir="rtl" sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2, width: "100%", flex: 1, minHeight: 0 }}>
      <Box
        component="svg"
        width={DONUT_SIZE}
        height={DONUT_SIZE}
        viewBox={`0 0 ${DONUT_SIZE} ${DONUT_SIZE}`}
        role="img"
        aria-label={ariaLabel}
        sx={{ display: "block", flexShrink: 0 }}
      >
        {arcs.map(({ segment, length, rotation }) => (
          <circle
            key={segment.label}
            cx={center}
            cy={center}
            r={r}
            fill="none"
            stroke={segment.color}
            strokeWidth={DONUT_THICKNESS}
            strokeDasharray={`${length} ${circumference - length}`}
            transform={`rotate(${rotation} ${center} ${center})`}
          />
        ))}
        <text x={center} y={center - 4} textAnchor="middle" fontSize="28" fontWeight="700" fill={DOCTOR_COLORS.ink} fontFamily="Tajawal">
          {toArabic(total)}
        </text>
        <text x={center} y={center + 16} textAnchor="middle" fontSize={LABEL_PX} fill={DOCTOR_COLORS.slate} fontFamily="Tajawal" direction="rtl">
          إجمالي الزيارات
        </text>
      </Box>

      <Box sx={{ mt: "auto", display: "flex", flexDirection: "column", gap: 1, width: "100%" }}>
        {segments.map((segment) => (
          <Box
            key={segment.label}
            sx={{
              height: 40,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 1,
              px: 1.5,
              borderRadius: "12px",
              bgcolor: CHART_ROW_BG,
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, minWidth: 0 }}>
              <Box
                component="span"
                aria-hidden
                sx={{
                  width: 12,
                  height: 12,
                  flexShrink: 0,
                  bgcolor: segment.color,
                  borderRadius: segment.shape === "diamond" ? "2px" : "50%",
                  transform: segment.shape === "diamond" ? "rotate(45deg)" : "none",
                }}
              />
              <Typography
                sx={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: segment.color,
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {segment.label}
              </Typography>
              <Box component="span" aria-hidden sx={{ display: "inline-flex", color: segment.color, "& svg": { fontSize: 17 } }}>
                {segment.icon}
              </Box>
            </Box>
            <Typography sx={{ fontSize: 13, fontWeight: 700, color: DOCTOR_COLORS.ink, fontVariantNumeric: "tabular-nums", flexShrink: 0 }}>
              {toArabic(segment.percent)}٪
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

interface BarProps {
  title: string;
  points: BarPoint[]; // axis order right-to-left (first point is drawn at the right)
}

// Below this measured (inner) width the seven day names can no longer sit side by
// side on one line, so the chart switches to a stacked list. It maps to a card
// width of ≈ 360px (the chart box = card width minus the card's 24px padding).
const BAR_STACK_MIN_WIDTH = 320;
// Keep bar columns and their day labels aligned.
const BAR_GAP = "2px";

// Weekly visits: plain HTML/CSS bars (flex columns with % heights) and HTML
// labels, so nothing is ever scaled by an SVG viewBox. When the card is too
// narrow for the full day names, the bars collapse into a stacked list instead.
export function BarChart({ title, points }: BarProps) {
  const { ref, width } = useElementSize();
  const total = points.reduce((sum, point) => sum + point.value, 0);
  const max = Math.max(...points.map((point) => point.value), 1);
  const ticks = [0, 1, 2, 3].map((i) => (max * i) / 3);
  const ariaLabel = `${title}: ${points.map((point) => `${point.label} ${toArabic(point.value)}`).join("، ")}`;
  const stacked = width > 0 && width < BAR_STACK_MIN_WIDTH;

  return (
    <Box ref={ref} dir="rtl" sx={{ display: "flex", flexDirection: "column", width: "100%", flex: 1, minWidth: 0 }}>
      {stacked ? (
        // Narrow card: one row per day so a single word never breaks apart.
        <Box
          role="img"
          aria-label={ariaLabel}
          sx={{ display: "flex", flexDirection: "column", gap: 1.25, pt: 0.5 }}
        >
          {points.map((point) => (
            <Box key={point.label} sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
              <Typography
                sx={{ flexShrink: 0, width: 60, textAlign: "start", fontSize: LABEL_PX, color: DOCTOR_COLORS.slate, whiteSpace: "nowrap" }}
              >
                <bdi>{point.label}</bdi>
              </Typography>
              <Box sx={{ flex: 1, minWidth: 0, height: 8, borderRadius: "999px", bgcolor: CHART_ROW_BG, overflow: "hidden" }}>
                <Box sx={{ width: `${(point.value / max) * 100}%`, height: "100%", bgcolor: DOCTOR_COLORS.primary, borderRadius: "999px" }} />
              </Box>
              <Typography sx={{ flexShrink: 0, minWidth: 18, textAlign: "center", fontSize: VALUE_PX, fontWeight: 700, color: DOCTOR_COLORS.ink, fontVariantNumeric: "tabular-nums" }}>
                {toArabic(point.value)}
              </Typography>
            </Box>
          ))}
        </Box>
      ) : (
        <>
          {/* Plot: fixed height, y ticks (inline-start/right) with dashed gridlines. */}
          <Box
            role="img"
            aria-label={ariaLabel}
            sx={{ position: "relative", width: "100%", height: { xs: `${PLOT_H_MOBILE}px`, sm: `${PLOT_H}px` } }}
          >
            {ticks.map((tick) => (
              <Box key={tick} aria-hidden sx={{ position: "absolute", left: 0, right: 0, bottom: `${(tick / max) * USE_PCT}%` }}>
                <Box sx={{ position: "absolute", left: 0, right: GUTTER_PX, borderTop: `1px dashed ${CHART_GRID}` }} />
                <Typography
                  sx={{
                    position: "absolute",
                    right: 0,
                    top: 0,
                    transform: "translateY(-50%)",
                    fontSize: LABEL_PX,
                    lineHeight: 1,
                    color: DOCTOR_COLORS.slate,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {toArabic(Math.round(tick))}
                </Typography>
              </Box>
            ))}
            <Box sx={{ position: "absolute", left: 0, right: GUTTER_PX, top: 0, bottom: 0, display: "flex", alignItems: "flex-end", gap: BAR_GAP }}>
              {points.map((point) => (
                <Box
                  key={point.label}
                  sx={{ flex: 1, minWidth: 0, height: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end", alignItems: "center" }}
                >
                  <Box component="span" sx={{ fontSize: VALUE_PX, fontWeight: 700, lineHeight: 1, color: DOCTOR_COLORS.ink, mb: 0.5, fontVariantNumeric: "tabular-nums" }}>
                    {toArabic(point.value)}
                  </Box>
                  <Box
                    sx={{
                      width: "56%",
                      maxWidth: 30,
                      minHeight: 4,
                      height: `${(point.value / max) * USE_PCT}%`,
                      bgcolor: DOCTOR_COLORS.primary,
                      borderRadius: "6px 6px 0 0",
                    }}
                  />
                </Box>
              ))}
            </Box>
          </Box>

          {/* Day labels: full names at 12px, never wrapped inside a word. */}
          <Box sx={{ display: "flex", gap: BAR_GAP, mt: 1 }}>
            {points.map((point) => (
              <Typography
                key={point.label}
                sx={{
                  flex: 1,
                  minWidth: 0,
                  textAlign: "center",
                  fontSize: LABEL_PX,
                  lineHeight: 1.25,
                  letterSpacing: "-0.2px",
                  color: DOCTOR_COLORS.slate,
                  whiteSpace: "nowrap",
                }}
              >
                <bdi>{point.label}</bdi>
              </Typography>
            ))}
          </Box>
        </>
      )}

      <ChartFooter
        label="مجموع الأسبوع"
        value={
          <Typography sx={{ fontSize: 13, fontWeight: 700, color: DOCTOR_COLORS.primary, fontVariantNumeric: "tabular-nums", flexShrink: 0 }}>
            {`${toArabic(total)} زيارة`}
          </Typography>
        }
      />
    </Box>
  );
}

interface LineProps {
  title: string;
  points: LinePoint[]; // axis order right-to-left (first point is the oldest month, drawn at the right)
}

const LINE_Y_MAX = 40;
const LINE_TICKS = [0, 10, 20, 30, 40];
const PAD_TOP = 34; // room for the value pill above the latest point
const PAD_BOTTOM = 6;
// Physical right padding of the plot. The physical left gutter (Y_GUTTER) is
// reserved for the y tick labels, so the data must start to its right.
const PAD_RIGHT = 14;

// Monthly visits trend: SVG draws only the vector shapes (area, line, markers);
// every label is HTML so nothing is scaled by the viewBox, and month names can
// wrap onto two lines with bidi isolation.
export function LineChart({ title, points }: LineProps) {
  const { ref, width, height } = useElementSize();
  const ready = width > 0 && height > 0;
  const latest = points[points.length - 1];
  const ariaLabel = `${title}: ${points.map((point) => `${point.label} ${toArabic(point.value)}`).join("، ")}`;

  const plotW = Math.max(width - PAD_RIGHT - Y_GUTTER, 1);
  const plotH = Math.max(height - PAD_TOP - PAD_BOTTOM, 1);
  // One physical x shared by the SVG marks and every HTML overlay, so point i and
  // its month label always sit at the same spot. RTL axis: i = 0 (oldest, حزيران)
  // is drawn at the right, i = n-1 (newest, تشرين الثاني) at the left. The data
  // starts to the right of the Y_GUTTER so it never covers the y tick labels.
  const x = (i: number) => width - PAD_RIGHT - (i * plotW) / (points.length - 1);
  const yOf = (value: number) => PAD_TOP + (1 - value / LINE_Y_MAX) * plotH;
  const baseline = yOf(0);
  const line = points.map((point, i) => `${x(i)},${yOf(point.value)}`).join(" ");
  const area = `M ${x(0)} ${yOf(points[0].value)} ${points
    .slice(1)
    .map((point, i) => `L ${x(i + 1)} ${yOf(point.value)}`)
    .join(" ")} L ${x(points.length - 1)} ${baseline} L ${x(0)} ${baseline} Z`;

  const spacing = width > 0 ? plotW / (points.length - 1) : 0;
  const pillW = 78;
  const pillH = 24;
  // Keep the pill fully inside the plot with an 8px clearance from the edge.
  const pillLeft = Math.max(Math.min(x(points.length - 1) - pillW / 2, width - pillW - 8), 8);
  const pillTop = Math.max(yOf(latest.value) - pillH - 8, 8);

  return (
    <Box dir="rtl" sx={{ display: "flex", flexDirection: "column", width: "100%", flex: 1, minWidth: 0 }}>
      <Box sx={{ position: "relative", width: "100%" }}>
        <Box ref={ref} sx={{ position: "relative", width: "100%", height: { xs: `${PLOT_H_MOBILE}px`, sm: `${PLOT_H}px` } }}>
          {LINE_TICKS.map((tick) => (
            // Inline `style` (not `sx`) keeps these in physical coordinates: the RTL
            // stylis plugin mirrors `sx` left/right and translateX, which would put
            // the overlays on the wrong side of the physical SVG marks.
            <Box
              key={tick}
              aria-hidden
              style={{ left: Y_GUTTER, right: PAD_RIGHT, top: yOf(tick) }}
              sx={{ position: "absolute", borderTop: `1px dashed ${CHART_GRID}` }}
            />
          ))}
          {LINE_TICKS.map((tick) => (
            <Typography
              key={tick}
              aria-hidden
              style={{ left: 0, top: yOf(tick), transform: "translateY(-50%)" }}
              sx={{
                position: "absolute",
                fontSize: LABEL_PX,
                lineHeight: 1,
                color: DOCTOR_COLORS.slate,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {toArabic(tick)}
            </Typography>
          ))}
          {ready && (
            <Box
              component="svg"
              viewBox={`0 0 ${width} ${height}`}
              preserveAspectRatio="xMidYMid meet"
              role="img"
              aria-label={ariaLabel}
              sx={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block", pointerEvents: "none" }}
            >
              <path d={area} fill={CHART_AREA_FILL} stroke="none" />
              <polyline points={line} fill="none" stroke={DOCTOR_COLORS.primary} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
              {points.map((point, i) => (
                <circle key={point.label} cx={x(i)} cy={yOf(point.value)} r="4.5" fill={DOCTOR_COLORS.surface} stroke={DOCTOR_COLORS.primary} strokeWidth="2.5" />
              ))}
            </Box>
          )}
          <Box
            style={{ left: pillLeft, top: pillTop }}
            sx={{
              position: "absolute",
              width: pillW,
              height: pillH,
              borderRadius: "12px",
              bgcolor: DOCTOR_COLORS.primary,
              color: DOCTOR_COLORS.surface,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: LABEL_PX,
              fontWeight: 700,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            <bdi>{`${toArabic(latest.value)} زيارة`}</bdi>
          </Box>
        </Box>

        {/* Month labels: full names, can wrap onto two lines, bidi-isolated.
            Each label is centred on x(i) — the exact same physical x as its point. */}
        <Box sx={{ position: "relative", width: "100%", height: 34, mt: 1 }}>
          {width > 0 &&
            points.map((point, i) => (
              <Typography
                key={point.label}
                style={{ left: x(i), transform: "translateX(-50%)", width: spacing }}
                sx={{
                  position: "absolute",
                  top: 0,
                  textAlign: "center",
                  fontSize: LABEL_PX,
                  lineHeight: 1.25,
                  color: DOCTOR_COLORS.slate,
                  overflowWrap: "anywhere",
                }}
              >
                <bdi>{point.label}</bdi>
              </Typography>
            ))}
        </Box>
      </Box>

      <ChartFooter
        label={`الشهر الأخير: ${latest.label}`}
        value={
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, color: DOCTOR_COLORS.primary, flexShrink: 0 }}>
            <TrendingUpOutlinedIcon sx={{ fontSize: 16 }} />
            <Typography sx={{ fontSize: 13, fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>
              {`${toArabic(latest.value)} زيارة منجزة`}
            </Typography>
          </Box>
        }
      />
    </Box>
  );
}
