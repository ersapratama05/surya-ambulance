"use client";

import * as React from "react";
import Link from "next/link";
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
  ArrowRight,
} from "lucide-react";
import { siteConfig, buildWhatsappUrl, type ServiceItem } from "@/config/site";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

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

interface ServicesOverviewProps {
  mode?: "preview" | "full";
}

export function ServicesOverview({ mode = "preview" }: ServicesOverviewProps) {
  const [selectedService, setSelectedService] =
    React.useState<ServiceItem | null>(null);
  const dialogRef = React.useRef<HTMLDialogElement>(null);
  const pressedOutsideRef = React.useRef(false);

  const visibleServices =
    mode === "preview"
      ? siteConfig.services.slice(0, 6)
      : siteConfig.services;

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
    <section
      id="layanan"
      className="scroll-mt-18 bg-white pt-6 pb-14 sm:pt-8 sm:pb-16 lg:pt-8 lg:pb-18"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal
          variant="up"
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div className="max-w-2xl space-y-1.5">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#0B2545] sm:text-3xl">
              {mode === "preview"
                ? "Layanan Transportasi Medis"
                : "Semua Layanan Surya Ambulance"}
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Pilih layanan untuk melihat detail fasilitas dan pesan langsung
              via WhatsApp.
            </p>
          </div>

          {mode === "preview" && (
            <Link
              href="/layanan"
              className="inline-flex min-h-11 shrink-0 items-center gap-2 self-start whitespace-nowrap rounded-full border border-[#0369A1] bg-white px-5 py-2.5 text-sm font-bold text-[#0369A1] transition-colors hover:bg-[#0369A1] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0369A1] sm:self-auto"
            >
              <span>Lihat Semua Layanan</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          )}
        </ScrollReveal>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:mt-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {visibleServices.map((service, index) => {
            const Icon = iconMap[service.iconName];
            const isEmergency = service.category === "Darurat";

            return (
              <ScrollReveal
                key={service.id}
                variant="card"
                delayMs={index * 70}
                className="h-full"
              >
                <button
                  type="button"
                  aria-haspopup="dialog"
                  onClick={() => setSelectedService(service)}
                  className={
                    isEmergency
                      ? "group flex h-full w-full items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-[0_1px_2px_rgba(11,37,69,0.04)] transition-[border-color,background-color,box-shadow,translate] duration-200 hover:-translate-y-0.5 hover:border-[#DC2626]/60 hover:bg-red-50/30 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
                      : "group flex h-full w-full items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-[0_1px_2px_rgba(11,37,69,0.04)] transition-[border-color,background-color,box-shadow,translate] duration-200 hover:-translate-y-0.5 hover:border-[#0369A1] hover:bg-[#F8FBFF] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0369A1]"
                  }
                >
                  <Icon
                    className={
                      isEmergency
                        ? "mt-0.5 h-8 w-8 shrink-0 text-[#DC2626] transition-transform duration-200 group-hover:scale-105"
                        : "mt-0.5 h-8 w-8 shrink-0 text-[#0369A1] transition-transform duration-200 group-hover:scale-105"
                    }
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3
                        className={
                          isEmergency
                            ? "text-base font-bold text-[#0B2545] transition-colors group-hover:text-[#DC2626]"
                            : "text-base font-bold text-[#0B2545] transition-colors group-hover:text-[#0369A1]"
                        }
                      >
                        {service.title}
                      </h3>
                      <ChevronRight
                        className={
                          isEmergency
                            ? "h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#DC2626]"
                            : "h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#0369A1]"
                        }
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {service.summary}
                    </p>
                  </div>
                </button>
              </ScrollReveal>
            );
          })}
        </div>
      </div>

      {/* Native accessible modal dialog for service details & WhatsApp booking */}
      <dialog
        ref={dialogRef}
        aria-labelledby="service-dialog-title"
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
        className="m-auto w-[calc(100%-2rem)] max-w-2xl overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-0 shadow-2xl shadow-[#0B2545]/20"
      >
        {selectedService && SelectedIcon && (
          <div>
            {/* Modal Header */}
            <div
              className={
                selectedIsEmergency
                  ? "flex items-center justify-between gap-4 border-b border-red-100 bg-red-50/45 px-5 py-4 sm:px-7 sm:py-5"
                  : "flex items-center justify-between gap-4 border-b border-sky-100 bg-[#F8FBFF] px-5 py-4 sm:px-7 sm:py-5"
              }
            >
              <div className="flex items-center gap-3.5 sm:gap-4">
                <SelectedIcon
                  className={
                    selectedIsEmergency
                      ? "h-8 w-8 shrink-0 text-[#DC2626] sm:h-9 sm:w-9"
                      : "h-8 w-8 shrink-0 text-[#0369A1] sm:h-9 sm:w-9"
                  }
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <h1
                  id="service-dialog-title"
                  className="text-lg font-extrabold leading-snug text-[#0B2545] sm:text-xl"
                >
                  {selectedService.title}
                </h1>
              </div>

              <button
                type="button"
                onClick={closeServiceModal}
                aria-label="Tutup detail layanan"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition-colors hover:border-slate-300 hover:bg-slate-100 hover:text-[#0B2545] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0369A1]"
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
