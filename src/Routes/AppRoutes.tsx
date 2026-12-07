
import { Routes, Route } from "react-router";
import LandingPage from "../Pages/Public/LandingPage";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
    </Routes>
  );
}

export default AppRoutes;
