import { MessageCircle } from "lucide-react";
import { siteConfig, buildWhatsappUrl } from "@/config/site";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export function CtaBanner() {
  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal
          variant="card"
          className="overflow-hidden rounded-3xl bg-[#0B2545] px-6 py-9 text-white shadow-md sm:px-10 sm:py-12"
        >
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="space-y-2.5 lg:col-span-7">
              <p className="text-sm font-bold text-sky-300">
                Siaga 24 Jam Seluruh Indonesia
              </p>
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                Butuh Ambulans Segera atau Jadwalkan Penjemputan?
              </h2>
              <p className="max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
                Tim Surya Ambulance siap membantu koordinasi penjemputan darurat
                maupun pengantaran pasien terencana via WhatsApp.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
              <a
                href={siteConfig.contact.emergencyHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#DC2626] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#B91C1C]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Darurat WhatsApp</span>
              </a>
              <a
                href={buildWhatsappUrl(
                  "Halo Surya Ambulance, saya ingin menjadwalkan layanan transportasi medis."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#0369A1] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#075985]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Jadwalkan via WA</span>
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
