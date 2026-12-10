import photo from "../assets/Images/doctor-sara.png";

// TODO: replace this mock doctor profile with the real profile from the API
export interface DoctorProfile {
  name: string;
  firstName: string;
  specialty: string;
  yearsExperience: number;
  rating: number;
  photo: string;
}

export const currentDoctor: DoctorProfile = {
  name: "د. سارة أحمد",
  firstName: "سارة",
  specialty: "طب الأسرة",
  yearsExperience: 8,
  rating: 4.9,
  photo,
};