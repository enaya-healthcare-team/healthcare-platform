
import { Box, Typography } from "@mui/material";

import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";

function PatientActivitySection() {
  return (
    <Box sx={{ width: "100%", mb: 3 }}>
   {/* قسم نظرة على النشاط */}
<Box sx={{ width: "100%", mb: 3 }}>
  {/* عنوان القسم */}
  <Box dir="rtl" sx={{ mb: 1.5 }}>
    <Typography
      sx={{
        color: "#0F241E",
        fontSize: "16px",
        fontWeight: 700,
        textAlign: "start",
      }}
    >
      نظرة على النشاط
    </Typography>
  </Box>

  {/* بطاقات الأرقام */}
  <Box
    dir="ltr"
    sx={{
      display: "grid",
      gridTemplateColumns: {
        xs: "1fr",
        sm: "repeat(3, minmax(0, 1fr))",
      },
      gap: 1.5,
      mb: 1.5,
    }}
  >
    {[
      {
        title: "تقارير صحية",
        value: "١٠",
        description: "محفوظة في سجلك",
        icon: <SearchOutlinedIcon fontSize="small" />,
      },
      {
        title: "زيارات قادمة",
        value: "٢",
        description: "حجوزات مؤكدة",
        icon: <CalendarMonthOutlinedIcon fontSize="small" />,
      },
      {
        title: "زياراتي",
        value: "١٢",
        description: "إجمالي الزيارات",
        icon: <CalendarMonthOutlinedIcon fontSize="small" />,
      },
    ].map((stat) => (
      <Box
        key={stat.title}
        dir="rtl"
        sx={{
          bgcolor: "#FFFFFF",
          borderRadius: "12px",
          p: 2,
          minHeight: "106px",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          boxSizing: "border-box",
        }}
      >
        <Box
          sx={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mb: 1.5,
          }}
        >
          <Typography
            sx={{ color: "#748D85", fontSize: "12px" }}
          >
            {stat.title}
          </Typography>

          <Box sx={{ color: "#0086C9", display: "flex" }}>
            {stat.icon}
          </Box>
        </Box>

        <Typography
          sx={{
            color: "#0F241E",
            fontSize: "24px",
            fontWeight: 700,
            mb: 1,
          }}
        >
          {stat.value}
        </Typography>

        <Typography
          sx={{ color: "#00866A", fontSize: "12px" }}
        >
          {stat.description}
        </Typography>
      </Box>
    ))}
  </Box>

  {/* صف الرسوم البيانية */}
  <Box
    dir="ltr"
    sx={{
      display: "grid",
      gridTemplateColumns: {
        xs: "1fr",
        md: "repeat(3, minmax(0, 1fr))",
      },
      gap: 1.5,
    }}
  >
    {/* الرسم الأول: تطور الزيارات */}
    <Box
      sx={{
        bgcolor: "#FFFFFF",
        borderRadius: "12px",
        p: 2,
        minWidth: 0,
      }}
    >
      <Typography
        dir="rtl"
        sx={{
          color: "#0F241E",
          fontSize: "15px",
          fontWeight: 700,
          mb: 2,
        }}
      >
        تطور الزيارات
      </Typography>

      <Box
        component="svg"
        viewBox="0 0 300 160"
        sx={{ width: "100%", display: "block" }}
        role="img"
        aria-label="رسم يوضح تطور الزيارات خلال الأسبوع"
      >
        {[35, 70, 105, 140].map((y) => (
          <line
            key={y}
            x1="10"
            x2="290"
            y1={y}
            y2={y}
            stroke="#E8F0ED"
            strokeWidth="1"
          />
        ))}

        <polyline
          points="10,135 57,110 103,120 150,78 197,91 243,47 290,21"
          fill="none"
          stroke="#006C4E"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Box>

      <Box
        dir="ltr"
        sx={{
          display: "flex",
          justifyContent: "space-between",
          gap: 0.5,
          mt: 1,
        }}
      >
        {["الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت", "الأحد", "الإثنين"].map(
          (day) => (
            <Typography
              key={day}
              sx={{
                fontSize: "9px",
                color: "#3D5A52",
                textAlign: "center",
              }}
            >
              {day}
            </Typography>
          )
        )}
      </Box>
    </Box>

    {/* الرسم الثاني: النشاط الأسبوعي */}
    <Box
      sx={{
        bgcolor: "#FFFFFF",
        borderRadius: "12px",
        p: 2,
        minWidth: 0,
      }}
    >
      <Typography
        dir="rtl"
        sx={{
          color: "#0F241E",
          fontSize: "15px",
          fontWeight: 700,
          mb: 2,
        }}
      >
        النشاط الأسبوعي
      </Typography>

      <Box
        sx={{
          height: "160px",
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-around",
          borderBottom: "1px solid #E8F0ED",
          gap: 1,
          px: 1,
        }}
      >
        {[
          { value: 36, color: "#00AC80" },
          { value: 55, color: "#006C4E" },
          { value: 43, color: "#00AC80" },
          { value: 78, color: "#006C4E" },
          { value: 60, color: "#00AC80" },
          { value: 87, color: "#006C4E" },
          { value: 70, color: "#CBE5DD" },
        ].map((bar, index) => (
          <Box
            key={index}
            sx={{
              width: "22px",
              maxWidth: "100%",
              height: `${bar.value}%`,
              bgcolor: bar.color,
              borderRadius: "5px 5px 0 0",
            }}
          />
        ))}
      </Box>

      <Box
        dir="ltr"
        sx={{
          display: "flex",
          justifyContent: "space-between",
          gap: 0.5,
          mt: 1,
        }}
      >
        {["الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت", "الأحد", "الإثنين"].map(
          (day) => (
            <Typography
              key={day}
              sx={{
                fontSize: "9px",
                color: "#3D5A52",
                textAlign: "center",
              }}
            >
              {day}
            </Typography>
          )
        )}
      </Box>
    </Box>

    {/* الرسم الثالث: توزيع الزيارات */}
    <Box
      sx={{
        bgcolor: "#FFFFFF",
        borderRadius: "12px",
        p: 2,
        minWidth: 0,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Typography
        dir="rtl"
        sx={{
          color: "#0F241E",
          fontSize: "15px",
          fontWeight: 700,
          mb: 2,
        }}
      >
        توزيع الزيارات
      </Typography>

      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexGrow: 1,
          py: 2,
        }}
      >
        <Box
          sx={{
            width: "120px",
            height: "120px",
            borderRadius: "50%",
            background:
              "conic-gradient(#006C4E 0% 72%, #0086C9 72% 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Box
            sx={{
              width: "86px",
              height: "86px",
              bgcolor: "#FFFFFF",
              borderRadius: "50%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Typography
              sx={{
                fontSize: "21px",
                fontWeight: 700,
                color: "#0F241E",
              }}
            >
              ٧٢٪
            </Typography>
          </Box>
        </Box>
      </Box>

      <Typography
        dir="rtl"
        sx={{
          color: "#3D5A52",
          fontSize: "11px",
          textAlign: "center",
          mt: 2,
        }}
      >
        مكتملة ٧٢٪ · نشطة ٢٨٪
      </Typography>
    </Box>
  </Box>
</Box>
    </Box>
  );
}

export default PatientActivitySection;
