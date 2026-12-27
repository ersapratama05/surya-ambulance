import { MapPinned } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Reveal } from "@/components/motion/reveal";

export function ServiceAreasAndProcess() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          {/* Area Layanan */}
          <div className="lg:col-span-5 space-y-6">
            <Reveal>
              <p className="text-xs font-bold uppercase tracking-widest text-[#0284C7]">
                Jangkauan Operasional
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0B2545] sm:text-3xl">
                Area Layanan Kami
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Cakupan wilayah operasional dapat dikonfirmasi langsung sesuai
                lokasi penjemputan dan rumah sakit tujuan Anda.
              </p>
            </Reveal>

            <div className="space-y-3">
              {siteConfig.serviceAreas.map((area, idx) => (
                <Reveal key={area.region} delay={idx * 0.04}>
                  <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                    <MapPinned
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#0284C7]"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-sm font-bold text-[#0B2545]">
                        {area.region}
                      </h3>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                        {area.coverage}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Proses Pemesanan */}
          <div className="lg:col-span-7 space-y-6">
            <Reveal>
              <p className="text-xs font-bold uppercase tracking-widest text-[#0284C7]">
                Alur Pemesanan
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0B2545] sm:text-3xl">
                Proses Pemesanan Ambulans yang Mudah
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Empat langkah ringkas dari konfirmasi awal hingga pengantaran pasien
                tiba dengan aman di tujuan.
              </p>
            </Reveal>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {siteConfig.bookingSteps.map((item, idx) => (
                <Reveal key={item.step} delay={idx * 0.05}>
                  <div className="h-full rounded-2xl border border-slate-200 bg-white p-5">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0B2545] text-xs font-bold text-white">
                      {item.step}
                    </span>
                    <h3 className="mt-3.5 text-base font-bold text-[#0B2545]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
