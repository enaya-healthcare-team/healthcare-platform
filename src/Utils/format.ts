// Converts Western digits to Arabic-Indic digits for display
export const toArabic = (value: number | string) =>
  String(value).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);