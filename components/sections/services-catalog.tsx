"use client";

import * as React from "react";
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
  Check,
  ChevronDown,
  MessageCircle,
} from "lucide-react";
import { siteConfig, buildWhatsappUrl, type ServiceItem } from "@/config/site";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { cn } from "@/lib/utils";

type ServiceFilter = "Semua" | ServiceItem["category"];

const FILTERS: { value: ServiceFilter; label: string }[] = [
  { value: "Semua", label: "Semua" },
  { value: "Darurat", label: "Darurat" },
  { value: "Non-Darurat", label: "Non-Darurat" },
  { value: "Khusus", label: "Khusus" },
];

const iconMap: Record<
  ServiceItem["iconName"],
  React.ComponentType<{ className?: string; strokeWidth?: number }>
> = {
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

export function ServicesCatalog() {
  const [activeFilter, setActiveFilter] =
    React.useState<ServiceFilter>("Semua");
  const [expandedCards, setExpandedCards] = React.useState<
    Record<string, boolean>
  >({});

  const toggleCardHighlights = (id: string) => {
    setExpandedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredServices = React.useMemo(() => {
    if (activeFilter === "Semua") return siteConfig.services;
    return siteConfig.services.filter((s) => s.category === activeFilter);
  }, [activeFilter]);

  return (
    <section className="bg-gradient-to-b from-[#F4F9FF]/75 via-white to-white pt-21 pb-10 sm:pt-25 sm:pb-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Compact header + single-row filter tabs on mobile & desktop */}
        <div className="hero-animate flex flex-col justify-between gap-3.5 lg:flex-row lg:items-end lg:gap-4">
          <div className="max-w-xl space-y-1">
            <h1 className="hero-anim-title text-[22px] font-extrabold leading-tight tracking-tight text-[#0B2545] sm:text-3xl">
              Layanan Transportasi Medis
            </h1>
            <p className="hero-anim-desc text-[13px] leading-relaxed text-slate-600 sm:text-base">
              Pilih layanan sesuai kebutuhan untuk pesan langsung via WhatsApp.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter kategori layanan"
            className="flex flex-nowrap items-center gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap sm:gap-2 sm:overflow-visible sm:pb-0"
          >
            {FILTERS.map((filter) => {
              const selected = activeFilter === filter.value;
              return (
                <button
                  key={filter.value}
                  type="button"
                  aria-pressed={selected}
                  onClick={(e) => {
                    if (e.detail > 0) e.currentTarget.blur();
                    setActiveFilter(filter.value);
                  }}
                  className={cn(
                    "inline-flex min-h-9 shrink-0 items-center whitespace-nowrap rounded-full border px-3 py-1 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0369A1] sm:min-h-10 sm:px-4 sm:py-1.5 sm:text-sm",
                    selected
                      ? "border-[#0B2545] bg-[#0B2545] text-white"
                      : "border-slate-200 bg-white text-slate-700 hover:border-[#0369A1] hover:text-[#0369A1]"
                  )}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Service Cards: clean 1-col on mobile (no bullet clutter), 2-col tablet, 3-col desktop */}
        <div className="mt-5 grid grid-cols-1 gap-3.5 sm:mt-6 sm:gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {filteredServices.map((service, index) => {
            const Icon = iconMap[service.iconName];
            const isEmergency = service.category === "Darurat";
            const isExpanded = Boolean(expandedCards[service.id]);
            const highlightsId = `service-highlights-${service.id}`;

            return (
              <ScrollReveal
                key={`${activeFilter}-${service.id}`}
                variant="card"
                delayMs={Math.min(index, 5) * 60}
                className="h-full"
              >
                <article
                  className={cn(
                    "flex h-full flex-col justify-between rounded-2xl border bg-white p-4 shadow-[0_1px_3px_rgba(11,37,69,0.04)] transition-[border-color,box-shadow] duration-200 hover:shadow-md sm:p-5",
                    isEmergency
                      ? "border-red-200 bg-red-50/20 hover:border-[#DC2626]/70"
                      : "border-slate-200/90 hover:border-[#0369A1]/70"
                  )}
                >
                  <div>
                    <div className="flex items-start gap-3">
                      <Icon
                        className={cn(
                          "mt-0.5 h-6 w-6 shrink-0 sm:h-7 sm:w-7",
                          isEmergency ? "text-[#DC2626]" : "text-[#0369A1]"
                        )}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <div className="min-w-0 flex-1">
                        <h2 className="text-[15px] font-bold leading-snug text-[#0B2545] sm:text-base">
                          {service.title}
                        </h2>
                        <p className="mt-1 text-[13px] leading-relaxed text-slate-600 sm:text-sm">
                          {service.summary}
                        </p>
                      </div>
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        aria-controls={highlightsId}
                        aria-label={
                          isExpanded
                            ? `Tutup detail ${service.title}`
                            : `Lihat detail ${service.title}`
                        }
                        onClick={() => toggleCardHighlights(service.id)}
                        className={cn(
                          "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0369A1] sm:hidden",
                          isExpanded
                            ? "border-[#0369A1] bg-[#0369A1] text-white"
                            : "border-slate-200 bg-slate-50 text-slate-600 hover:border-sky-200 hover:bg-sky-50 hover:text-[#0369A1]"
                        )}
                      >
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 transition-transform duration-200",
                            isExpanded && "rotate-180"
                          )}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    {/* Mobile expandable facility highlights */}
                    <div
                      id={highlightsId}
                      className={cn(
                        "grid transition-[grid-template-rows,opacity] duration-200 ease-out sm:hidden",
                        isExpanded
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      )}
                    >
                      <div className="overflow-hidden">
                        <ul className="mt-3 space-y-1.5 border-t border-slate-100 pt-2.5 text-xs leading-relaxed text-slate-600">
                          {service.highlights.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <Check
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0369A1]"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Desktop & tablet always-visible highlights */}
                    <ul className="mt-3.5 hidden space-y-1.5 border-t border-slate-100 pt-3.5 text-xs leading-relaxed text-slate-600 sm:block">
                      {service.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0369A1]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-3.5 sm:mt-4 sm:pt-1">
                    <a
                      href={buildWhatsappUrl(
                        isEmergency
                          ? "Halo Surya Ambulance, saya membutuhkan layanan Ambulance Emergency segera. Mohon bantuannya."
                          : `Halo Surya Ambulance, saya ingin memesan layanan ${service.title}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        "inline-flex min-h-10 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-[13px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 sm:text-sm",
                        isEmergency
                          ? "bg-[#DC2626] text-white hover:bg-[#B91C1C] focus-visible:outline-[#DC2626]"
                          : "border border-sky-200 bg-[#F8FBFF] text-[#0369A1] hover:border-[#0369A1] hover:bg-[#0369A1] hover:text-white focus-visible:outline-[#0369A1]"
                      )}
                    >
                      <MessageCircle
                        className="h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>
                        {isEmergency
                          ? "Panggil Darurat WA"
                          : "Pesan via WhatsApp"}
                      </span>
                    </a>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
