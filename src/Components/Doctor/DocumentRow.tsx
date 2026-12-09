import { useRef, useState } from "react";
import type { ChangeEvent } from "react";
import { Box, Button, Typography } from "@mui/material";
import { ACCEPT_ATTRIBUTE, formatFileSize, validateDocument } from "../../Utils/fileValidation";

interface DocumentRowProps {
  title: string;
  fileType: string;
  size: string;
}

function DocumentRow({ title, fileType, size }: DocumentRowProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [meta, setMeta] = useState(`تم الرفع · ${fileType} · ${size}`);
  const [error, setError] = useState("");

  const handleFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const message = validateDocument(file);
    if (message) {
      setError(message);
    } else {
      setError("");
      // TODO: upload the file to the server here
      setMeta(`تم الرفع · ${file.name} · ${formatFileSize(file.size)}`);
    }
    e.target.value = ""; // Allows picking the same file again
  };

  return (
    <Box sx={{ p: 2.5, borderRadius: 3, bgcolor: "primary.light" }}>
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 2 }}>
        <Typography sx={{ fontWeight: 700, fontSize: 18 }}>{title}</Typography>
        <Box sx={{ display: "flex", gap: 0.5 }}>
          {/* TODO: open the uploaded file once the backend is connected */}
          <Button size="small" type="button">عرض</Button>
          <Button size="small" type="button" onClick={() => inputRef.current?.click()}>
            استبدال
          </Button>
        </Box>
      </Box>
      <Typography variant="body2" sx={{ color: error ? "error.main" : "text.secondary", mt: 1 }}>
        {error || meta}
      </Typography>
      <input
        ref={inputRef}
        type="file"
        accept={ACCEPT_ATTRIBUTE}
        hidden
        onChange={handleFile}
        aria-label={`استبدال ${title}`}
      />
    </Box>
  );
}

export default DocumentRow;