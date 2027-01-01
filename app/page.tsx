import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { HeroSection } from "@/components/sections/hero-section";
import { ServicesOverview } from "@/components/sections/services-overview";
import { FleetAndAdvantages } from "@/components/sections/fleet-and-advantages";
import { DocumentationGallery } from "@/components/sections/documentation-gallery";
import { TestimonialsSection } from "@/components/sections/testimonials-section";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: `${siteConfig.url}/`,
        name: siteConfig.fullName,
        alternateName: siteConfig.name,
        inLanguage: "id-ID",
      },
      {
        "@type": ["MedicalOrganization", "EmergencyService"],
        "@id": `${siteConfig.url}/#organization`,
        name: siteConfig.fullName,
        alternateName: siteConfig.name,
        url: `${siteConfig.url}/`,
        logo: `${siteConfig.url}/images/logo-surya.webp`,
        image: `${siteConfig.url}/images/og-surya-ambulance.jpg`,
        description: siteConfig.description,
        priceRange: "$$",
        telephone: `+${siteConfig.contact.whatsappNumber}`,
        email: siteConfig.contact.email,
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "Jl. Rengas Raya 195 RT 5 RW 5, Depan Bunderan, Kel. Padangsari, Kec. Banyumanik",
          addressLocality: "Semarang",
          addressRegion: "Jawa Tengah",
          postalCode: "50267",
          addressCountry: "ID",
        },
        areaServed: [
          { "@type": "City", name: "Semarang" },
          { "@type": "AdministrativeArea", name: "Jawa Tengah" },
          { "@type": "Country", name: "Indonesia" },
        ],
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: `+${siteConfig.contact.whatsappNumber}`,
            contactType: "emergency",
            areaServed: "ID",
            availableLanguage: ["Indonesian"],
          },
        ],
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
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Layanan Transportasi Medis Surya Ambulance",
          itemListElement: siteConfig.services.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.title,
              description: service.summary,
              serviceType: service.category,
              areaServed: { "@type": "Country", name: "Indonesia" },
            },
          })),
        },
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
