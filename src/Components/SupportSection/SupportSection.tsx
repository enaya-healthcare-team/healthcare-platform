import { useState, type FormEvent } from "react";
import { Box, Button, TextField, Typography } from "@mui/material";

function SupportSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // النموذج تجريبي لحين ربطه مع Backend
    if (!name.trim() || !email.trim() || !message.trim()) {
      return;
    }

    // لا نرسل أو نخزن بيانات فعلية حالياً
  };

  const fieldStyle = {
    "& .MuiOutlinedInput-root": {
      backgroundColor: "#EBF3F1",
      borderRadius: "12px",
      fontSize: "14px",
      "& fieldset": {
        borderColor: "#D5E2DE",
      },
      "&:hover fieldset": {
        borderColor: "#006C4E",
      },
      "&.Mui-focused fieldset": {
        borderColor: "#006C4E",
      },
    },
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
          backgroundColor: "#FFFFFF",
          borderRadius: "16px",
          p: { xs: 2, md: 3 },
        }}
      >
        {/* العنوان والوصف */}
        <Typography
          component="h2"
          sx={{
            color: "#0F241E",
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
            color: "#3D5A52",
            fontSize: "13px",
            textAlign: "start",
            mb: 3,
          }}
        >
          نحن هنا لمساعدتك في الحجز واستخدام عناية. أرسل رسالتك وسنتواصل معك عبر
          البريد.
        </Typography>

        {/* توزيع النموذج والمعلومات */}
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
          {/* نموذج التواصل */}
          <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{
              minWidth: 0,
            }}
          >
            {/* البريد والاسم */}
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
              {/* البريد الإلكتروني */}
              <Box>
                <Typography
                  sx={{
                    color: "#0F241E",
                    fontSize: "13px",
                    fontWeight: 600,
                    textAlign: "start",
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
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  sx={fieldStyle}
                  slotProps={{
                    htmlInput: {
                      dir: "ltr",
                    },
                  }}
                />

                <Typography
                  sx={{
                    color: "#3D5A52",
                    fontSize: "11px",
                    textAlign: "start",
                    mt: 0.5,
                  }}
                >
                  سنرسل الرد إلى هذا البريد.
                </Typography>
              </Box>

              {/* الاسم الكامل */}
              <Box>
                <Typography
                  sx={{
                    color: "#0F241E",
                    fontSize: "13px",
                    fontWeight: 600,
                    textAlign: "start",
                    mb: 1,
                  }}
                >
                  الاسم الكامل
                </Typography>

                <TextField
                  fullWidth
                  required
                  placeholder="اكتب اسمك"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  sx={fieldStyle}
                />

                <Typography
                  sx={{
                    color: "#3D5A52",
                    fontSize: "11px",
                    textAlign: "start",
                    mt: 0.5,
                  }}
                >
                  الاسم الذي تفضل أن نناديك به.
                </Typography>
              </Box>
            </Box>

            {/* نص الرسالة */}
            <Typography
              sx={{
                color: "#0F241E",
                fontSize: "13px",
                fontWeight: 700,
                textAlign: "start",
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
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              sx={fieldStyle}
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
                  backgroundColor: "#006C4E",
                  color: "#FFFFFF",
                  borderRadius: "10px",
                  minWidth: "155px",
                  py: 1.5,
                  fontSize: "13px",
                  fontWeight: 700,
                  "&:hover": {
                    backgroundColor: "#075540",
                  },
                }}
              >
                إرسال الرسالة
              </Button>
            </Box>

            {/* ملاحظة الموافقة */}
            <Typography
              sx={{
                color: "#3D5A52",
                fontSize: "11px",
                textAlign: "start",
                mt: 2,
              }}
            >
              بإرسال الرسالة، توافق على استخدام بياناتك للرد على استفسارك.
            </Typography>
          </Box>

          {/* كارد معلومات الدعم */}
          <Box
            sx={{
              backgroundColor: "#EBF3F1",
              borderRadius: "16px",
              p: 3,
              textAlign: "start",
            }}
          >
            <Typography
              sx={{
                color: "#0F241E",
                fontSize: "18px",
                fontWeight: 700,
                mb: 2,
              }}
            >
              يسعدنا سماعك
            </Typography>

            <Typography
              sx={{
                color: "#3D5A52",
                fontSize: "13px",
                mb: 1,
              }}
            >
              البريد الإلكتروني للدعم
            </Typography>

            <Typography
              sx={{
                color: "#006C4E",
                fontSize: "15px",
                fontWeight: 700,
                mb: 2,
                overflowWrap: "anywhere",
              }}
            >
              support@enaya.sa
            </Typography>

            <Typography
              sx={{
                color: "#3D5A52",
                fontSize: "13px",
                mb: 1,
              }}
            >
              أوقات عمل الدعم
            </Typography>

            <Typography
              sx={{
                color: "#0F241E",
                fontSize: "13px",
                mb: 2,
              }}
            >
              يومياً 8:00 ص - 11:00 م
            </Typography>

            <Typography
              sx={{
                color: "#3D5A52",
                fontSize: "12px",
                lineHeight: 1.8,
              }}
            >
              للطوارئ الطبية، اتصل بالإسعاف على 997. نموذج الدعم ليس مخصصاً
              للحالات الطارئة.
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default SupportSection;
