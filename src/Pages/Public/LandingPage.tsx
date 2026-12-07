import Navbar from "../../Components/Navbar/Navbar";
import HeroSection from "../../Components/HeroSection/HeroSection";
import StatisticsSection from "../../Components/StatisticsSection/StatisticsSection";

function LandingPage() {
  return (
    <>
      <Navbar />

      <main>
        <HeroSection />
        <StatisticsSection />
      </main>
    </>
  );
}

export default LandingPage;
