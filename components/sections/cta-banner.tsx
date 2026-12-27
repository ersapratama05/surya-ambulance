import Link from "next/link";
import { PhoneCall, CalendarCheck, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Reveal } from "@/components/motion/reveal";

export function CtaBanner() {
  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    "Halo Surya Ambulance, saya ingin memesan atau berkonsultasi mengenai layanan ambulans."
  )}`;

  return (
    <section className="bg-white pb-16 sm:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="overflow-hidden rounded-3xl bg-[#0B2545] px-6 py-10 text-white shadow-lg sm:px-12 sm:py-14">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-3">
                <p className="text-xs font-bold uppercase tracking-widest text-sky-300">
                  Siap Membantu Kebutuhan Anda
                </p>
                <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                  Butuh Ambulans Segera atau Ingin Menjadwalkan Transportasi Medis?
                </h2>
                <p className="max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                  Tim Surya Ambulance siap membantu koordinasi penjemputan darurat
                  maupun pengantaran pasien terencana dengan aman dan nyaman.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:flex-col xl:flex-row lg:justify-end">
                <a
                  href={siteConfig.contact.emergencyHref}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#DC2626] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#B91C1C]"
                >
                  <PhoneCall className="h-4 w-4" aria-hidden="true" />
                  <span>Panggilan Darurat</span>
                </a>
                <Link
                  href="/booking"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#0284C7] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#0369A1]"
                >
                  <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Booking Online</span>
                </Link>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
