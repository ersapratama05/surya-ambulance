import type { Metadata } from "next";
import { PhoneCall, MessageCircle, MapPin, Clock, Mail } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Badge } from "@/components/ui/badge";
import { ContactForm } from "@/components/forms/contact-form";
import { Reveal } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "Kontak Kami",
  description:
    "Hubungi Surya Ambulance Medical Service & Transport melalui telepon darurat, WhatsApp, email, atau formulir permintaan informasi.",
};

export default function KontakPage() {
  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    "Halo Surya Ambulance, saya ingin menghubungi tim layanan."
  )}`;

  const hasMapEmbed = Boolean(siteConfig.contact.googleMapsEmbedUrl);

  return (
    <>
      <section className="border-b border-slate-200 bg-slate-50 py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <Badge variant="medical">Hubungi Kami</Badge>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#0B2545] sm:text-4xl">
              Kontak &amp; Informasi Operasional
            </h1>
            <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
              Untuk kebutuhan mendesak, silakan langsung gunakan tombol telepon atau
              WhatsApp. Anda juga dapat mengirimkan pertanyaan melalui formulir di
              bawah ini.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Contact Info Cards */}
            <div className="lg:col-span-5 space-y-4">
              <Reveal>
                <div className="rounded-2xl border border-red-200 bg-red-50/70 p-6">
                  <div className="flex items-start gap-3.5">
                    <PhoneCall
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#DC2626]"
                      aria-hidden="true"
                    />
                    <div className="space-y-1">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#DC2626]">
                        Nomor Telepon &amp; Darurat
                      </p>
                      <a
                        href={siteConfig.contact.phoneHref}
                        className="block text-lg font-extrabold text-[#0B2545] hover:underline"
                      >
                        {siteConfig.contact.phoneDisplay}
                      </a>
                      <p className="text-xs text-slate-600">
                        Ketuk nomor di atas untuk melakukan panggilan langsung.
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.04}>
                <div className="rounded-2xl border border-slate-200 bg-white p-6">
                  <div className="flex items-start gap-3.5">
                    <MessageCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600"
                      aria-hidden="true"
                    />
                    <div className="space-y-1">
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        WhatsApp
                      </p>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-base font-bold text-[#0B2545] hover:text-[#0284C7]"
                      >
                        {siteConfig.contact.whatsappDisplay}
                      </a>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
                  <div className="flex items-start gap-3.5">
                    <Mail
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#0284C7]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Email
                      </p>
                      <p className="text-sm font-semibold text-[#0B2545]">
                        {siteConfig.contact.email}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 border-t border-slate-100 pt-4">
                    <Clock
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#0284C7]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Jam Operasional (Placeholder)
                      </p>
                      <p className="text-sm font-medium text-slate-700">
                        {siteConfig.contact.operationalHours}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 border-t border-slate-100 pt-4">
                    <MapPin
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#0284C7]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Alamat Operasional
                      </p>
                      <p className="text-sm leading-relaxed text-slate-700">
                        {siteConfig.contact.address}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7">
              <Reveal delay={0.06}>
                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
                  <h2 className="text-xl font-extrabold text-[#0B2545] sm:text-2xl">
                    Formulir Permintaan Layanan &amp; Pertanyaan
                  </h2>
                  <p className="mt-1.5 mb-6 text-sm text-slate-600">
                    Sampaikan pertanyaan atau kebutuhan layanan Anda, dan lanjutkan
                    pengiriman via WhatsApp untuk respons cepat.
                  </p>
                  <ContactForm />
                </div>
              </Reveal>
            </div>
          </div>

          {/* Configurable Google Maps Embed */}
          <div className="mt-12">
            <Reveal>
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-50">
                {hasMapEmbed ? (
                  <iframe
                    src={siteConfig.contact.googleMapsEmbedUrl}
                    title="Lokasi Surya Ambulance Medical Service & Transport"
                    className="h-80 w-full border-0 sm:h-96"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                ) : (
                  <div className="flex h-64 flex-col items-center justify-center px-6 text-center">
                    <MapPin
                      className="h-8 w-8 text-[#0284C7]"
                      aria-hidden="true"
                    />
                    <h3 className="mt-3 text-base font-bold text-[#0B2545]">
                      Peta Lokasi Google Maps (Siap Dikonfigurasi)
                    </h3>
                    <p className="mt-1.5 max-w-lg text-sm text-slate-600">
                      Setelah alamat pangkalan resmi tersedia, tambahkan URL embed
                      Google Maps pada{" "}
                      <code className="rounded bg-slate-200 px-1.5 py-0.5 text-xs">
                        config/site.ts
                      </code>{" "}
                      (<code className="text-xs">googleMapsEmbedUrl</code>) untuk
                      menampilkan peta interaktif di sini.
                    </p>
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
