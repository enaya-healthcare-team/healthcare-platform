// TODO: replace this mock data with the real reports from the API
export type ReportStatus = "approved" | "review";

export const REPORT_STATUS_LABEL: Record<ReportStatus, string> = {
  approved: "معتمد",
  review: "قيد المراجعة",
};

export interface MedicalReport {
  id: string;
  visitId: string;
  fileNumber: string;
  patient: string;
  visitDate: string; // ISO date, e.g. 2026-11-16
  diagnosis: string;
  status: ReportStatus;
  alert: string | null;
  diagnosisDetails: string;
  symptoms: string[];
  medications: string[];
  instructions: string;
}

export const medicalReports: MedicalReport[] = [
  {
    id: "r1",
    visitId: "2031",
    fileNumber: "EN-9824",
    patient: "أحمد محمد",
    visitDate: "2026-11-16",
    diagnosis: "التهاب قصبات حاد",
    status: "approved",
    alert:
      "حساسية مسجّلة للبنسلين؛ يجب أن يراجع الطبيب الأموكسيسيلين الوارد في التقرير قبل استخدامه. المحتوى توضيحي وليس وصفة للاستخدام.",
    diagnosisDetails: "التهاب قصبات حاد (Acute Bronchitis) مع احتقان في الحلق وسعال جاف مستمر.",
    symptoms: ["سعال جاف مستمر منذ 3 أيام.", "ارتفاع طفيف في درجة الحرارة (38.2).", "ألم في الصدر عند السعال المفرط."],
    medications: ["أموكسيسيلين 500 ملغ", "حبة كل 8 ساعات - 5 أيام", "شراب بروسبان (للسعال)", "ملعقة كبيرة 3 مرات يومياً"],
    instructions: "الراحة التامة في السرير لمدة يومين، وتناول السوائل الدافئة بكثرة. مراجعة العيادة في حال استمرار الحرارة.",
  },
  {
    id: "r2",
    visitId: "2043",
    fileNumber: "EN-9811",
    patient: "ريم خالد",
    visitDate: "2026-11-15",
    diagnosis: "فقر دم بسيط",
    status: "review",
    alert: null,
    diagnosisDetails: "فقر دم بسيط بحسب الفحص السريري، بانتظار نتائج التحاليل.",
    symptoms: ["إرهاق وتعب عام منذ أسبوعين.", "شحوب في الوجه."],
    medications: ["حديد 100 ملغ", "حبة يوميًا بعد الغداء - 30 يومًا"],
    instructions: "تناول الأغذية الغنية بالحديد، وإعادة تحليل الدم بعد شهر.",
  },
];