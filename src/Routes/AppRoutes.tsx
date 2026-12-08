
import { Routes, Route } from "react-router";
import LandingPage from "../Pages/Public/LandingPage";
import LoginPage from "../Pages/Auth/LoginPage";
function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
    </Routes>
  );
}

export default AppRoutes;
