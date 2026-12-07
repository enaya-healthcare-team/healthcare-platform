
import { useState } from "react";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Box,
  Typography,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";


const questions = [
  {
    question: "كيف أحجز زيارة منزلية؟",
    answer:
      "اختر الاختصاص والطبيب، وحدد عنوانك والموعد المناسب، ثم راجع تفاصيل الزيارة وأكد الحجز. يمكنك متابعة حالة الطلب من حسابك.",
  },
  {
    question: "ما طرق الدفع المتاحة؟",
    answer:
      "تظهر طرق الدفع الإلكتروني المتاحة والتكلفة النهائية قبل تأكيد الحجز. بعد نجاح الدفع، تجد الإيصال في صفحة الحجوزات والمدفوعات.",
  },
  {
    question: "هل يمكنني إلغاء الزيارة؟",
    answer:
      "نعم، يمكنك طلب الإلغاء من تفاصيل الحجز. راجع سياسة الإلغاء وأي رسوم أو مبلغ مسترد يظهر لك قبل تأكيد الإلغاء.",
  },
  {
    question: "هل عناية مناسبة للحالات الطارئة؟",
    answer:
      "الزيارة المنزلية ليست بديلاً عن الطوارئ. عند وجود ألم صدر شديد أو صعوبة تنفس أو فقدان وعي، اتصل بالإسعاف على 997 فوراً.",
  },
];


function FAQSection() {
  const [expanded, setExpanded] = useState<number | false>(0);

  const handleChange =
    (panel: number) =>
    (_event: React.SyntheticEvent, isExpanded: boolean) => {
      setExpanded(isExpanded ? panel : false);
    };

  return (
    <Box
      component="section"
      id="faq"
      sx={{
        maxWidth: "1440px",
        mx: "auto",
        px: { xs: 2, md: 4 },
        pb: 3,
      }}
    >
      <Box
        sx={{
          bgcolor: "#FFFFFF",
          borderRadius: "12px",
          p: { xs: 2, md: 3 },
        }}
      >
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
          أسئلتك، إجابات واضحة
        </Typography>

        <Typography
          sx={{
            color: "#3D5A52",
            fontSize: "13px",
            textAlign: "start",
            mb: 3,
          }}
        >
          كل ما تحتاج معرفته قبل زيارتك المنزلية. اضغط على السؤال لعرض الإجابة.
        </Typography>

        <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
          {questions.map((item, index) => (
            <Accordion
              key={item.question}
              expanded={expanded === index}
              onChange={handleChange(index)}
              disableGutters
              elevation={0}
              sx={{
                border: "1px solid #D5E2DE",
                borderRadius: "12px !important",
                bgcolor:
                  expanded === index ? "#EBF3F1" : "#FFFFFF",
                "&::before": { display: "none" },
                overflow: "hidden",
              }}
            >
              <AccordionSummary
                expandIcon={
                  expanded === index ? (
                    <RemoveIcon sx={{ fontSize: 18 }} />
                  ) : (
                    <AddIcon sx={{ fontSize: 18 }} />
                  )
                }
                sx={{
                  minHeight: "48px",
                  "& .MuiAccordionSummary-content": {
                    my: 1.5,
                  },
                }}
              >
                <Typography
                  sx={{
                    fontSize: "14px",
                    fontWeight: 700,
                    color: "#0F241E",
                  }}
                >
                  {item.question}
                </Typography>
              </AccordionSummary>

              <AccordionDetails sx={{ pt: 0, pb: 2 }}>
                <Typography
                  sx={{
                    color: "#3D5A52",
                    fontSize: "12px",
                    lineHeight: 1.8,
                    textAlign: "start",
                  }}
                >
                  {item.answer}
                </Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

export default FAQSection;
