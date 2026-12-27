import { Quote } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/motion/reveal";

export function TestimonialsSection() {
  return (
    <section className="border-t border-slate-200/80 bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-2">
              <Badge variant="subtle">Contoh Testimoni (Placeholder)</Badge>
              <h2 className="text-2xl font-extrabold tracking-tight text-[#0B2545] sm:text-3xl">
                Gambaran Pengalaman Layanan
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                Bagian berikut merupakan teks contoh (placeholder) yang dapat diganti
                dengan ulasan resmi pelanggan setelah layanan berjalan.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {siteConfig.testimonials.map((item, idx) => (
            <Reveal key={item.author} delay={idx * 0.05}>
              <figure className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6">
                <div>
                  <Quote
                    className="h-6 w-6 text-sky-500/70"
                    aria-hidden="true"
                  />
                  <blockquote className="mt-4 text-sm leading-relaxed text-slate-700">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>
                <figcaption className="mt-6 border-t border-slate-100 pt-4">
                  <p className="text-sm font-bold text-[#0B2545]">{item.author}</p>
                  <p className="text-xs text-slate-500">{item.context}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
