import { MessageCircle } from "lucide-react";
import { siteConfig, buildWhatsappUrl } from "@/config/site";
import { FaqAccordion } from "@/components/ui/accordion";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export function FaqSection() {
  return (
    <section id="faq" className="scroll-mt-18 bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          <ScrollReveal variant="left" className="space-y-5 lg:col-span-4">
            <div className="space-y-2">
              <h2 className="text-xl font-extrabold tracking-tight text-[#0B2545] sm:text-2xl">
                Pertanyaan Umum
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                Jawaban singkat seputar jadwal siaga 24 jam, rute luar kota, dan
                persiapan pemesanan.
              </p>
            </div>

            <div className="rounded-2xl border border-sky-200/80 bg-[#F7FBFF] p-5">
              <p className="text-sm font-bold text-[#0B2545]">
                Masih ada pertanyaan lain?
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Tim siaga kami siap membantu konsultasi rute dan kebutuhan medis
                Anda.
              </p>
              <a
                href={buildWhatsappUrl(
                  "Halo Surya Ambulance, saya ingin bertanya mengenai layanan dan estimasi rute."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-full border border-sky-200 bg-white px-4 py-2 text-xs font-bold text-[#0369A1] shadow-[0_1px_2px_rgba(11,37,69,0.04)] transition-colors hover:border-[#0369A1] hover:bg-[#0369A1] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0369A1]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Tanya via WhatsApp</span>
              </a>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="card" delayMs={80} className="lg:col-span-8">
            <FaqAccordion items={siteConfig.faqs} />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
