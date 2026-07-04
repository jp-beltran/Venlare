import { Footer } from "./components/layout/Footer";
import { Navbar } from "./components/layout/Navbar";
import { CaseSection } from "./components/sections/CaseSection";
import { DifferentialsSection } from "./components/sections/DifferentialsSection";
import { FaqSection } from "./components/sections/FaqSection";
import { FinalCtaSection } from "./components/sections/FinalCtaSection";
import { HeroSection } from "./components/sections/HeroSection";
import { PainSection } from "./components/sections/PainSection";
import { PlansSection } from "./components/sections/PlansSection";
import { ProcessSection } from "./components/sections/ProcessSection";
import { ProofSection } from "./components/sections/ProofSection";
import { ServicesSection } from "./components/sections/ServicesSection";
import { TeamSection } from "./components/sections/TeamSection";
import { TestimonialsSection } from "./components/sections/TestimonialsSection";
import { TrustSection } from "./components/sections/TrustSection";

export default function App() {
  return (
    <div className="min-h-screen bg-night text-copy">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.08)_1px,transparent_0)] bg-[length:18px_18px] opacity-10"
      />
      <Navbar />
      <main>
        <HeroSection />
        <TrustSection />
        <ProofSection />
        <PainSection />
        <CaseSection />
        <TestimonialsSection />
        <ServicesSection />
        <ProcessSection />
        <PlansSection />
        <TeamSection />
        <DifferentialsSection />
        <FaqSection />
        <FinalCtaSection />
      </main>
      <Footer />
    </div>
  );
}
