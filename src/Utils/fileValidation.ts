import { documentFileSchema } from "./schemas";

export const ACCEPT_ATTRIBUTE = ".pdf,.jpg,.jpeg,.png";

// Returns an error message, or null if the file is valid.
export function validateDocument(file: File): string | null {
  const result = documentFileSchema.safeParse(file);
  return result.success ? null : result.error.issues[0].message;
}

export function formatFileSize(bytes: number): string {
  const mb = bytes / (1024 * 1024);
  return mb >= 1 ? `${mb.toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;
}
