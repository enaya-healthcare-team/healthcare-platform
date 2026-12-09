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