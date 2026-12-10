import { Box, Typography } from "@mui/material";
import { toArabic } from "../../Utils/format";

const GREEN = "#006C4E";
const GREEN_DARK = "#075540";
const GREEN_SOFT = "#00A46F";
const GREEN_PALE = "#CFE5DE";
const BLUE = "#0077B6";


interface DonutProps {
  completed: number; // percentage 0-100
}

// Completed vs active visits
export function DonutChart({ completed }: DonutProps) {
  const r = 62;
  const c = 2 * Math.PI * r;
  const done = (completed / 100) * c;
  return (
    <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
      <Box
        component="svg"
        viewBox="0 0 160 160"
        role="img"
        aria-label={`مكتملة ${toArabic(completed)}٪، نشطة ${toArabic(100 - completed)}٪`}
        sx={{ width: 180, height: 180 }}
      >
        <circle cx="80" cy="80" r={r} fill="none" stroke={BLUE} strokeWidth="18" />
        <circle
          cx="80"
          cy="80"
          r={r}
          fill="none"
          stroke={GREEN}
          strokeWidth="18"
          strokeDasharray={`${done} ${c - done}`}
          transform="rotate(-90 80 80)"
        />
        <text x="80" y="88" textAnchor="middle" fontSize="24" fontWeight="700" fill="#0F241E" fontFamily="Tajawal">
          {toArabic(completed)}٪
        </text>
      </Box>
      <Typography variant="caption" sx={{ color: "text.secondary" }}>
        مكتملة {toArabic(completed)}٪ · نشطة {toArabic(100 - completed)}٪
      </Typography>
    </Box>
  );
}

interface SeriesProps {
  labels: string[]; // in the order they are shown on screen (left to right)
  values: number[];
  title: string;
}

export function BarChart({ labels, values, title }: SeriesProps) {
  const max = Math.max(...values);
  const colors = [GREEN_SOFT, GREEN_DARK, GREEN_SOFT, GREEN_DARK, GREEN_SOFT, GREEN_DARK, GREEN_PALE];
  return (
    <Box dir="ltr" role="img" aria-label={`${title}: ${labels.map((l, i) => `${l} ${toArabic(values[i])}`).join("، ")}`}>
      <Box sx={{ height: 190, display: "flex", alignItems: "flex-end", gap: 1.5, borderBottom: "1px solid", borderColor: "divider", px: 1 }}>
        {values.map((v, i) => (
          <Box
            key={labels[i]}
            title={`${labels[i]}: ${toArabic(v)}`}
            sx={{ flex: 1, height: `${(v / max) * 100}%`, bgcolor: colors[i % colors.length], borderRadius: "6px 6px 0 0" }}
          />
        ))}
      </Box>
      <Box sx={{ display: "flex", gap: 1.5, px: 1, mt: 1 }}>
        {labels.map((l) => (
          <Typography key={l} variant="caption" sx={{ flex: 1, textAlign: "center", fontSize: 11, color: "text.secondary" }}>
            {l}
          </Typography>
        ))}
      </Box>
    </Box>
  );
}

export function LineChart({ labels, values, title }: SeriesProps) {
  const w = 330;
  const h = 190;
  const pad = 14;
  const max = Math.max(...values);
  const min = Math.min(...values);
  const x = (i: number) => pad + (i * (w - pad * 2)) / (values.length - 1);
  const y = (v: number) => h - pad - ((v - min) / (max - min || 1)) * (h - pad * 2);
  const points = values.map((v, i) => `${x(i)},${y(v)}`).join(" ");
  return (
    <Box dir="ltr" role="img" aria-label={`${title}: ${labels.map((l, i) => `${l} ${toArabic(values[i])}`).join("، ")}`}>
      <Box component="svg" viewBox={`0 0 ${w} ${h}`} sx={{ width: "100%", height: 190, display: "block" }}>
        {[0, 1, 2, 3].map((i) => (
          <line key={i} x1={pad} x2={w - pad} y1={pad + (i * (h - pad * 2)) / 3} y2={pad + (i * (h - pad * 2)) / 3} stroke="#E3ECE9" />
        ))}
        <polyline points={points} fill="none" stroke={GREEN} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
      </Box>
      <Box sx={{ display: "flex", justifyContent: "space-between", px: 0.5, mt: 1 }}>
        {labels.map((l) => (
          <Typography key={l} variant="caption" sx={{ fontSize: 11, color: "text.secondary" }}>
            {l}
          </Typography>
        ))}
      </Box>
    </Box>
  );
}