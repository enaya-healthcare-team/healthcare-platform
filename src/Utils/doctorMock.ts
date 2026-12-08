// TODO: replace this mock doctor profile with the real profile from the API
export interface DoctorProfile {
  name: string;
  specialty: string;
}

export const currentDoctor: DoctorProfile = {
  name: "د. ليلى الحربي",
  specialty: "طب الأسرة",
};
