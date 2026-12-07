import Navbar from "../../Components/Navbar/Navbar";
import HeroSection from "../../Components/HeroSection/HeroSection";
import StatisticsSection from "../../Components/StatisticsSection/StatisticsSection";
import BookingCTA from "../../Components/BookingCTA/BookingCTA";
import ServicesSection from "../../Components/ServicesSection/ServicesSection";
import HowItWorks from "../../Components/HowItWorks/HowItWorks";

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
      </main>
    </>
  );
}

export default LandingPage;
