import { Routes, Route } from "react-router";
import LandingPage from "../Pages/Public/LandingPage";
import PatientDashboard from "../Pages/Patient/PatientDashboard";
function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/patient/dashboard" element={<PatientDashboard />} />
    </Routes>
  );
}

export default AppRoutes;
