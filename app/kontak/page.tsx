import type { Metadata } from "next";
import { MessageCircle, Mail, MapPin, Clock } from "lucide-react";
import { siteConfig, buildWhatsappUrl } from "@/config/site";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export const metadata: Metadata = {
  title: "Kontak & Lokasi",
  description:
    "Hubungi Surya Ambulance 24 jam via WhatsApp 0882-3356-6104, email resmi, dan lihat lokasi basis operasional kami di Semarang, Jawa Tengah.",
};

export default function KontakPage() {
  return (
    <div className="bg-white">
      {/* Page Hero */}
      <section className="border-b border-sky-100 bg-gradient-to-b from-[#EFF6FF]/75 to-white pt-22 pb-8 sm:pt-26 sm:pb-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="hero-animate max-w-2xl space-y-2.5">
            <p className="hero-anim-title text-sm font-bold text-[#0369A1]">
              Kontak Kami
            </p>
            <h1 className="hero-anim-title text-[clamp(1.75rem,1.2rem+1.8vw,2.75rem)] font-extrabold leading-tight tracking-tight text-[#0B2545]">
              Hubungi Tim Siaga 24 Jam
            </h1>
            <p className="hero-anim-desc text-sm leading-relaxed text-slate-600 sm:text-base">
              Untuk penjemputan darurat, jadwal kontrol rumah sakit, atau
              konsultasi rute seluruh Indonesia, hubungi WhatsApp resmi kami
              agar langsung terhubung ke tim operasional.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info & Google Maps */}
      <section className="bg-white py-10 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
            {/* Left: Direct Contact Cards */}
            <div className="space-y-4 lg:col-span-5">
              <ScrollReveal variant="card" delayMs={0}>
                <a
                  href={siteConfig.contact.emergencyHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4 rounded-2xl border border-red-200/80 bg-red-50/40 p-5 transition-colors hover:border-[#DC2626] hover:bg-red-50/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
                >
                  <MessageCircle
                    className="mt-0.5 h-6 w-6 shrink-0 text-[#DC2626]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-[#B91C1C]">
                      WhatsApp Darurat &amp; Pemesanan
                    </p>
                    <p className="mt-1 text-lg font-extrabold text-[#0B2545] group-hover:text-[#DC2626]">
                      {siteConfig.contact.whatsappDisplay}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-600">
                      Klik untuk langsung membuka chat WhatsApp siaga 24 jam.
                    </p>
                  </div>
                </a>
              </ScrollReveal>

              <ScrollReveal variant="card" delayMs={80}>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="group flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition-colors hover:border-[#0369A1] hover:bg-[#F8FBFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0369A1]"
                >
                  <Mail
                    className="mt-0.5 h-6 w-6 shrink-0 text-[#0369A1]"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-wide text-[#0369A1]">
                      Email Resmi
                    </p>
                    <p className="mt-1 break-all text-base font-bold text-[#0B2545] group-hover:text-[#0369A1]">
                      {siteConfig.contact.email}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-600">
                      Untuk kerja sama instansi, event, dan kebutuhan surat
                      penawaran.
                    </p>
                  </div>
                </a>
              </ScrollReveal>

              <ScrollReveal variant="card" delayMs={160}>
                <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5">
                  <MapPin
                    className="mt-0.5 h-6 w-6 shrink-0 text-[#0369A1]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-[#0369A1]">
                      Basis Operasional
                    </p>
                    <p className="mt-1 text-sm font-semibold leading-relaxed text-[#0B2545]">
                      {siteConfig.contact.address}
                    </p>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal variant="card" delayMs={240}>
                <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5">
                  <Clock
                    className="mt-0.5 h-6 w-6 shrink-0 text-[#0369A1]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-[#0369A1]">
                      Jam Operasional
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#0B2545]">
                      {siteConfig.contact.operationalHours}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Right: Google Maps Embed + Direct WA Bar */}
            <ScrollReveal
              variant="card"
              delayMs={100}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:col-span-7"
            >
              <iframe
                title="Lokasi Basis Operasional Surya Ambulance di Semarang"
                src={siteConfig.contact.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[340px] w-full border-0 sm:h-[420px]"
              />
              <div className="flex flex-col items-start justify-between gap-3 border-t border-slate-100 bg-[#F8FBFF] px-5 py-4 sm:flex-row sm:items-center">
                <p className="text-sm font-semibold text-[#0B2545]">
                  Butuh estimasi rute atau armada segera?
                </p>
                <a
                  href={buildWhatsappUrl(
                    "Halo Surya Ambulance, saya ingin berkonsultasi mengenai rute penjemputan dan ketersediaan armada."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#0369A1] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#075985]"
                >
                  <MessageCircle
                    className="h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>Konsultasi via WhatsApp</span>
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
