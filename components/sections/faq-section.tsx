import Link from "next/link";
import { siteConfig } from "@/config/site";
import { FaqAccordion } from "@/components/ui/accordion";
import { Reveal } from "@/components/motion/reveal";
import { buttonVariants } from "@/components/ui/button";

export function FaqSection() {
  return (
    <section id="faq" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-4">
            <Reveal>
              <p className="text-xs font-bold uppercase tracking-widest text-[#0284C7]">
                Pertanyaan Umum
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0B2545] sm:text-3xl">
                Informasi yang Sering Ditanyakan
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Masih ada hal yang perlu dikonfirmasi mengenai jadwal, rute, atau
                kebutuhan transportasi pasien? Hubungi tim kami secara langsung.
              </p>
              <div className="pt-2">
                <Link
                  href="/kontak"
                  className={buttonVariants({ variant: "outline", size: "default" })}
                >
                  Tanya Tim Kami
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <Reveal delay={0.05}>
              <FaqAccordion items={siteConfig.faqs} />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
