// import { PromoBanner } from "@/src/components/sections/promo-banner";
import { HeroSection } from "@/src/components/sections/hero-section";
import { BenefitsSection } from "@/src/components/sections/benefits-section";
import { DrinksSection } from "@/src/components/sections/drinks-section";
import { AudienceSection } from "@/src/components/sections/audience-section";
import { TestimonialsSection } from "@/src/components/sections/testimonials-section";
// import { BonusesSection } from "@/src/components/sections/bonuses-section";
import { PricingSection } from "@/src/components/sections/pricing-section";
// import { GuaranteeSection } from "@/src/components/sections/guarantee-section";
// import { FaqSection } from "@/src/components/sections/faq-section";
import { FooterSection } from "@/src/components/sections/footer-section";
import { FloatingCta } from "@/src/components/shared/floating-cta";
import { Biography } from "../components/sections/biography";

export default function LandingPage() {
  return (
    <>
      {/* <PromoBanner /> */}
      <main>
        <HeroSection />
        <BenefitsSection />
        <DrinksSection />
        <AudienceSection />
        <TestimonialsSection />
        {/* <BonusesSection /> */}
        <PricingSection />
        <Biography />
        {/* <GuaranteeSection /> */}
        {/* <FaqSection /> */}
        <FooterSection />
      </main>
      <FloatingCta />
    </>
  );
}
