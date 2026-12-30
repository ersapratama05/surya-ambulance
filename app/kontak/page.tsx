import type { Metadata } from "next";
import {
  MessageCircle,
  PhoneCall,
  Mail,
  MapPin,
  Clock,
  ExternalLink,
  CheckCircle2,
} from "lucide-react";
import { siteConfig, buildWhatsappUrl } from "@/config/site";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export const metadata: Metadata = {
  title: "Kontak & Lokasi",
  description:
    "Hubungi Surya Ambulance 24 jam via telepon atau WhatsApp 0882-3356-6104, email resmi, dan lihat lokasi basis operasional kami di Padangsari, Banyumanik, Semarang.",
};

const preparationChecklist = [
  "Alamat atau titik jemput pasien serta rumah sakit atau kota tujuan",
  "Kebutuhan layanan (darurat, kontrol rutin, antar kota, acara, atau kedukaan)",
  "Kebutuhan pendukung perjalanan (tandu, tabung oksigen, atau jumlah pendamping)",
  "Untuk instansi atau acara, sertakan jadwal kegiatan dan kebutuhan surat penawaran",
];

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
              konsultasi rute seluruh Indonesia, Anda dapat langsung menelepon
              atau menghubungi WhatsApp resmi kami.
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
              {/* Emergency & Booking: Direct Call + WhatsApp */}
              <ScrollReveal variant="card" delayMs={0}>
                <div className="rounded-2xl border border-red-200/90 bg-red-50/50 p-5">
                  <div className="flex items-start gap-3.5">
                    <PhoneCall
                      className="mt-0.5 h-6 w-6 shrink-0 text-[#DC2626]"
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold uppercase tracking-wide text-[#B91C1C]">
                        Telepon &amp; WhatsApp Siaga 24 Jam
                      </p>
                      <p className="mt-1 text-xl font-extrabold tracking-tight text-[#0B2545]">
                        {siteConfig.contact.whatsappDisplay}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        Pilih panggilan seluler langsung untuk kondisi mendesak
                        atau chat WhatsApp untuk koordinasi rute dan lokasi.
                      </p>

                      <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                        <a
                          href={siteConfig.contact.telHref}
                          className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[#DC2626] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#B91C1C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
                        >
                          <PhoneCall className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>Telepon Langsung</span>
                        </a>
                        <a
                          href={siteConfig.contact.emergencyHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[#15803D] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
                        >
                          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>Chat WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              {/* Official Email */}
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

              {/* Operational Base Address + Direct Maps Link */}
              <ScrollReveal variant="card" delayMs={160}>
                <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5">
                  <MapPin
                    className="mt-0.5 h-6 w-6 shrink-0 text-[#0369A1]"
                    aria-hidden="true"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold uppercase tracking-wide text-[#0369A1]">
                      Basis Operasional
                    </p>
                    <p className="mt-1 text-sm font-semibold leading-relaxed text-[#0B2545]">
                      {siteConfig.contact.address}
                    </p>
                    <a
                      href={siteConfig.contact.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 inline-flex min-h-9 items-center gap-1.5 text-xs font-bold text-[#0369A1] transition-colors hover:text-[#075985] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0369A1]"
                    >
                      <span>Buka Petunjuk Arah di Google Maps</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </ScrollReveal>

              {/* Operational Hours */}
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

            {/* Right: Google Maps Embed + Preparation Checklist */}
            <div className="space-y-6 lg:col-span-7">
              <ScrollReveal
                variant="card"
                delayMs={100}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
              >
                <iframe
                  title="Lokasi Basis Operasional Surya Ambulance di Padangsari, Banyumanik, Semarang"
                  src={siteConfig.contact.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-[320px] w-full border-0 sm:h-[380px]"
                />
                <div className="flex flex-col items-start justify-between gap-3 border-t border-slate-100 bg-[#F8FBFF] px-5 py-4 sm:flex-row sm:items-center">
                  <p className="text-sm font-semibold text-[#0B2545]">
                    Butuh estimasi rute atau armada segera?
                  </p>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={siteConfig.contact.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0B2545] transition-colors hover:border-[#0369A1] hover:text-[#0369A1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0369A1]"
                    >
                      <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Buka Maps</span>
                    </a>
                    <a
                      href={buildWhatsappUrl(
                        "Halo Surya Ambulance, saya ingin berkonsultasi mengenai rute penjemputan dan ketersediaan armada."
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#0369A1] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#075985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0369A1]"
                    >
                      <MessageCircle
                        className="h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>Konsultasi via WhatsApp</span>
                    </a>
                  </div>
                </div>
              </ScrollReveal>

              {/* Quick Dispatch Checklist */}
              <ScrollReveal variant="card" delayMs={160}>
                <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 sm:p-6">
                  <h2 className="text-base font-extrabold text-[#0B2545]">
                    Informasi yang Perlu Disiapkan Saat Menghubungi
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    Agar tim kami dapat menyiapkan unit yang sesuai dengan lebih
                    cepat, siapkan rincian singkat berikut:
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {preparationChecklist.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#0369A1]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
