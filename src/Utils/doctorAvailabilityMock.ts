import type { AvailabilityForm } from "./doctorSchemas";

// TODO: replace this mock schedule with the doctor's saved schedule from the API
export const currentAvailability: AvailabilityForm = {
  days: ["sat", "mon", "wed"],
  start: "09:00",
  end: "14:00",
  slotMinutes: 30,
  timeOff: "",
};

// TODO: replace with the doctor's real bookings for the selected day from the API
export const dayBookings = {
  dayLabel: "الإثنين",
  items: [
    { time: "11:30", patient: "ليلى حسن" },
    { time: "12:30", patient: "خالد محمود" },
  ],
};