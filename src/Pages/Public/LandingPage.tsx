import Navbar from "../../Components/Navbar/Navbar";
import HeroSection from "../../Components/HeroSection/HeroSection";
import StatisticsSection from "../../Components/StatisticsSection/StatisticsSection";
import BookingCTA from "../../Components/BookingCTA/BookingCTA";
import ServicesSection from "../../Components/ServicesSection/ServicesSection";
import HowItWorks from "../../Components/HowItWorks/HowItWorks";
import DoctorCTA from "../../Components/DoctorCTA/DoctorCTA";
import SpecialtySection from "../../Components/SpecialtySection/SpecialtySection";
import TransparentFees from "../../Components/TransparentFees/TransparentFees";
import MedicalCareSection from "../../Components/MedicalCareSection/MedicalCareSection";
import PrivacySection from "../../Components/PrivacySection/PrivacySection";
import DoctorsSection from "../../Components/DoctorsSection/DoctorsSection";
function LandingPage() {
  return (
    <>
      <Navbar />

      <main>
        <HeroSection />
        <StatisticsSection />
        <ServicesSection />
        <BookingCTA />
        <HowItWorks />
        <DoctorCTA />
        <SpecialtySection />
        <TransparentFees />
        <MedicalCareSection />
        <PrivacySection />
        <DoctorsSection />
      </main>
    </>
  );
}

export default LandingPage;
