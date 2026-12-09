import { Routes, Route } from "react-router";

import LandingPage from "../Pages/Public/LandingPage";
import PatientDashboard from "../Pages/Patient/PatientDashboard";
import DoctorDirectory from "../Pages/Patient/DoctorDirectory";
import LoginPage from "../Pages/Auth/LoginPage";
import RegisterPage from "../Pages/Auth/RegisterPage";
import VerifyOtpPage from "../Pages/Auth/VerifyOtpPage";
import ForgotPasswordPage from "../Pages/Auth/ForgotPasswordPage";
import ResetPasswordPage from "../Pages/Auth/ResetPasswordPage";
import SessionExpiredPage from "../Pages/Auth/SessionExpiredPage";

function AppRoutes() {
  return (
    <Routes>
      {/* Landing Page */}
      <Route path="/" element={<LandingPage />} />

      {/* Authentication Pages */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/verify-otp" element={<VerifyOtpPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />
      <Route path="/session-expired" element={<SessionExpiredPage />} />

      {/* Patient Pages */}
      <Route path="/patient/dashboard" element={<PatientDashboard />} />

      {/* Doctor Directory - البحث عن الأطباء */}
      <Route path="/patient/doctors" element={<DoctorDirectory />} />
    </Routes>
  );
}

export default AppRoutes;
