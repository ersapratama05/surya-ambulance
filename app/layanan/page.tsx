import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { ServicesCatalog } from "@/components/sections/services-catalog";
import { ServiceAreasAndProcess } from "@/components/sections/service-areas-and-process";
import { FaqSection } from "@/components/sections/faq-section";

export const metadata: Metadata = {
  title: "Layanan Ambulans 24 Jam",
  description:
    "Daftar lengkap layanan Surya Ambulance: Ambulance Emergency, Non-Emergency, Medical Transportation, Antar Kota & Provinsi, Event Support, Home Care, dan Cargo Jenazah.",
};

export default function LayananPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: siteConfig.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <ServicesCatalog />
      <ServiceAreasAndProcess />
      <FaqSection />
    </div>
  );
}
