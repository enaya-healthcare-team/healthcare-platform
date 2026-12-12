import photo from "../assets/Images/premium_photo-1661580574627-9211124e5c3f.avif";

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