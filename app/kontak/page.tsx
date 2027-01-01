import type { Metadata } from "next";
import {
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  ArrowUpRight,
} from "lucide-react";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Kontak & Lokasi",
  description:
    "Hubungi Surya Ambulance 24 jam via WhatsApp 0882-3356-6104, email resmi, dan lihat lokasi basis operasional kami di Banyumanik, Semarang, Jawa Tengah.",
  alternates: {
    canonical: "/kontak/",
  },
  openGraph: {
    title: "Kontak & Lokasi | Surya Ambulance",
    description:
      "Hubungi WhatsApp resmi Surya Ambulance 0882-3356-6104 dan lihat lokasi operasional kami di Banyumanik, Semarang.",
    url: "/kontak/",
  },
};

export default function KontakPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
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
        name: "Kontak & Lokasi",
        item: `${siteConfig.url}/kontak/`,
      },
    ],
  };

  return (
    <div className="bg-[#F7FBFF]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <section className="flex min-h-[100dvh] items-center pt-22 pb-10 sm:pt-24 sm:pb-12">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="hero-animate overflow-hidden rounded-3xl border border-sky-100/90 bg-white shadow-[0_10px_32px_rgba(11,37,69,0.06)]">
            <div className="grid grid-cols-1 items-center lg:grid-cols-12">
              {/* Left: Margin sejajar navbar (max-w-7xl), jarak nyaman dari peta */}
              <div className="p-6 sm:p-8 lg:col-span-7 lg:py-12 lg:pl-12 lg:pr-10">
                <div className="space-y-1.5">
                  <h1 className="hero-anim-title text-2xl font-extrabold tracking-tight text-[#0B2545] sm:text-[28px]">
                    Kontak &amp; <span className="text-[#0369A1]">Lokasi</span>
                  </h1>
                  <p className="hero-anim-desc text-pretty text-sm leading-relaxed text-slate-600">
                    Basis operasional di Semarang, siaga melayani seluruh
                    Indonesia.
                  </p>
                </div>

                <dl className="hero-anim-bar mt-7 grid grid-cols-1 gap-x-8 gap-y-6 border-t border-slate-100 pt-7 sm:grid-cols-2">
                  {/* WhatsApp */}
                  <div className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#0369A1]"
                    >
                      <MessageCircle className="h-4 w-4" strokeWidth={2} />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-xs font-medium text-slate-500">
                        WhatsApp Resmi
                      </dt>
                      <dd className="mt-0.5">
                        <a
                          href={siteConfig.contact.emergencyHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-1 whitespace-nowrap text-sm font-extrabold text-[#0B2545] transition-colors hover:text-[#0369A1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0369A1]"
                        >
                          <span>{siteConfig.contact.whatsappDisplay}</span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 shrink-0 text-[#0369A1] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </a>
                      </dd>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#0369A1]"
                    >
                      <Mail className="h-4 w-4" strokeWidth={2} />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-xs font-medium text-slate-500">
                        Email
                      </dt>
                      <dd className="mt-0.5">
                        <a
                          href={`mailto:${siteConfig.contact.email}`}
                          className="group inline-flex items-center gap-1 break-all text-sm font-bold text-[#0B2545] transition-colors hover:text-[#0369A1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0369A1] sm:break-normal"
                        >
                          <span>{siteConfig.contact.email}</span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 shrink-0 text-[#0369A1] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </a>
                      </dd>
                    </div>
                  </div>

                  {/* Jam Operasional */}
                  <div className="flex items-start gap-3 sm:col-span-2">
                    <span
                      aria-hidden="true"
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#0369A1]"
                    >
                      <Clock className="h-4 w-4" strokeWidth={2} />
                    </span>
                    <div>
                      <dt className="text-xs font-medium text-slate-500">
                        Jam Operasional
                      </dt>
                      <dd className="mt-0.5 text-sm font-semibold text-[#0B2545]">
                        {siteConfig.contact.operationalHours}
                      </dd>
                    </div>
                  </div>

                  {/* Alamat */}
                  <div className="flex items-start gap-3 sm:col-span-2">
                    <span
                      aria-hidden="true"
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#0369A1]"
                    >
                      <MapPin className="h-4 w-4" strokeWidth={2} />
                    </span>
                    <div>
                      <dt className="text-xs font-medium text-slate-500">
                        Alamat Operasional
                      </dt>
                      <dd className="mt-0.5 max-w-lg text-sm font-semibold leading-relaxed text-[#0B2545]">
                        {siteConfig.contact.address}
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>

              {/* Right: Compact inset Google Maps */}
              <div className="p-6 pt-0 sm:p-8 sm:pt-0 lg:col-span-5 lg:p-8 lg:pl-2">
                <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-50 shadow-xs">
                  <iframe
                    title="Lokasi Basis Operasional Surya Ambulance di Semarang"
                    src={siteConfig.contact.googleMapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="block h-[240px] w-full border-0 sm:h-[280px] lg:h-[360px]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
