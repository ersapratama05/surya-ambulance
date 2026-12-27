import { HeroSection } from "@/components/sections/hero-section";
import { ServicesOverview } from "@/components/sections/services-overview";
import { FleetAndAdvantages } from "@/components/sections/fleet-and-advantages";
import { DocumentationGallery } from "@/components/sections/documentation-gallery";
import { ServiceAreasAndProcess } from "@/components/sections/service-areas-and-process";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { FaqSection } from "@/components/sections/faq-section";
import { CtaBanner } from "@/components/sections/cta-banner";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesOverview />
      <FleetAndAdvantages />
      <DocumentationGallery />
      <ServiceAreasAndProcess />
      <TestimonialsSection />
      <FaqSection />
      <CtaBanner />
    </>
  );
}
