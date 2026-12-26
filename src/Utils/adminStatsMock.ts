// All figures for the admin statistics dashboard live here.
// UI-only interim version for project review — no API calls.
// TODO: replace every mock value below with the real value from the API.

export interface PeriodOption {
  value: string;
  label: string;
}

export const PERIOD_OPTIONS: PeriodOption[] = [
  { value: "week", label: "آخر ٧ أيام" },
  { value: "month", label: "هذا الشهر" },
  { value: "6m", label: "آخر ٦ أشهر" },
];

export const DEFAULT_PERIOD = "6m";

export interface StatItem {
  label: string;
  value: string;
  note: string;
}

export const STATS: StatItem[] = [
  { label: "إيرادات المنصة", value: "٥٦٬٣٠٠ ر.س", note: "عمولات ورسوم الخدمة" },
  { label: "أطباء معتمدون", value: "٨٦", note: "معتمدون الآن" },
  { label: "زيارات مكتملة", value: "١٬١٢٦", note: "٨٨٪ من الطلبات" },
  { label: "إجمالي الطلبات", value: "١٬٢٨٠", note: "هذا الشهر" },
];

export interface Point {
  label: string;
  value: number;
}

// Oldest → newest: حزيران … تشرين الثاني.
export const MONTH_LABELS = [
  "حزيران",
  "تموز",
  "آب",
  "أيلول",
  "تشرين الأول",
  "تشرين الثاني",
];

// Monthly incoming orders, ending at ١٤٥.
export const ORDERS_TREND: Point[] = [
  { label: "حزيران", value: 78 },
  { label: "تموز", value: 90 },
  { label: "آب", value: 103 },
  { label: "أيلول", value: 117 },
  { label: "تشرين الأول", value: 131 },
  { label: "تشرين الثاني", value: 145 },
];
export const ORDERS_TREND_MAX = 160;

// Orders per day, Saturday → Friday (total ١٤٢).
export const WEEK_ORDERS: Point[] = [
  { label: "السبت", value: 22 },
  { label: "الأحد", value: 19 },
  { label: "الإثنين", value: 25 },
  { label: "الثلاثاء", value: 21 },
  { label: "الأربعاء", value: 23 },
  { label: "الخميس", value: 20 },
  { label: "الجمعة", value: 12 },
];
export const WEEK_ORDERS_MAX = 30;

export type StatusTone = "green" | "slate" | "danger";

export interface StatusSlice {
  label: string;
  percent: number;
  tone: StatusTone;
  shape: "circle" | "diamond";
}

// Orders by status — total ٧١٨.
export const ORDERS_STATUS_TOTAL = 718;
export const ORDERS_STATUS: StatusSlice[] = [
  { label: "مكتملة", percent: 72, tone: "green", shape: "circle" },
  { label: "قيد المراجعة", percent: 18, tone: "slate", shape: "circle" },
  { label: "ملغاة", percent: 10, tone: "danger", shape: "diamond" },
];

// Monthly platform revenue in thousands of ريال, حزيران … تشرين الثاني (total ٢٦٧).
export const MONTHLY_REVENUE: Point[] = [
  { label: "حزيران", value: 34 },
  { label: "تموز", value: 39 },
  { label: "آب", value: 42 },
  { label: "أيلول", value: 46 },
  { label: "تشرين الأول", value: 50 },
  { label: "تشرين الثاني", value: 56 },
];
export const REVENUE_MAX = 60;

export interface SpecialtySlice {
  label: string;
  percent: number;
}

// Completed visits share per specialty (الإجمالي ١٠٠٪).
export const SPECIALTY_VISITS: SpecialtySlice[] = [
  { label: "طب الأسرة", percent: 42 },
  { label: "الباطنية", percent: 26 },
  { label: "طب الأطفال", percent: 19 },
  { label: "التمريض المنزلي", percent: 13 },
];

export interface AttentionItem {
  value: string;
  title: string;
  action: string;
}

export const ATTENTION_ITEMS: AttentionItem[] = [
  { value: "١٧", title: "حسابًا جديدًا", action: "إدارة الحسابات" },
  { value: "٨", title: "شكاوى مفتوحة", action: "متابعة الشكاوى" },
  { value: "١٢", title: "طلب انضمام طبيب", action: "مراجعة الوثائق" },
];
