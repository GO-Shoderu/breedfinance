import { HeroSection } from "@/components/landing/HeroSection";
import { AdvantagesSection } from "@/components/landing/AdvantagesSection";
import { EasyStepsSection } from "@/components/landing/EasyStepsSection";
import { LoanInfoSection } from "@/components/landing/LoanInfoSection";
import { RequirementsSection } from "@/components/landing/RequirementsSection";
import { TestimonialsSection } from "@/components/landing/TestimonialsSection";
import { ContactSection } from "@/components/landing/ContactSection";

export default function Landing() {
  return (
    <>
      <HeroSection />
      <AdvantagesSection />
      <EasyStepsSection />
      <LoanInfoSection />
      <RequirementsSection />
      <TestimonialsSection />
      <ContactSection />
    </>
  );
}
