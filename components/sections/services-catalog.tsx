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
  ChevronRight,
  Check,
  X,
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
  const [selectedService, setSelectedService] =
    React.useState<ServiceItem | null>(null);
  const dialogRef = React.useRef<HTMLDialogElement>(null);
  const pressedOutsideRef = React.useRef(false);

  const filteredServices = React.useMemo(() => {
    if (activeFilter === "Semua") return siteConfig.services;
    return siteConfig.services.filter((s) => s.category === activeFilter);
  }, [activeFilter]);

  React.useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selectedService && !dialog.open) {
      dialog.showModal();
    } else if (!selectedService && dialog.open) {
      dialog.close();
    }
  }, [selectedService]);

  const closeServiceModal = () => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    } else {
      setSelectedService(null);
    }
  };

  const isPointerOutsideDialog = (
    e: React.PointerEvent<HTMLDialogElement>,
    dialog: HTMLDialogElement
  ) => {
    const rect = dialog.getBoundingClientRect();
    return (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    );
  };

  const SelectedIcon = selectedService
    ? iconMap[selectedService.iconName]
    : null;
  const selectedIsEmergency = selectedService?.category === "Darurat";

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
              Pilih layanan untuk melihat detail dan pesan via WhatsApp.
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

        {/* Clean Interactive Service Cards — click any card to open Service Detail Modal */}
        <div className="mt-6 grid grid-cols-1 gap-3.5 sm:mt-7 sm:gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {filteredServices.map((service, index) => {
            const Icon = iconMap[service.iconName];
            const isEmergency = service.category === "Darurat";

            return (
              <ScrollReveal
                key={`${activeFilter}-${service.id}`}
                variant="card"
                delayMs={Math.min(index, 5) * 60}
                className="h-full"
              >
                <button
                  type="button"
                  onClick={() => setSelectedService(service)}
                  className={cn(
                    "group flex h-full w-full items-start gap-3.5 rounded-2xl border bg-white p-5 text-left shadow-[0_2px_10px_rgba(11,37,69,0.04)] transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(11,37,69,0.08)] focus-visible:outline-2 focus-visible:outline-offset-2",
                    isEmergency
                      ? "border-red-200/90 border-t-2 border-t-[#DC2626] hover:border-[#DC2626]/70 focus-visible:outline-[#DC2626]"
                      : "border-sky-100/90 hover:border-[#0369A1]/60 focus-visible:outline-[#0369A1]"
                  )}
                >
                  <Icon
                    className={cn(
                      "mt-0.5 h-7 w-7 shrink-0 transition-transform duration-200 group-hover:scale-105",
                      isEmergency ? "text-[#DC2626]" : "text-[#0369A1]"
                    )}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />

                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h2 className="text-[15px] font-bold leading-snug text-[#0B2545] transition-colors group-hover:text-[#0369A1] sm:text-base">
                        {service.title}
                      </h2>
                      <ChevronRight
                        className="mt-0.5 h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#0369A1]"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600 sm:text-sm">
                      {service.summary}
                    </p>
                  </div>
                </button>
              </ScrollReveal>
            );
          })}
        </div>
      </div>

      {/* Native accessible Service Detail Modal (matches Beranda) */}
      <dialog
        ref={dialogRef}
        aria-labelledby="catalog-service-modal-title"
        closedby="any"
        onClose={() => setSelectedService(null)}
        onPointerDown={(e) => {
          const dialog = dialogRef.current;
          if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;
          pressedOutsideRef.current = isPointerOutsideDialog(e, dialog);
        }}
        onPointerUp={(e) => {
          const dialog = dialogRef.current;
          if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;
          if (pressedOutsideRef.current && isPointerOutsideDialog(e, dialog)) {
            closeServiceModal();
          }
          pressedOutsideRef.current = false;
        }}
        className="m-auto w-[calc(100%-2rem)] max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white p-0 shadow-2xl"
      >
        {selectedService && SelectedIcon && (
          <div>
            {/* Modal Header */}
            <div
              className={
                selectedIsEmergency
                  ? "flex items-center justify-between gap-4 border-b border-red-100 bg-red-50/40 px-5 py-4 sm:px-7 sm:py-5"
                  : "flex items-center justify-between gap-4 border-b border-sky-100 bg-[#F8FBFF] px-5 py-4 sm:px-7 sm:py-5"
              }
            >
              <div className="flex items-center gap-3.5">
                <SelectedIcon
                  className={
                    selectedIsEmergency
                      ? "h-8 w-8 shrink-0 text-[#DC2626]"
                      : "h-8 w-8 shrink-0 text-[#0369A1]"
                  }
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <h1
                  id="catalog-service-modal-title"
                  className="text-lg font-extrabold leading-tight text-[#0B2545] sm:text-xl"
                >
                  {selectedService.title}
                </h1>
              </div>

              <button
                type="button"
                onClick={closeServiceModal}
                aria-label="Tutup detail layanan"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0369A1]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="space-y-5 px-5 py-5 sm:px-7 sm:py-6">
              <p className="text-sm leading-relaxed text-slate-700 sm:text-[15px]">
                {selectedService.description}
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200/80 bg-[#F8FBFF]/75 p-4">
                  <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#0B2545]">
                    Cocok untuk
                  </h2>
                  <ul className="mt-2.5 space-y-2 text-sm leading-snug text-slate-700">
                    {selectedService.suitableFor.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#0369A1]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-slate-200/80 bg-[#F8FBFF]/75 p-4">
                  <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#0B2545]">
                    Kesiapan Unit
                  </h2>
                  <ul className="mt-2.5 space-y-2 text-sm leading-snug text-slate-700">
                    {selectedService.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#0369A1]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-end border-t border-slate-200/80 bg-slate-50/70 px-5 py-4 sm:px-7">
              <a
                href={buildWhatsappUrl(
                  selectedIsEmergency
                    ? `Halo Surya Ambulance, saya membutuhkan layanan ${selectedService.title} segera. Mohon bantuannya.`
                    : `Halo Surya Ambulance, saya ingin memesan layanan ${selectedService.title}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                autoFocus
                className={
                  selectedIsEmergency
                    ? "inline-flex min-h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#DC2626] px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#B91C1C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626] sm:w-auto"
                    : "inline-flex min-h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#0369A1] px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#075985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0369A1] sm:w-auto"
                }
              >
                <MessageCircle
                  className="h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
                <span>
                  {selectedIsEmergency
                    ? "Panggil Darurat via WhatsApp"
                    : "Pesan via WhatsApp"}
                </span>
              </a>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
