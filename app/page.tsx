import { siteConfig } from "@/config/site";
import { HeroSection } from "@/components/sections/hero-section";
import { ServicesOverview } from "@/components/sections/services-overview";
import { FleetAndAdvantages } from "@/components/sections/fleet-and-advantages";
import { DocumentationGallery } from "@/components/sections/documentation-gallery";
import { TestimonialsSection } from "@/components/sections/testimonials-section";

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalOrganization",
        name: siteConfig.fullName,
        alternateName: siteConfig.name,
        url: siteConfig.url,
        logo: `${siteConfig.url}/images/logo-surya.webp`,
        image: `${siteConfig.url}/images/og-surya-ambulance.jpg`,
        description: siteConfig.description,
        telephone: `+${siteConfig.contact.whatsappNumber}`,
        email: siteConfig.contact.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Jl. Rengas Raya 195, Padangsari, Kec. Banyumanik",
          addressLocality: "Semarang",
          addressRegion: "Jawa Tengah",
          addressCountry: "ID",
        },
        areaServed: {
          "@type": "Country",
          name: "Indonesia",
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "00:00",
            closes: "23:59",
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HeroSection />
      <ServicesOverview mode="preview" />
      <FleetAndAdvantages />
      <DocumentationGallery />
      <TestimonialsSection />
    </>
  );
}
