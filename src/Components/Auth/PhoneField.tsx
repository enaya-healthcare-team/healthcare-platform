import { useState } from "react";
import type { ChangeEvent, ReactNode } from "react";
import { Box, InputAdornment, MenuItem, Select, TextField } from "@mui/material";
import type { TextFieldProps } from "@mui/material";
import syFlag from "../../assets/Flags/sy.svg";
import saFlag from "../../assets/Flags/sa.svg";

// Supported country codes (Syria is the default)
type Country = {
  dial: string;
  name: string;
  flag: string;
  example: string;
  rule: string;
};

const COUNTRIES: Country[] = [
  {
    dial: "+963",
    name: "سوريا",
    flag: syFlag,
    example: "944 567 890",
    rule: "9 أرقام تبدأ بـ 9",
  },
  {
    dial: "+966",
    name: "السعودية",
    flag: saFlag,
    example: "50 123 4567",
    rule: "9 أرقام تبدأ بـ 5",
  },
];

const ARABIC_INDIC_DIGITS = /[\u0660-\u0669\u06F0-\u06F9]/g;

// Convert Arabic-Indic digits (٠-٩ and ۰-۹) to Western digits
function toWesternDigits(value: string): string {
  return value.replace(ARABIC_INDIC_DIGITS, (digit) => {
    const code = digit.charCodeAt(0);
    return String(code <= 0x0669 ? code - 0x0660 : code - 0x06f0);
  });
}

// Keep digits and spaces, dropping everything else and a leading 0
function normalizeLocal(value: string): string {
  return toWesternDigits(value)
    .replace(/[^\d\s]/g, "")
    .replace(/^\s+/, "")
    .replace(/^0+/, "");
}

// Split the single form value (e.g. "+963944567890") into country + local digits
function splitValue(value: string): { country: Country; local: string } {
  const country =
    COUNTRIES.find((c) => value.startsWith(c.dial)) ?? COUNTRIES[0];
  const local = value.startsWith(country.dial)
    ? value.slice(country.dial.length)
    : value.replace(/\D/g, "");
  return { country, local };
}

// Wrap the Latin/number example so it renders left-to-right inside RTL text
function renderBidi(text: string, ltr: string): ReactNode {
  const index = text.indexOf(ltr);
  if (index === -1) return text;
  return (
    <>
      {text.slice(0, index)}
      <bdi dir="ltr">{ltr}</bdi>
      {text.slice(index + ltr.length)}
    </>
  );
}

function CountryFlag({ src }: { src: string }) {
  return (
    <Box
      component="img"
      src={src}
      alt=""
      sx={{
        width: 22,
        height: "auto",
        display: "block",
        border: "1px solid",
        borderColor: "divider",
        borderRadius: "2px",
      }}
    />
  );
}

type PhoneFieldProps = {
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  name?: string;
  label?: string;
  error?: boolean;
  helperText?: ReactNode;
  size?: TextFieldProps["size"];
  fullWidth?: boolean;
  sx?: TextFieldProps["sx"];
};

// Phone input with a country-code selector; the value is stored as one string
function PhoneField({
  value,
  onChange,
  onBlur,
  name,
  label = "رقم الهاتف *",
  error,
  helperText,
  size = "small",
  fullWidth,
  sx,
}: PhoneFieldProps) {
  const { country, local: storedLocal } = splitValue(value);
  const [local, setLocal] = useState(storedLocal);

  const handleLocalChange = (event: ChangeEvent<HTMLInputElement>) => {
    const display = normalizeLocal(event.target.value);
    setLocal(display);
    onChange(country.dial + display.replace(/\D/g, ""));
  };

  const handleCountryChange = (dial: string) => {
    const next = COUNTRIES.find((c) => c.dial === dial) ?? COUNTRIES[0];
    const digits = local.replace(/\D/g, "");
    setLocal(digits);
    onChange(next.dial + digits);
  };

  const exampleLtr = `${country.dial} ${country.example}`;
  const message = helperText ?? `أدخل ${country.rule}، مثل ${exampleLtr}.`;

  return (
    <TextField
      name={name}
      value={local}
      onChange={handleLocalChange}
      onBlur={onBlur}
      label={label}
      error={error}
      helperText={
        typeof message === "string" ? renderBidi(message, exampleLtr) : message
      }
      placeholder={country.example}
      size={size}
      fullWidth={fullWidth}
      sx={sx}
      autoComplete="tel"
      slotProps={{
        input: {
          // Keep the code and the number left-to-right inside the RTL layout
          dir: "ltr",
          startAdornment: (
            // The RTL plugin flips left/right, so ml here becomes margin-right
            <InputAdornment position="start" sx={{ ml: 1, mr: 0 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  py: 0.5,
                  px: 1,
                  cursor: "pointer",
                  // Flipped by the RTL plugin: becomes border-right
                  borderLeft: "1px solid",
                  borderColor: "divider",
                  "&:has(.Mui-focusVisible)": {
                    outline: "2px solid",
                    outlineColor: "primary.main",
                    outlineOffset: "2px",
                  },
                }}
              >
                <Select
                  variant="standard"
                  disableUnderline
                  value={country.dial}
                  onChange={(event) => handleCountryChange(event.target.value)}
                  renderValue={(dial) => {
                    const selected =
                      COUNTRIES.find((c) => c.dial === dial) ?? COUNTRIES[0];
                    return (
                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 0.5 }}
                      >
                        <CountryFlag src={selected.flag} />
                        <span>{selected.dial}</span>
                      </Box>
                    );
                  }}
                  aria-label="تغيير رمز الدولة"
                  sx={{
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    backgroundColor: "transparent",
                    "& .MuiSelect-select.MuiSelect-select": {
                      padding: 0,
                      minWidth: 0,
                      backgroundColor: "transparent",
                    },
                    "& .MuiSelect-icon": {
                      position: "static",
                      order: -1,
                      fontSize: 18,
                      width: 18,
                      height: 18,
                      color: "text.disabled",
                      // Flipped by the RTL plugin: becomes margin-right
                      ml: 0.5,
                    },
                  }}
                >
                  {COUNTRIES.map((c) => (
                    <MenuItem key={c.dial} value={c.dial} aria-label={c.name}>
                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 1 }}
                      >
                        <CountryFlag src={c.flag} />
                        <span>{c.dial}</span>
                      </Box>
                    </MenuItem>
                  ))}
                </Select>
              </Box>
            </InputAdornment>
          ),
        },
      }}
    />
  );
}

export default PhoneField;