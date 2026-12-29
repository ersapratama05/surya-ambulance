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
      className="scroll-mt-18 border-y border-sky-100 bg-[#F7FBFF] py-12 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal
          variant="left"
          className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end"
        >
          <div className="max-w-2xl">
            <h2 className="text-xl font-extrabold tracking-tight text-[#0B2545] sm:text-2xl">
              Jangkauan Seluruh Indonesia
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Melayani penjemputan dalam kota, rujukan lintas provinsi, hingga
              pengiriman antar pulau.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.serviceAreas.map((area, idx) => {
            const meta = REGION_META[idx] ?? REGION_META[0];
            const Icon = meta.icon;

            return (
              <ScrollReveal
                key={area.region}
                variant="card"
                delayMs={idx * 70}
                className="h-full"
              >
                <article className="flex h-full flex-col rounded-2xl border border-sky-100/90 border-t-2 border-t-[#0369A1] bg-white p-5 shadow-[0_2px_10px_rgba(11,37,69,0.03)]">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      aria-hidden="true"
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#0369A1]"
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-[11px] font-bold tracking-wide text-[#0369A1] uppercase">
                      {meta.mode}
                    </span>
                  </div>

                  <h3 className="mt-4 text-base font-bold leading-snug text-[#0B2545]">
                    {area.region}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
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
