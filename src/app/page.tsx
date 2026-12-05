import { AboutPreview } from "@/components/sections/AboutPreview";
import { ContactSection } from "@/components/sections/ContactSection";
import { EmergencyCTA } from "@/components/sections/EmergencyCTA";
import { FAQSection } from "@/components/sections/FAQSection";
import { Hero } from "@/components/sections/Hero";
import { ServiceAreasSection } from "@/components/sections/ServiceAreasSection";
import { ServicesPreview } from "@/components/sections/ServicesPreview";
import { TrustHighlights } from "@/components/sections/TrustHighlights";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustHighlights />
      <AboutPreview />
      <ServicesPreview />
      <WhyChooseUs />
      <EmergencyCTA />
      <ServiceAreasSection />
      <FAQSection />
      <ContactSection />
    </>
  );
}
