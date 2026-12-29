import Link from "next/link";
import Image from "next/image";
import {
  MessageCircle,
  ShieldCheck,
  MapPinned,
  ReceiptText,
  ArrowRight,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

const advantageIcons = [MessageCircle, ShieldCheck, MapPinned, ReceiptText];

export function FleetAndAdvantages() {
  return (
    <section
      id="tentang-kami"
      className="scroll-mt-18 relative overflow-hidden border-y border-sky-100/90 bg-[#F7FBFF] py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left column: aligned to max-w-7xl margin, feathered on all edges to melt seamlessly into #F7FBFF */}
          <ScrollReveal variant="left" className="lg:col-span-5">
            <div className="relative aspect-[16/11] w-full overflow-hidden">
              <Image
                src="/images/petugas-surya.webp"
                alt="Petugas Surya Ambulance berseragam resmi menyiapkan tandu di bagian belakang unit ambulans"
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover object-[50%_20%]"
              />
              {/* Feathered edges melting into #F7FBFF so there is no rectangular box outline */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F7FBFF] via-transparent via-18% to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-l from-[#F7FBFF] via-transparent via-22% to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F7FBFF] via-transparent via-18% to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#F7FBFF] via-transparent via-22% to-transparent"
              />
            </div>
          </ScrollReveal>

          {/* Right column: aligned to the same max-w-7xl right margin */}
          <div className="lg:col-span-7">
            <ScrollReveal variant="up" className="space-y-2.5">
              <h2 className="text-2xl font-extrabold tracking-tight text-[#0B2545] sm:text-3xl">
                Tentang Surya Ambulance
              </h2>
              <p className="max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Berbasis di Semarang dan siaga 24 jam, kami melayani ambulans
                darurat, antar jemput pasien, rujukan antar kota, hingga layanan
                kedukaan ke seluruh Indonesia.
              </p>
            </ScrollReveal>

            <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {siteConfig.advantages.map((item, idx) => {
                const Icon = advantageIcons[idx] ?? ShieldCheck;
                return (
                  <ScrollReveal
                    key={item.title}
                    variant="card"
                    delayMs={idx * 80}
                    className="h-full"
                  >
                    <div className="flex h-full items-start gap-3 rounded-xl border border-sky-100/90 bg-white/95 p-4 shadow-[0_1px_3px_rgba(11,37,69,0.04)]">
                      <Icon
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#0369A1]"
                        strokeWidth={1.85}
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <h3 className="text-sm font-bold text-[#0B2545]">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>

            <div className="mt-5">
              <Link
                href="/tentang-kami"
                className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#0369A1] transition-colors hover:text-[#0B2545] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0369A1]"
              >
                <span>Selengkapnya tentang Surya Ambulance</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
