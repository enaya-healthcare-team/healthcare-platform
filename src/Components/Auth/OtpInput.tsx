import { useRef } from "react";
import type { ClipboardEvent, KeyboardEvent } from "react";
import { Box, TextField } from "@mui/material";

const LENGTH = 6;

// Convert Arabic-Indic digits to Western digits and strip non-digits
const toDigits = (text: string) =>
  text
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)))
    .replace(/\D/g, "");

type Props = {
  value: string[];
  onChange: (value: string[]) => void;
  error?: boolean;
};

function OtpInput({ value, onChange, error }: Props) {
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  const focusBox = (i: number) =>
    inputs.current[Math.max(0, Math.min(i, LENGTH - 1))]?.focus();

  const fill = (start: number, digits: string) => {
    const next = [...value];
    const chars = digits.slice(0, LENGTH - start).split("");
    chars.forEach((c, i) => (next[start + i] = c));
    onChange(next);
    focusBox(start + chars.length);
  };

  const handleChange = (i: number, raw: string) => {
    let digits = toDigits(raw);
    if (!digits) {
      if (raw === "") {
        const next = [...value];
        next[i] = "";
        onChange(next);
      }
      return;
    }
    // The box was already filled and the user typed a new digit
    if (value[i] && digits.length === 2) {
      digits = digits.replace(value[i], "");
    }
    fill(i, digits);
  };

  const handleKeyDown = (i: number, e: KeyboardEvent) => {
    if (e.key === "Backspace" && !value[i] && i > 0) {
      e.preventDefault();
      const next = [...value];
      next[i - 1] = "";
      onChange(next);
      focusBox(i - 1);
    }
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      focusBox(i - 1);
    }
    if (e.key === "ArrowRight") {
      e.preventDefault();
      focusBox(i + 1);
    }
  };

  const handlePaste = (i: number, e: ClipboardEvent) => {
    e.preventDefault();
    const digits = toDigits(e.clipboardData.getData("text"));
    if (digits) fill(digits.length >= LENGTH ? 0 : i, digits);
  };

  return (
    <Box
      dir="ltr"
      role="group"
      aria-label="رمز التحقق"
      sx={{ display: "flex", gap: 1, justifyContent: "center" }}
    >
      {value.map((digit, i) => (
        <TextField
          key={i}
          value={digit}
          error={error}
          autoFocus={i === 0}
          inputRef={(el: HTMLInputElement | null) => {
            inputs.current[i] = el;
          }}
          onChange={(e) => handleChange(i, e.target.value)}
          onKeyDown={(e) => handleKeyDown(i, e)}
          onPaste={(e) => handlePaste(i, e)}
          onFocus={(e) => e.target.select()}
          slotProps={{
            htmlInput: {
              inputMode: "numeric",
              autoComplete: i === 0 ? "one-time-code" : "off",
              "aria-label": `الرقم ${i + 1}`,
              style: { textAlign: "center", fontSize: 20, padding: "12px 0" },
            },
          }}
          sx={{ width: 48 }}
        />
      ))}
    </Box>
  );
}

export default OtpInput;