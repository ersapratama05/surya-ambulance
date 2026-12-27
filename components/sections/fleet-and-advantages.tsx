import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Reveal } from "@/components/motion/reveal";

export function FleetAndAdvantages() {
  return (
    <section className="border-y border-slate-200/80 bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left: Visual gallery of real fleet & interior */}
          <div className="lg:col-span-6">
            <Reveal>
              <div className="grid grid-cols-2 gap-4">
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                  <Image
                    src="/images/ambulance-interior.jpg"
                    alt="Interior kabin Surya Ambulance dilengkapi tandu pasien, tabung oksigen, kotak P3K, dan APAR"
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="grid grid-rows-2 gap-4">
                  <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                    <Image
                      src="/images/ambulance-hospital.jpg"
                      alt="Unit Surya Ambulance bersiaga di area penjemputan rumah sakit"
                      fill
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                    <Image
                      src="/images/medical-event-support.jpg"
                      alt="Tim medis Surya Ambulance siaga di tenda pertolongan pertama acara"
                      fill
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right: Keunggulan Perusahaan */}
          <div className="lg:col-span-6 space-y-6">
            <Reveal>
              <p className="text-xs font-bold uppercase tracking-widest text-[#0284C7]">
                Keunggulan Layanan
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0B2545] sm:text-3xl">
                Mengapa Mempercayakan Perjalanan Medis kepada Surya Ambulance?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Setiap perjalanan pasien membutuhkan ketenangan, kesiapan armada,
                dan komunikasi yang jelas bagi keluarga maupun tenaga medis terkait.
              </p>
            </Reveal>

            <div className="space-y-4 pt-2">
              {siteConfig.advantages.map((item, idx) => (
                <Reveal key={item.title} delay={idx * 0.05}>
                  <div className="flex items-start gap-3.5 rounded-xl border border-slate-200/80 bg-white p-4">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#0284C7]"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-sm font-bold text-[#0B2545] sm:text-base">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">
                        {item.description}
                      </p>
                    </div>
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
