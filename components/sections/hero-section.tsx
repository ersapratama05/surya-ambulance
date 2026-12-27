import Image from "next/image";
import Link from "next/link";
import { PhoneCall, ArrowRight, ShieldCheck, Clock, HeartHandshake } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-slate-200/80 bg-slate-50/70">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Copy & CTAs */}
          <div className="lg:col-span-6 space-y-6">
            <Reveal>
              <Badge variant="medical" className="px-3.5 py-1.5 text-xs">
                <ShieldCheck className="h-3.5 w-3.5 text-[#0284C7]" aria-hidden="true" />
                <span>Surya Ambulance Medical Service &amp; Transport</span>
              </Badge>
            </Reveal>

            <Reveal delay={0.05}>
              <h1 className="text-3xl font-extrabold leading-[1.15] tracking-tight text-[#0B2545] sm:text-4xl lg:text-[2.85rem]">
                Transportasi Medis &amp; Layanan Ambulans yang Sigap, Aman, dan Terpercaya.
              </h1>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Melayani kebutuhan ambulans darurat, pengantaran pasien non-darurat,
                rujukan antar rumah sakit, hingga perjalanan antar kota dan dukungan
                medis acara dengan kabin bersih serta kru yang mengutamakan kenyamanan pasien.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href={siteConfig.contact.emergencyHref}
                  className={buttonVariants({ variant: "emergency", size: "lg" })}
                >
                  <PhoneCall className="h-5 w-5" aria-hidden="true" />
                  <span>Panggilan Darurat</span>
                </a>
                <Link
                  href="/kontak"
                  className={buttonVariants({ variant: "default", size: "lg" })}
                >
                  <span>Hubungi Kami</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/booking"
                  className={buttonVariants({ variant: "outline", size: "lg" })}
                >
                  <span>Booking Terjadwal</span>
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="grid grid-cols-1 gap-4 border-t border-slate-200 pt-6 sm:grid-cols-3">
                <div className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#0284C7]" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-bold text-[#0B2545]">Respons Cepat</p>
                    <p className="text-xs text-slate-500">Koordinasi sigap saat dibutuhkan</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#0284C7]" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-bold text-[#0B2545]">Kabin Higienis</p>
                    <p className="text-xs text-slate-500">Tandu &amp; oksigen siap pakai</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <HeartHandshake className="mt-0.5 h-5 w-5 shrink-0 text-[#0284C7]" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-bold text-[#0B2545]">Penuh Kepedulian</p>
                    <p className="text-xs text-slate-500">Kenyamanan pasien prioritas utama</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right column: Authentic transparent HD fleet visual */}
          <div className="lg:col-span-6">
            <Reveal delay={0.1}>
              <div className="relative flex flex-col items-center">
                <div className="relative aspect-[17/12] w-full">
                  {/* Subtle studio floor shadow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-10 bottom-3 h-8 rounded-full bg-slate-900/15 blur-xl"
                  />
                  <Image
                    src="/images/ambulance-hero-transparent.webp"
                    alt="Armada Surya Ambulance Medical Service & Transport HD transparan"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-contain object-center drop-shadow-md"
                  />
                </div>

                <div className="mt-4 w-full rounded-2xl border border-slate-200/90 bg-[#0B2545] px-5 py-3.5 text-white shadow-md">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-sky-300">
                        Armada Operasional
                      </p>
                      <p className="text-sm font-bold">
                        Siap Melayani Dalam &amp; Luar Kota
                      </p>
                    </div>
                    <a
                      href={siteConfig.contact.emergencyHref}
                      className="shrink-0 rounded-lg bg-[#DC2626] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#B91C1C] transition-colors"
                    >
                      {siteConfig.contact.emergencyDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
