import Navbar from "../../Components/Navbar/Navbar";
import HeroSection from "../../Components/HeroSection/HeroSection";
import StatisticsSection from "../../Components/StatisticsSection/StatisticsSection";

import ServicesSection from "../../Components/ServicesSection/ServicesSection";

function LandingPage() {
  return (
    <>
      <Navbar />

      <main>
        <HeroSection />
        <StatisticsSection />
        <ServicesSection />
      </main>
    </>
  );
}

export default LandingPage;
