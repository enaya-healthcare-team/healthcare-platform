import { z } from "zod";

// Professional license number, e.g. MD-2026-0841
const licenseNumber = z
  .string()
  .trim()
  .min(1, "رقم الترخيص مطلوب.")
  .regex(/^[A-Za-z0-9-]{5,20}$/, "أدخل رقم الترخيص كما هو في الوثيقة، مثل MD-2026-0841.");

// Doctor verification: professional data (page 46)
export const doctorProfileSchema = z.object({
  specialty: z.string().min(1, "اختر الاختصاص الطبي."),
  licenseNumber,
});

// Documents update request (page 47)
export const documentUpdateSchema = z.object({ licenseNumber });

export type DoctorProfileForm = z.infer<typeof doctorProfileSchema>;
export type DocumentUpdateForm = z.infer<typeof documentUpdateSchema>;

// TODO: replace this list with the real specialties from the API
export const SPECIALTIES = [
  "طب الأسرة",
  "طب الأطفال",
  "الباطنية",
  "الأمراض الجلدية",
  "طب العظام",
  "أمراض القلب",
];

// ---- Availability schedule (page 49) ----
export const WEEK_DAYS = [
  { value: "sat", label: "السبت" },
  { value: "sun", label: "الأحد" },
  { value: "mon", label: "الإثنين" },
  { value: "tue", label: "الثلاثاء" },
  { value: "wed", label: "الأربعاء" },
  { value: "thu", label: "الخميس" },
  { value: "fri", label: "الجمعة" },
] as const;

export const MIN_SLOT_MINUTES = 15;
export const MAX_SLOT_MINUTES = 120;

export const timeToMinutes = (time: string) => {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
};

const time = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "أدخل وقتًا صحيحًا.");

export const availabilitySchema = z
  .object({
    days: z.array(z.enum(["sat", "sun", "mon", "tue", "wed", "thu", "fri"])).min(1, "اختر يوم دوام واحدًا على الأقل."),
    start: time,
    end: time,
    slotMinutes: z
      .number({ error: "أدخل مدة الموعد بالدقائق." })
      .int("أدخل رقمًا صحيحًا.")
      .min(MIN_SLOT_MINUTES, `أقل مدة ${MIN_SLOT_MINUTES} دقيقة.`)
      .max(MAX_SLOT_MINUTES, `أكثر مدة ${MAX_SLOT_MINUTES} دقيقة.`),
    timeOff: z.string().optional(), // yyyy-mm-dd, optional
  })
  .superRefine((value, ctx) => {
    if (!/^\d\d:\d\d$/.test(value.start) || !/^\d\d:\d\d$/.test(value.end)) return;
    const span = timeToMinutes(value.end) - timeToMinutes(value.start);
    if (span <= 0) {
      ctx.addIssue({ code: "custom", path: ["end"], message: "يجب أن تكون النهاية بعد البداية." });
    } else if (span < value.slotMinutes) {
      ctx.addIssue({ code: "custom", path: ["slotMinutes"], message: "مدة الموعد أطول من ساعات الدوام." });
    }
  });

export type AvailabilityForm = z.infer<typeof availabilitySchema>;


// ---- Wallet transfer request (page 60) ----
// A factory because the upper limit is the doctor's available balance.
export const makeTransferSchema = (balance: number) =>
  z.object({
    amount: z
      .number({ error: "أدخل مبلغ التحويل." })
      .gt(0, "يجب أن يكون المبلغ أكبر من صفر.")
      .max(balance, "المبلغ يتجاوز الرصيد المتاح."),
    accountId: z.string().min(1, "اختر الحساب البنكي."),
  });

export type TransferForm = z.infer<ReturnType<typeof makeTransferSchema>>;