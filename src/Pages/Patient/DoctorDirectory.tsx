import { useState } from "react";
import { Box, Button, MenuItem, TextField, Typography } from "@mui/material";

import PatientLayout from "../../Layouts/PatientLayout";
import DoctorResults from "../../Components/Patient/DoctorResults";
import type { DoctorFilters } from "../../Components/Patient/DoctorResults";
type FilterName =
  | "specialty"
  | "visitTime"
  | "workingHours"
  | "availability"
  | "price"
  | "rating"
  | "visitType";

type Filters = Record<FilterName, string>;

const initialFilters: Filters = {
  specialty: "طب الأسرة",
  visitTime: "اليوم",
  workingHours: "٩:٠٠ - ١٧:٠٠",
  availability: "متاح الآن",
  price: "١٥٠ - ٣٠٠ ر.س",
  rating: "٤ نجوم فأكثر",
  visitType: "زيارة منزلية",
};

const filterFields: {
  label: string;
  name: FilterName;
  options: string[];
  helper: string;
}[] = [
  {
    label: "ساعات العمل",
    name: "workingHours",
    options: ["الكل", "٩:٠٠ - ١٧:٠٠", "صباحاً", "مساءً"],
    helper: "تصفية النتائج حسب ساعات العمل",
  },
  {
    label: "وقت الزيارة",
    name: "visitTime",
    options: ["الكل", "اليوم", "غداً", "هذا الأسبوع"],
    helper: "تصفية النتائج حسب وقت الزيارة",
  },
  {
    label: "الاختصاص",
    name: "specialty",
    options: ["الكل", "طب الأسرة", "طب الأطفال", "طب الباطنة"],
    helper: "تصفية النتائج حسب الاختصاص",
  },
  {
    label: "التقييم",
    name: "rating",
    options: ["الكل", "٤ نجوم فأكثر", "٣ نجوم فأكثر"],
    helper: "تصفية النتائج حسب التقييم",
  },
  {
    label: "السعر",
    name: "price",
    options: ["الكل", "١٥٠ - ٣٠٠ ر.س", "أقل من ١٥٠ ر.س", "أكثر من ٣٠٠ ر.س"],
    helper: "تصفية النتائج حسب السعر",
  },
  {
    label: "التوافر",
    name: "availability",
    options: ["الكل", "متاح الآن"],
    helper: "تصفية النتائج حسب التوافر",
  },
];

function DoctorDirectory() {
  const [search, setSearch] = useState("طب الأسرة");
  const [appliedSearch, setAppliedSearch] = useState("");

  const [appliedFilters, setAppliedFilters] = useState<DoctorFilters | null>(
    null,
  );

  const [filters, setFilters] = useState<Filters>(initialFilters);
  // function to update a specific filter in the filters state
  const updateFilter = (name: FilterName, value: string) => {
    setFilters((previous) => ({
      ...previous,
      [name]: value,
    }));
  };
  // function to handle quick filter buttons, which resets other filters and search

  const handleQuickFilter = (
    name: "visitType" | "specialty" | "visitTime",
    value: string,
  ) => {
    const nextFilters: Filters = {
      specialty: "الكل",
      visitTime: "الكل",
      workingHours: "الكل",
      availability: "الكل",
      price: "الكل",
      rating: "الكل",
      visitType: "الكل",
      [name]: value,
    };

    setSearch("");
    setAppliedSearch("");
    setFilters(nextFilters);
    setAppliedFilters(nextFilters);
  };

  return (
    <PatientLayout>
      <Box
        dir="ltr"
        sx={{
          width: "100%",
          minWidth: 0,
        }}
      >
        {/* عنوان الصفحة */}
        <Box
          dir="rtl"
          sx={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            mb: 3,
          }}
        >
          <Typography
            component="h1"
            sx={{
              color: "#0F241E",
              fontSize: {
                xs: "24px",
                md: "28px",
              },
              fontWeight: 700,
              mb: 1.5,
            }}
          >
            اختر طبيبك
          </Typography>

          <Typography
            sx={{
              color: "#3D5A52",
              fontSize: "13px",
            }}
          >
            قارن الاختصاص والخبرة والوقت والسعر.
          </Typography>
        </Box>

        {/* بطاقة البحث والتصفية */}
        <Box
          dir="rtl"
          sx={{
            width: "100%",
            bgcolor: "#FFFFFF",
            border: "1px solid #D5E2DE",
            borderRadius: "16px",
            p: {
              xs: 2,
              md: 3,
            },
            boxSizing: "border-box",
            mb: 3,
          }}
        >
          {/* عنوان البطاقة */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-start",
              mb: 2,
            }}
          >
            <Typography
              component="h2"
              sx={{
                color: "#0F241E",
                fontSize: "18px",
                fontWeight: 700,
              }}
            >
              بحث وتصفية
            </Typography>
          </Box>

          {/* البحث باسم الطبيب أو الاختصاص */}
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: 1,
            }}
          >
            <Typography
              sx={{
                color: "#3D5A52",
                fontSize: "13px",
              }}
            >
              اسم الطبيب أو الاختصاص
            </Typography>

            <TextField
              fullWidth
              size="small"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              slotProps={{
                htmlInput: {
                  dir: "rtl",
                  "aria-label": "اسم الطبيب أو الاختصاص",
                },
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  bgcolor: "#EBF3F1",
                  borderRadius: "10px",
                  minHeight: "46px",
                  fontSize: "13px",
                },
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#D5E2DE",
                },
              }}
            />

            <Typography
              sx={{
                color: "#748D85",
                fontSize: "10px",
              }}
            >
              اكتب اسماً أو اختر اختصاصاً.
            </Typography>
          </Box>

          {/* الاختيارات السريعة */}
          <Box
            dir="ltr"
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(3, minmax(0, 1fr))",
              },
              gap: 2,
              mt: 2.5,
              mb: 2,
            }}
          >
            {[
              {
                label: "زيارة منزلية",
                name: "visitType" as const,
              },
              {
                label: "طب الأسرة",
                name: "specialty" as const,
              },
              {
                label: "اليوم",
                name: "visitTime" as const,
              },
            ].map((item) => (
              <Button
                key={item.name}
                onClick={() => handleQuickFilter(item.name, item.label)}
                sx={{
                  bgcolor: "#EBF3F1",
                  color: "#075540",
                  borderRadius: "8px",
                  minHeight: "40px",
                  fontSize: "13px",
                  fontWeight: 700,
                  "&:hover": {
                    bgcolor: "#EBF3F1",
                  },
                }}
              >
                {item.label}
              </Button>
            ))}
          </Box>

          {/* زر تطبيق البحث */}
          <Button
            onClick={() => {
              setAppliedSearch(search.trim());
              setAppliedFilters({ ...filters });
            }}
            fullWidth
            variant="contained"
            sx={{
              bgcolor: "#006C4E",
              color: "#FFFFFF",
              borderRadius: "8px",
              minHeight: "44px",
              fontSize: "13px",
              fontWeight: 700,
              boxShadow: "none",
              mb: 2.5,
              "&:hover": {
                bgcolor: "#075540",
                boxShadow: "none",
              },
            }}
          >
            تطبيق البحث
          </Button>

          {/* الفلاتر التفصيلية */}
          <Box
            dir="ltr"
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, minmax(0, 1fr))",
                md: "repeat(3, minmax(0, 1fr))",
              },
              gap: 2,
            }}
          >
            {filterFields.map((field) => (
              <Box
                key={field.name}
                dir="rtl"
                sx={{
                  minWidth: 0,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  gap: 0.75,
                }}
              >
                <Typography
                  sx={{
                    color: "#3D5A52",
                    fontSize: "12px",
                  }}
                >
                  {field.label}
                </Typography>

                <TextField
                  select
                  fullWidth
                  size="small"
                  value={filters[field.name]}
                  onChange={(event) =>
                    updateFilter(field.name, event.target.value)
                  }
                  slotProps={{
                    select: {
                      displayEmpty: true,
                    },
                  }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      bgcolor: "#EBF3F1",
                      borderRadius: "10px",
                      fontSize: "12px",
                      minHeight: "42px",
                    },
                    "& .MuiOutlinedInput-notchedOutline": {
                      borderColor: "#D5E2DE",
                    },
                  }}
                >
                  {field.options.map((option) => (
                    <MenuItem key={option} value={option}>
                      {option}
                    </MenuItem>
                  ))}
                </TextField>

                <Typography
                  sx={{
                    color: "#748D85",
                    fontSize: "10px",
                  }}
                >
                  {field.helper}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
        {/* نتائج البحث عن الأطباء */}

        <DoctorResults
          searchQuery={appliedSearch}
          filters={
            appliedFilters ?? {
              specialty: "الكل",
              visitTime: "الكل",
              workingHours: "الكل",
              availability: "الكل",
              price: "الكل",
              rating: "الكل",
              visitType: "الكل",
            }
          }
        />
      </Box>
    </PatientLayout>
  );
}

export default DoctorDirectory;
