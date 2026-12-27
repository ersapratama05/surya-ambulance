import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check, ArrowRight, PhoneCall } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { CtaBanner } from "@/components/sections/cta-banner";

export const metadata: Metadata = {
  title: "Layanan Ambulans & Transportasi Medis",
  description:
    "Daftar layanan Surya Ambulance Medical Service & Transport: Ambulance Emergency, Non-Emergency, Medical Transportation, Patient Transfer, Ambulance Antar Kota, dan Medical Event Support.",
};

export default function LayananPage() {
  return (
    <>
      {/* Page Header */}
      <section className="border-b border-slate-200 bg-slate-50 py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <Badge variant="medical">Layanan Resmi</Badge>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#0B2545] sm:text-4xl">
              Layanan Ambulans &amp; Transportasi Medis
            </h1>
            <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
              Kami menyediakan layanan transportasi medis darurat maupun non-darurat
              yang terkoordinasi, bersih, dan mengutamakan keselamatan pasien.
              Detail fasilitas tambahan dapat disesuaikan berdasarkan konfirmasi
              kebutuhan bersama tim operasional kami.
            </p>
          </div>
        </div>
      </section>

      {/* Detailed Services List */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
          {siteConfig.services.map((service, index) => {
            const isEven = index % 2 === 0;
            const isEmergency = service.category === "Darurat";

            return (
              <Reveal key={service.id}>
                <article
                  id={service.slug}
                  className="scroll-mt-24 grid grid-cols-1 items-center gap-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 lg:grid-cols-12 lg:gap-12"
                >
                  <div
                    className={`lg:col-span-5 ${
                      isEven ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-100">
                      <Image
                        src={service.image}
                        alt={service.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        className="object-cover"
                      />
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-7 space-y-5 ${
                      isEven ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <Badge variant={isEmergency ? "emergency" : "medical"}>
                        {service.category}
                      </Badge>
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        {service.shortTitle}
                      </span>
                    </div>

                    <h2 className="text-2xl font-extrabold text-[#0B2545] sm:text-3xl">
                      {service.title}
                    </h2>

                    <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                      {service.description}
                    </p>

                    <div className="grid grid-cols-1 gap-6 pt-2 sm:grid-cols-2">
                      <div>
                        <h3 className="text-xs font-bold uppercase tracking-wider text-[#0B2545]">
                          Cocok Untuk Kebutuhan
                        </h3>
                        <ul className="mt-2.5 space-y-2">
                          {service.suitableFor.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-sm text-slate-600"
                            >
                              <Check
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7]"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h3 className="text-xs font-bold uppercase tracking-wider text-[#0B2545]">
                          Fokus Pelayanan
                        </h3>
                        <ul className="mt-2.5 space-y-2">
                          {service.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-sm text-slate-600"
                            >
                              <Check
                                className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <Link
                        href={`/booking?layanan=${encodeURIComponent(
                          service.title
                        )}`}
                        className={buttonVariants({
                          variant: "default",
                          size: "default",
                        })}
                      >
                        <span>Pesan Layanan Ini</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      {isEmergency && (
                        <a
                          href={siteConfig.contact.emergencyHref}
                          className={buttonVariants({
                            variant: "emergency",
                            size: "default",
                          })}
                        >
                          <PhoneCall className="h-4 w-4" aria-hidden="true" />
                          <span>Panggilan Darurat</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
