import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { SmoothScroll } from "@/components/layout/smooth-scroll";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Layanan Ambulans 24 Jam Seluruh Indonesia`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "Surya Ambulance",
    "Layanan Ambulans 24 Jam",
    "Ambulans Seluruh Indonesia",
    "Transportasi Medis",
    "Ambulance Emergency",
    "Ambulance Antar Kota",
    "Cargo Jenazah",
    "Medical Event Support",
  ],
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: siteConfig.url,
    siteName: siteConfig.fullName,
    title: `${siteConfig.name} | Layanan Ambulans 24 Jam Seluruh Indonesia`,
    description: siteConfig.description,
    images: [
      {
        url: "/images/og-surya-ambulance.jpg",
        width: 1200,
        height: 630,
        alt: "Surya Ambulance Medical Service & Transport Seluruh Indonesia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | Layanan Ambulans 24 Jam Seluruh Indonesia`,
    description: siteConfig.description,
    images: ["/images/og-surya-ambulance.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      data-scroll-behavior="smooth"
      className={`${plusJakarta.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col bg-white font-sans text-slate-900">
        <SmoothScroll />
        <Navbar />
        <main id="beranda" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
