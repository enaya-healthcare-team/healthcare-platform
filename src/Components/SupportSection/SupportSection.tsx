import { useState, type FormEvent } from "react";
import { Box, Button, TextField, Typography } from "@mui/material";
import SupportInfoCard from "./SupportInfoCard";

const colors = {
  primary: "#006C4E",
  primaryHover: "#075540",
  title: "#0F241E",
  text: "#3D5A52",
  light: "#EBF3F1",
  border: "#D5E2DE",
  white: "#FFFFFF",
};

const inputStyles = {
  "& .MuiOutlinedInput-root": {
    bgcolor: colors.light,
    borderRadius: "12px",
    fontSize: "14px",
    "& fieldset": {
      borderColor: colors.border,
    },
    "&:hover fieldset": {
      borderColor: colors.primary,
    },
    "&.Mui-focused fieldset": {
      borderColor: colors.primary,
    },
  },
};

const helperTextStyles = {
  color: colors.text,
  fontSize: "11px",
  mt: 0.5,
  textAlign: "start",
} as const;

function SupportSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [showNotice, setShowNotice] = useState(false);

  const handleChange = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    setShowNotice(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // النموذج تجريبي حالياً ولا يرسل البيانات
    setShowNotice(true);
  };

  return (
    <Box
      component="section"
      id="support"
      sx={{
        maxWidth: "1440px",
        mx: "auto",
        px: { xs: 2, md: 4 },
        pb: 3,
      }}
    >
      <Box
        sx={{
          bgcolor: colors.white,
          borderRadius: "16px",
          p: { xs: 2, md: 3 },
        }}
      >
        {/* عنوان القسم */}
        <Typography
          component="h2"
          sx={{
            color: colors.title,
            fontSize: { xs: "20px", md: "24px" },
            fontWeight: 700,
            textAlign: "start",
            mb: 1,
          }}
        >
          تواصل مع الدعم
        </Typography>

        <Typography
          sx={{
            color: colors.text,
            fontSize: "13px",
            textAlign: "start",
            mb: 3,
          }}
        >
          نحن هنا لمساعدتك في الحجز واستخدام عناية. أرسل رسالتك وسنتواصل معك عبر
          البريد.
        </Typography>

        {/* النموذج على اليمين والكارد على اليسار */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "minmax(0, 2.1fr) minmax(0, 1fr)",
            },
            gap: 3,
            alignItems: "start",
            direction: "ltr",
          }}
        >
          <Box
            component="form"
            dir="rtl"
            onSubmit={handleSubmit}
            sx={{ minWidth: 0 }}
          >
            {/* حقول البريد والاسم */}
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(2, minmax(0, 1fr))",
                },
                gap: 2,
                mb: 2,
              }}
            >
              <Box>
                <Typography
                  sx={{
                    color: colors.title,
                    fontSize: "13px",
                    fontWeight: 600,
                    mb: 1,
                  }}
                >
                  البريد الإلكتروني
                </Typography>

                <TextField
                  fullWidth
                  required
                  type="email"
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  sx={inputStyles}
                  slotProps={{
                    htmlInput: { dir: "ltr" },
                  }}
                />

                <Typography sx={helperTextStyles}>
                  سنرسل الرد إلى هذا البريد.
                </Typography>
              </Box>

              <Box>
                <Typography
                  sx={{
                    color: colors.title,
                    fontSize: "13px",
                    fontWeight: 600,
                    mb: 1,
                  }}
                >
                  الاسم الكامل
                </Typography>

                <TextField
                  fullWidth
                  required
                  placeholder="اكتب اسمك"
                  value={formData.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  sx={inputStyles}
                />

                <Typography sx={helperTextStyles}>
                  الاسم الذي تفضل أن نناديك به.
                </Typography>
              </Box>
            </Box>

            {/* حقل الرسالة */}
            <Typography
              sx={{
                color: colors.title,
                fontSize: "13px",
                fontWeight: 700,
                mb: 1,
              }}
            >
              نص الرسالة
            </Typography>

            <TextField
              fullWidth
              required
              multiline
              rows={4}
              placeholder="كيف يمكننا مساعدتك؟"
              value={formData.message}
              onChange={(e) => handleChange("message", e.target.value)}
              sx={inputStyles}
            />

            {/* زر الإرسال */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "flex-end",
                mt: 1.5,
              }}
            >
              <Button
                type="submit"
                variant="contained"
                disableElevation
                sx={{
                  bgcolor: colors.primary,
                  color: colors.white,
                  borderRadius: "10px",
                  minWidth: "155px",
                  py: 1.5,
                  fontSize: "13px",
                  fontWeight: 700,
                  "&:hover": {
                    bgcolor: colors.primaryHover,
                  },
                }}
              >
                إرسال الرسالة
              </Button>
            </Box>

            {showNotice && (
              <Typography
                role="status"
                sx={{
                  color: colors.primary,
                  fontSize: "12px",
                  mt: 1,
                }}
              >
                النموذج تجريبي حالياً، ولم يتم إرسال الرسالة.
              </Typography>
            )}

            {/* ملاحظة الخصوصية */}
            <Typography
              sx={{
                color: colors.text,
                fontSize: "11px",
                mt: 2,
              }}
            >
              بإرسال الرسالة، توافق على استخدام بياناتك للرد على استفسارك.
            </Typography>
          </Box>

          {/* الكارد الأخضر المستقل */}
          <SupportInfoCard />
        </Box>
      </Box>
    </Box>
  );
}

export default SupportSection;
