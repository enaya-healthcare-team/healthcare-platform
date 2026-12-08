import { Box, Typography } from "@mui/material";
import VerificationSteps from "../../Components/Doctor/VerificationSteps";
import DocumentRow from "../../Components/Doctor/DocumentRow";

const DOCUMENTS: { title: string; fileType: string; size: string }[] = [
  { title: "الهوية الوطنية", fileType: "PDF", size: "1.2 MB" },
  { title: "شهادة التخصص الطبي", fileType: "PNG", size: "640 KB" },
  { title: "ترخيص مزاولة المهنة", fileType: "JPG", size: "820 KB" },
];

function VerificationPage() {
  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
        الوثائق والتحقق
      </Typography>
      <Typography sx={{ color: "text.secondary", mb: 3 }}>
        راجع مستنداتك لتفعيل حسابك الطبي.
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "2fr 1fr" },
          gap: 3,
          alignItems: "start",
        }}
      >
        {/* Right (wide) column: required documents */}
        <Box
          sx={{
            p: 3,
            borderRadius: 4,
            bgcolor: "background.paper",
            border: "1px solid",
            borderColor: "divider",
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
            المستندات المطلوبة
          </Typography>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
            {DOCUMENTS.map((doc) => (
              <DocumentRow
                key={doc.title}
                title={doc.title}
                fileType={doc.fileType}
                size={doc.size}
              />
            ))}
          </Box>
        </Box>

        {/* Left (narrow) column: verification steps */}
        <VerificationSteps />
      </Box>
    </Box>
  );
}

export default VerificationPage;
