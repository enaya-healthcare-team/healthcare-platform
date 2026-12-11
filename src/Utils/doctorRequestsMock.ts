// TODO: replace this mock data with the real requests from the API
export type RequestStatus =
  | "incoming"
  | "accepted"
  | "enroute"
  | "completed"
  | "rejected"
  | "expired";

export interface DoctorRequest {
  id: string;
  patient: string;
  service: string;
  amount: number | null;
  status: RequestStatus;
}

export interface IncomingRequest {
  id: string;
  patient: string;
  distanceKm: string;
  specialty: string;
  summary: string;
  responseSeconds: number;
}

export const STATUS_LABEL: Record<RequestStatus, string> = {
  incoming: "واردة",
  accepted: "مقبولة",
  enroute: "في الطريق",
  completed: "مكتملة",
  rejected: "مرفوضة",
  expired: "منتهية المهلة",
};

export const TABS = [
  { key: "all", label: "الكل", statuses: null },
  { key: "incoming", label: "الواردة", statuses: ["incoming", "expired"] },
  { key: "active", label: "النشطة", statuses: ["accepted", "enroute"] },
  { key: "completed", label: "المكتملة", statuses: ["completed"] },
  { key: "rejected", label: "المرفوضة", statuses: ["rejected"] },
] as const;

export const incomingRequest: IncomingRequest = {
  id: "2051",
  patient: "خالد محمود",
  distanceKm: "٢٫٤",
  specialty: "طب الأسرة",
  summary: "صداع واحتقان منذ يومين، دون أعراض حرجة مبلّغ عنها.",
  responseSeconds: 48,
};

export const initialRequests: DoctorRequest[] = [
  { id: "2048", patient: "أحمد محمد", service: "زيارة منزلية", amount: 250, status: "enroute" },
  { id: "2031", patient: "أحمد محمد", service: "زيارة منزلية", amount: 250, status: "completed" },
  { id: "2028", patient: "ليلى حسن", service: "موعد عيادة", amount: 250, status: "completed" },
  { id: "2023", patient: "محمد سعيد", service: "زيارة منزلية", amount: null, status: "rejected" },
];

export const TOTAL_REQUESTS = 48;

export interface VisitDetails {
  id: string;
  patient: string;
  age: number;
  visitType: string;
  when: string;
  address: string;
  etaMinutes: number;
  aiSummary: string;
  medicalHistory: string[];
  lastReport: string;
  conditions: string[];
  lastReportDate: string;
}

export const visitDetails: VisitDetails = {
  id: "2048",
  patient: "أحمد محمد",
  age: 36,
  visitType: "زيارة منزلية",
  when: "اليوم، ١٠:٣٠ صباحًا",
  address: "حي الروضة، شارع الياسمين، مبنى ١٢، الطابق الثاني.",
  etaMinutes: 12,
  aiSummary:
    "صداع واحتقان بالحلق منذ يومين. حرارة ٣٧٫٥. لا صعوبة تنفس بحسب إجابات المريض.",
  medicalHistory: ["مرض مزمن: ارتفاع ضغط الدم", "حساسية: البنسلين", "آخر تقرير: ٢ نوفمبر ٢٠٢٦"],
  lastReport: "عرض التقارير والمرفقات",
  conditions: ["ارتفاع ضغط الدم", "حساسية للبنسيلين"],
  lastReportDate: "٢ نوفمبر ٢٠٢٦",
};