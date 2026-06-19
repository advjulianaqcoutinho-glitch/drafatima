import HeroSection from "./components/HeroSection";
import FoundationSection from "./components/FoundationSection";
import JourneySection from "./components/JourneySection";
import OpportunitySection from "./components/OpportunitySection";
import MockupSection from "./components/MockupSection";
import BenefitsSection from "./components/BenefitsSection";
import ClosingSection from "./components/ClosingSection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <FoundationSection />
      <JourneySection />
      <OpportunitySection />
      <MockupSection />
      <BenefitsSection />
      <ClosingSection />
    </main>
  );
}
