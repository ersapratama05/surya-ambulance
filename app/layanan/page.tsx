import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { ServicesCatalog } from "@/components/sections/services-catalog";
import { ServiceAreasAndProcess } from "@/components/sections/service-areas-and-process";
import { FaqSection } from "@/components/sections/faq-section";

export const metadata: Metadata = {
  title: "Layanan Ambulans 24 Jam",
  description:
    "Daftar lengkap layanan Surya Ambulance Semarang & seluruh Indonesia: Ambulance Emergency, Kecelakaan Lalu Lintas, Non-Emergency, Medical Transportation, Antar Kota, Event Support, Home Care, dan Cargo Jenazah.",
  alternates: {
    canonical: "/layanan/",
  },
  openGraph: {
    title: "Layanan Ambulans 24 Jam | Surya Ambulance",
    description:
      "Layanan ambulans darurat, kecelakaan lalu lintas, antar jemput pasien, rujukan antar kota, hingga cargo jenazah ke seluruh Indonesia.",
    url: "/layanan/",
  },
};

export default function LayananPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Beranda",
            item: `${siteConfig.url}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Layanan",
            item: `${siteConfig.url}/layanan/`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: siteConfig.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ServicesCatalog />
      <ServiceAreasAndProcess />
      <FaqSection />
    </div>
  );
}
