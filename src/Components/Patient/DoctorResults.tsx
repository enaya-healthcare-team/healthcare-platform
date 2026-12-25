import { Box, Button, Snackbar, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router";
import { useState } from "react";
import doctorSara from "../../assets/Images/doctor-sara.webp";
import doctorOmar from "../../assets/Images/doctor-omar.webp";
import doctorLayla from "../../assets/Images/doctor-layla.webp";

const doctors = [
  {
    id: "sara",
    name: "د. سارة أحمد",
    description: "طب الأسرة · ٨ سنوات خبرة · ٤٫٩ / ٥",
    image: doctorSara,
    specialty: "طب الأسرة",
    visitTime: ["اليوم"],
    workingHours: ["٩:٠٠ - ١٧:٠٠", "صباحاً"],
    available: true,
    price: 250,
    rating: 4.9,
    visitType: "زيارة منزلية",
  },
  {
    id: "omar",
    name: "د. عمر خالد",
    description: "الباطنية · موعد في العيادة",
    image: doctorOmar,
    specialty: "طب الباطنة",
    visitTime: ["اليوم"],
    workingHours: ["مساءً"],
    available: false,
    price: 320,
    rating: 4.6,
    visitType: "موعد في العيادة",
  },
  {
    id: "layla",
    name: "د. ليلى حسن",
    description: "طب الأسرة · زيارة منزلية",
    image: doctorLayla,
    specialty: "طب الأسرة",
    visitTime: ["اليوم"],
    workingHours: ["٩:٠٠ - ١٧:٠٠", "صباحاً"],
    available: true,
    price: 180,
    rating: 4.3,
    visitType: "زيارة منزلية",
  },
];
export type DoctorFilters = {
  specialty: string;
  visitTime: string;
  workingHours: string;
  availability: string;
  price: string;
  rating: string;
  visitType: string;
};

type DoctorResultsProps = {
  searchQuery: string;
  filters: DoctorFilters;
};

function DoctorResults({ searchQuery, filters }: DoctorResultsProps) {
  const normalizedSearch = searchQuery.trim().toLocaleLowerCase();

  const [visibleCount, setVisibleCount] = useState(3);
  const [messageOpen, setMessageOpen] = useState(false);

  const filteredDoctors = doctors.filter((doctor) => {
    // 1. البحث بالاسم أو الاختصاص
    const doctorInformation =
      `${doctor.name} ${doctor.description} ${doctor.specialty}`.toLocaleLowerCase();

    const matchesSearch = doctorInformation.includes(normalizedSearch);

    // 2. الاختصاص
    const matchesSpecialty =
      filters.specialty === "الكل" || doctor.specialty === filters.specialty;

    // 3. وقت الزيارة
    const matchesVisitTime =
      filters.visitTime === "الكل" ||
      doctor.visitTime.includes(filters.visitTime);

    // 4. ساعات العمل
    const matchesWorkingHours =
      filters.workingHours === "الكل" ||
      doctor.workingHours.includes(filters.workingHours);

    // 5. التوافر
    const matchesAvailability =
      filters.availability === "الكل" ||
      (filters.availability === "متاح الآن" && doctor.available);

    // 6. السعر
    let matchesPrice = true;

    if (filters.price === "أقل من ١٥٠ ر.س") {
      matchesPrice = doctor.price < 150;
    } else if (filters.price === "١٥٠ - ٣٠٠ ر.س") {
      matchesPrice = doctor.price >= 150 && doctor.price <= 300;
    } else if (filters.price === "أكثر من ٣٠٠ ر.س") {
      matchesPrice = doctor.price > 300;
    }

    // 7. التقييم
    let matchesRating = true;

    if (filters.rating === "٤ نجوم فأكثر") {
      matchesRating = doctor.rating >= 4;
    } else if (filters.rating === "٣ نجوم فأكثر") {
      matchesRating = doctor.rating >= 3;
    }

    // 8. نوع الزيارة
    const matchesVisitType =
      filters.visitType === "الكل" || doctor.visitType === filters.visitType;

    return (
      matchesSearch &&
      matchesSpecialty &&
      matchesVisitTime &&
      matchesWorkingHours &&
      matchesAvailability &&
      matchesPrice &&
      matchesRating &&
      matchesVisitType
    );
  });

  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        gap: 2,
        mb: 3,
      }}
    >
      {filteredDoctors.slice(0, visibleCount).map((doctor) => (
        <Box
          key={doctor.id}
          dir="rtl"
          sx={{
            width: "100%",
            boxSizing: "border-box",
            bgcolor: "#FFFFFF",
            borderRadius: "16px",
            p: 2,
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: 1.5,
          }}
        >
          {/* صورة الطبيب */}
          <Box
            component="img"
            src={doctor.image}
            alt={doctor.name}
            sx={{
              width: "52px",
              height: "52px",
              borderRadius: "50%",
              objectFit: "cover",
              alignSelf: "flex-start",
            }}
          />

          {/* اسم الطبيب */}
          <Typography
            sx={{
              color: "#0F241E",
              fontSize: "16px",
              fontWeight: 700,
            }}
          >
            {doctor.name}
          </Typography>

          {/* الاختصاص والخبرة */}
          <Typography
            sx={{
              color: "#748D85",
              fontSize: "12px",
            }}
          >
            {doctor.description}
          </Typography>

          {/* التوافر */}
          <Box
            sx={{
              width: "100%",
              bgcolor: "#EBF3F1",
              borderRadius: "20px",
              py: 0.75,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{
                color: "#006C4E",
                fontSize: "11px",
              }}
            >
              اليوم · أوقات متاحة
            </Typography>
          </Box>

          {/* التكلفة */}
          <Typography
            sx={{
              color: "#0F241E",
              fontSize: "13px",
              fontWeight: 700,
              alignSelf: "flex-start",
            }}
          >
            الكشفية: ٢٥٠ ر.س · رسوم الخدمة ٢٥ ر.س
          </Typography>

          {/* عرض ملف الطبيب */}
          <Button
            component={RouterLink}
            to={`/patient/doctors/${doctor.id}`}
            fullWidth
            variant="contained"
            sx={{
              bgcolor: "#006C4E",
              color: "#FFFFFF",
              borderRadius: "9px",
              minHeight: "42px",
              fontSize: "13px",
              fontWeight: 700,
              boxShadow: "none",
              textTransform: "none",
              "&:hover": {
                bgcolor: "#075540",
                boxShadow: "none",
              },
            }}
          >
            عرض ملف د. {doctor.name.replace("د. ", "")}
          </Button>
        </Box>
      ))}

      {/* لا توجد نتائج مطابقة */}
      {filteredDoctors.length === 0 && (
        <Box
          dir="rtl"
          sx={{
            width: "100%",
            bgcolor: "#FFFFFF",
            borderRadius: "16px",
            p: 3,
            textAlign: "center",
          }}
        >
          <Typography
            sx={{
              color: "#3D5A52",
              fontSize: "14px",
            }}
          >
            لا يوجد أطباء مطابقون لبحثك.
          </Typography>
        </Box>
      )}

      <Button
        type="button"
        fullWidth
        onClick={() => {
          if (visibleCount < filteredDoctors.length) {
            setVisibleCount((previous) => previous + 3);
          } else {
            setMessageOpen(true);
          }
        }}
        sx={{
          width: "100%",
          bgcolor: "#EBF3F1",
          color: "#006C4E",
          borderRadius: "8px",
          py: 1.5,
          fontSize: "13px",
          fontWeight: 700,
          textTransform: "none",
          cursor: "pointer",
          "&:hover": {
            bgcolor: "#EBF3F1",
          },
        }}
      >
        تحميل المزيد
      </Button>

      <Snackbar
        open={messageOpen}
        autoHideDuration={3000}
        onClose={() => setMessageOpen(false)}
        message="تم عرض جميع الأطباء المتاحين"
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "center",
        }}
        slotProps={{
          content: {
            sx: {
              bgcolor: "#EBF3F1",
              color: "#006C4E",
              border: "1px solid #D5E2DE",
              borderRadius: "12px",
              boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
              fontFamily: "Tajawal, sans-serif",
              fontSize: "14px",
              fontWeight: 700,
              textAlign: "center",
              justifyContent: "center",
              minWidth: "280px",
              px: 3,
              py: 1,
            },
          },
        }}
      />
    </Box>
  );
}

export default DoctorResults;
