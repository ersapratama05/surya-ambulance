"use client";

import { MessageCircle, PhoneCall } from "lucide-react";
import { siteConfig } from "@/config/site";

export function FloatingActions() {
  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    "Halo Surya Ambulance, saya membutuhkan informasi/pemesanan layanan ambulans."
  )}`;

  return (
    <div className="fixed bottom-16 right-5 z-50 flex flex-col items-end gap-2.5">
      <a
        href={siteConfig.contact.emergencyHref}
        aria-label="Panggilan Darurat Call Now"
        className="inline-flex items-center gap-2 rounded-full bg-[#DC2626] px-4 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#B91C1C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 sm:hidden"
      >
        <PhoneCall className="h-4 w-4" aria-hidden="true" />
        <span>Call Now</span>
      </a>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Hubungi via WhatsApp"
        className="group inline-flex items-center gap-2.5 rounded-full bg-[#16A34A] px-4 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:scale-105 hover:bg-[#15803D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
      >
        <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp Siaga</span>
      </a>
    </div>
  );
}
