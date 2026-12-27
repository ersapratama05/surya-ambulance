import Link from "next/link";
import {
  Siren,
  HeartPulse,
  Truck,
  ArrowRightLeft,
  MapPin,
  ShieldCheck,
  Home,
  Plane,
  HeartHandshake,
  Stethoscope,
  ArrowRight,
} from "lucide-react";
import { siteConfig, type ServiceItem } from "@/config/site";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/motion/reveal";

const iconMap: Record<ServiceItem["iconName"], React.ComponentType<{ className?: string }>> = {
  Siren,
  HeartPulse,
  Truck,
  ArrowRightLeft,
  MapPin,
  ShieldCheck,
  Home,
  Plane,
  HeartHandshake,
  Stethoscope,
};

export function ServicesOverview() {
  return (
    <section id="layanan" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-widest text-[#0284C7]">
                Layanan Utama
              </p>
              <h2 className="text-2xl font-extrabold tracking-tight text-[#0B2545] sm:text-3xl">
                Solusi Transportasi Medis untuk Berbagai Kebutuhan
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                Kami menyediakan layanan ambulans darurat, non-darurat, hingga
                dukungan medis acara yang terkoordinasi rapi.
              </p>
            </div>
            <Link
              href="/layanan"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] hover:text-[#0369A1] transition-colors"
            >
              <span>Lihat Detail Semua Layanan</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {siteConfig.services.map((service, idx) => {
            const Icon = iconMap[service.iconName];
            const isEmergency = service.category === "Darurat";

            return (
              <Reveal key={service.id} delay={idx * 0.04}>
                <article className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-200 hover:border-sky-300 hover:shadow-md">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={
                          isEmergency
                            ? "flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-[#DC2626]"
                            : "flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-[#0284C7]"
                        }
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <Badge variant={isEmergency ? "emergency" : "medical"}>
                        {service.category}
                      </Badge>
                    </div>

                    <h3 className="mt-5 text-lg font-bold text-[#0B2545] group-hover:text-[#0284C7] transition-colors">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {service.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                    <Link
                      href={`/layanan#${service.slug}`}
                      className="text-xs font-semibold text-[#0B2545] hover:text-[#0284C7] transition-colors"
                    >
                      Pelajari Layanan
                    </Link>
                    <Link
                      href={`/booking?layanan=${encodeURIComponent(service.title)}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0284C7] hover:text-[#0369A1] transition-colors"
                    >
                      <span>Pesan</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
