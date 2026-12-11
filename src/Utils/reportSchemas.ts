import { z } from "zod";

const REQUIRED_CLINICAL = "أكمل هذا الحقل قبل اعتماد التقرير.";

// Accept "37.5" or "37,5" and return a number (NaN when invalid)
const parseDecimal = (value: string) => Number(value.trim().replace(",", "."));

const medicationSchema = z
  .object({ name: z.string().trim(), dosage: z.string().trim() })
  .superRefine((row, ctx) => {
    // A row is either empty or complete
    if (row.name && !row.dosage) {
      ctx.addIssue({ code: "custom", path: ["dosage"], message: "أدخل الجرعة والمدة لهذا الدواء." });
    }
    if (row.dosage && !row.name) {
      ctx.addIssue({ code: "custom", path: ["name"], message: "أدخل اسم الدواء وتركيزه." });
    }
  });

// Medical report form (design pages 55-56)
export const reportSchema = z.object({
  temperature: z
    .string()
    .trim()
    .min(1, "أدخل درجة الحرارة.")
    .refine((v) => {
      const n = parseDecimal(v);
      return !Number.isNaN(n) && n >= 34 && n <= 42;
    }, "أدخل قيمة بين 34 و42 درجة مئوية."),
  bloodPressure: z
    .string()
    .trim()
    .min(1, "أدخل ضغط الدم.")
    .regex(/^\d{2,3}\s*\/\s*\d{2,3}$/, "اكتب الضغط بالشكل 128 / 82."),
  pulse: z
    .string()
    .trim()
    .min(1, "أدخل النبض.")
    .refine((v) => /^\d{2,3}$/.test(v) && Number(v) >= 30 && Number(v) <= 220, "أدخل نبضًا بين 30 و220 في الدقيقة."),
  diagnosis: z.string().trim().min(3, "أدخل التشخيص المعتمد بعد فحص المريض."),
  medications: z.array(medicationSchema),
  instructions: z.string().trim().min(3, REQUIRED_CLINICAL),
  followUpDate: z.string().min(1, "اختر موعد المتابعة."),
  followUpTime: z.string().min(1, "اختر وقت المراجعة."),
});

export type ReportForm = z.infer<typeof reportSchema>;

export const emptyReport: ReportForm = {
  temperature: "",
  bloodPressure: "",
  pulse: "",
  diagnosis: "",
  medications: [{ name: "", dosage: "" }],
  instructions: "",
  followUpDate: "",
  followUpTime: "",
};