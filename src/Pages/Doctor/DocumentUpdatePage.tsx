import { useRef, useState } from "react";
import type { ChangeEvent } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Alert, Box, Button, Chip, TextField, Typography } from "@mui/material";
import { useNavigate } from "react-router";
import { documentUpdateSchema } from "../../Utils/doctorSchemas";
import type { DocumentUpdateForm } from "../../Utils/doctorSchemas";
import { ACCEPT_ATTRIBUTE, formatFileSize, validateDocument } from "../../Utils/fileValidation";

const secondaryButtonSx = {
  bgcolor: "primary.light",
  color: "primary.main",
  boxShadow: "none",
  "&:hover": { bgcolor: "#d3e3dc", boxShadow: "none" },
} as const;

function DocumentUpdatePage() {
  const navigate = useNavigate();
  const fileInput = useRef<HTMLInputElement>(null);
  const [fileInfo, setFileInfo] = useState("");
  const [fileError, setFileError] = useState("");
  const [draftSaved, setDraftSaved] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<DocumentUpdateForm>({
    resolver: zodResolver(documentUpdateSchema),
    // TODO: replace this mock value with the doctor's saved license number
    defaultValues: { licenseNumber: "MD-2026-0841" },
    mode: "onTouched",
  });

  const handleFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const message = validateDocument(file);
    if (message) {
      setFileError(message);
      setFileInfo("");
    } else {
      setFileError("");
      // TODO: upload the replacement license file to the server here
      setFileInfo(`${file.name} · ${formatFileSize(file.size)}`);
    }
    e.target.value = ""; // Allows picking the same file again
  };

  const onSubmit = async () => {
    // TODO: replace this fake delay with the real resubmit API call
    await new Promise((r) => setTimeout(r, 800));
    navigate("/doctor/verification");
  };

  const saveDraft = () => {
    // TODO: save the draft through the API
    setDraftSaved(true);
  };

  return (
    <Box>
      <Typography variant="h5" component="h1" sx={{ fontWeight: 700, mb: 0.5 }}>
        مطلوب تحديث المستندات
      </Typography>
      <Typography sx={{ color: "text.secondary", mb: 3 }}>
        لا يمكنك استقبال زيارات قبل اكتمال التحقق.
      </Typography>

      <Box
        component="form"
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        sx={{
          p: 3,
          borderRadius: 4,
          bgcolor: "background.paper",
          border: "1px solid",
          borderColor: "divider",
        }}
      >
        <Typography variant="h6" component="h2" sx={{ fontWeight: 700, mb: 2 }}>
          مطلوب تحديث المستندات
        </Typography>

        <Chip
          label="طلب تحقق يحتاج استكمالًا"
          size="small"
          sx={{ width: "100%", mb: 2.5, bgcolor: "#FDE9D3", color: "#9A4A00", fontWeight: 500 }}
        />

        {/* TODO: show the real rejection reason sent by the admin */}
        <Typography sx={{ fontWeight: 700, mb: 3 }}>
          سبب المراجعة: صورة الترخيص غير واضحة. ارفع نسخة كاملة وسارية.
        </Typography>

        <Controller
          name="licenseNumber"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              fullWidth
              label="رقم الترخيص *"
              placeholder="MD-2026-0841"
              error={!!errors.licenseNumber}
              helperText={errors.licenseNumber?.message || "طابق الرقم مع الوثيقة المرفوعة."}
              slotProps={{ htmlInput: { dir: "ltr", style: { textAlign: "right" } } }}
              sx={{ mb: 2.5 }}
            />
          )}
        />

        <Typography variant="body2" sx={{ color: "text.secondary", mb: 2 }}>
          المرفقات: PDF / JPG / PNG · 10 ميغابايت كحد أقصى لكل ملف.
        </Typography>

        {(fileInfo || fileError) && (
          <Typography
            variant="body2"
            sx={{ mb: 2, color: fileError ? "error.main" : "primary.main", fontWeight: 500 }}
          >
            {fileError || `تم اختيار الملف: ${fileInfo}`}
          </Typography>
        )}

        {draftSaved && (
          <Alert severity="success" sx={{ mb: 2 }}>
            تم حفظ مسودة التحقق.
          </Alert>
        )}

        <input
          ref={fileInput}
          type="file"
          accept={ACCEPT_ATTRIBUTE}
          hidden
          onChange={handleFile}
          aria-label="استبدال مستند الترخيص"
        />

        <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
          <Button
            type="button"
            variant="contained"
            size="large"
            onClick={() => fileInput.current?.click()}
            sx={secondaryButtonSx}
          >
            استبدال مستند الترخيص
          </Button>
          <Button type="submit" variant="contained" size="large" disabled={isSubmitting}>
            {isSubmitting ? "جارٍ الإرسال..." : "إعادة إرسال طلب التحقق"}
          </Button>
          <Button
            type="button"
            variant="contained"
            size="large"
            onClick={saveDraft}
            sx={secondaryButtonSx}
          >
            حفظ مسودة التحقق
          </Button>
        </Box>
      </Box>
    </Box>
  );
}

export default DocumentUpdatePage;