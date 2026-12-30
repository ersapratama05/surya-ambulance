import { MapPinned, Route, Plane, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

const REGION_META = [
  { icon: MapPinned, mode: "Jalur Darat" },
  { icon: Route, mode: "Darat & Laut" },
  { icon: Plane, mode: "Udara & Laut" },
  { icon: ShieldCheck, mode: "Siaga Lokasi" },
] as const;

export function ServiceAreasAndProcess() {
  return (
    <section
      id="jangkauan"
      className="scroll-mt-18 bg-white py-8 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal
          variant="left"
          className="flex flex-col justify-between gap-1.5 sm:flex-row sm:items-end"
        >
          <div className="max-w-2xl">
            <h2 className="text-xl font-extrabold tracking-tight text-[#0B2545] sm:text-2xl">
              Jangkauan Seluruh Indonesia
            </h2>
            <p className="mt-1 text-pretty text-[13px] leading-relaxed text-slate-600 sm:text-sm">
              Melayani penjemputan dalam kota, rujukan lintas provinsi, hingga
              pengiriman antar pulau.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-5 grid grid-cols-1 divide-y divide-slate-200/75 border-t border-slate-200/75 pt-4 sm:mt-8 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-7 sm:divide-y-0 sm:border-t-0 sm:pt-0 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-slate-200/80">
          {siteConfig.serviceAreas.map((area, idx) => {
            const meta = REGION_META[idx] ?? REGION_META[0];
            const Icon = meta.icon;

            return (
              <ScrollReveal
                key={area.region}
                variant="up"
                delayMs={idx * 70}
                className="py-4 first:pt-0 last:pb-0 sm:py-0 lg:px-6 lg:first:pl-0 lg:last:pr-0"
              >
                <article className="flex h-full flex-col">
                  <div className="flex items-center gap-2">
                    <Icon
                      className="h-4 w-4 shrink-0 text-[#0369A1] sm:h-5 sm:w-5"
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                    <span className="text-[11px] font-bold tracking-wide text-[#0369A1] uppercase">
                      {meta.mode}
                    </span>
                  </div>

                  <h3 className="mt-2 text-[15px] font-bold leading-snug text-[#0B2545] sm:mt-3 sm:text-base">
                    {area.region}
                  </h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-slate-600 sm:mt-1.5 sm:text-sm">
                    {area.coverage}
                  </p>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
