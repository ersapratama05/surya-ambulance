"use client";

import * as React from "react";
import {
  Siren,
  TriangleAlert,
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
  ArrowRight,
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
  TriangleAlert,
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
    <section className="border-b border-sky-100/90 bg-[#F7FBFF] pt-22 pb-12 sm:pt-26 sm:pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Refined header + high-contrast unified segmented capsule filter */}
        <div className="hero-animate flex flex-col justify-between gap-4 lg:flex-row lg:items-end lg:gap-8">
          <div className="max-w-xl space-y-1.5">
            <h1 className="hero-anim-title text-[clamp(1.5rem,1.2rem+1.4vw,2.25rem)] font-extrabold leading-[1.15] tracking-tight text-[#0B2545]">
              Layanan{" "}
              <span className="text-[#0369A1]">Transportasi Medis</span>
            </h1>
            <p className="hero-anim-desc text-pretty text-[13px] leading-relaxed text-slate-600 sm:text-base">
              Pilih layanan untuk pesan langsung via WhatsApp.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter kategori layanan"
            className="inline-flex w-full items-center justify-between rounded-full border border-sky-200/80 bg-white p-1 shadow-[0_2px_8px_rgba(11,37,69,0.05)] sm:w-auto sm:justify-start sm:gap-1"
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
                    "inline-flex min-h-9 flex-1 items-center justify-center whitespace-nowrap rounded-full px-2.5 py-1.5 text-xs transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0369A1] sm:min-h-9 sm:flex-none sm:px-4 sm:text-sm",
                    selected
                      ? "bg-[#0B2545] font-bold text-white shadow-xs"
                      : "font-medium text-slate-600 hover:text-[#0B2545]"
                  )}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Service Cards: crisp white cards lifted over #F7FBFF with subtle emergency accent */}
        <div className="mt-6 grid grid-cols-1 gap-3.5 sm:mt-7 sm:gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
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
                    "flex h-full flex-col justify-between rounded-2xl border bg-white p-4 shadow-[0_2px_10px_rgba(11,37,69,0.04)] transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(11,37,69,0.08)] sm:p-5",
                    isEmergency
                      ? "border-red-200/90 border-t-2 border-t-[#DC2626] hover:border-[#DC2626]/70"
                      : "border-sky-100/90 hover:border-[#0369A1]/50"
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

                  <div
                    className={cn(
                      "mt-4",
                      !isEmergency && "border-t border-slate-100 pt-3"
                    )}
                  >
                    {isEmergency ? (
                      <a
                        href={buildWhatsappUrl(
                          `Halo Surya Ambulance, saya membutuhkan layanan ${service.title} segera. Mohon bantuannya.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#DC2626] px-4 py-2 text-[13px] font-bold text-white transition-colors hover:bg-[#B91C1C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626] sm:text-sm"
                      >
                        <MessageCircle
                          className="h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                        <span>Panggil Darurat WA</span>
                      </a>
                    ) : (
                      <a
                        href={buildWhatsappUrl(
                          `Halo Surya Ambulance, saya ingin memesan layanan ${service.title}.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex min-h-9 w-full items-center justify-between rounded-lg py-1 text-[13px] font-bold text-[#0369A1] transition-colors hover:text-[#0B2545] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0369A1] sm:text-sm"
                      >
                        <span className="inline-flex items-center gap-2">
                          <MessageCircle
                            className="h-4 w-4 shrink-0"
                            aria-hidden="true"
                          />
                          <span>Pesan via WhatsApp</span>
                        </span>
                        <ArrowRight
                          className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    )}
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
