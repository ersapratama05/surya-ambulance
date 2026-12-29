"use client";

import * as React from "react";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";

export function FloatingActions() {
  const [scrolledPastHero, setScrolledPastHero] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolledPastHero(window.scrollY > 220);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!scrolledPastHero) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50">
      <a
        href={siteConfig.contact.emergencyHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Siaga 24 Jam Surya Ambulance"
        className="inline-flex min-h-12 items-center gap-2 whitespace-nowrap rounded-full bg-[#15803D] px-4 py-3 text-sm font-bold text-white shadow-lg transition-colors hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
      >
        <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span>WhatsApp Siaga</span>
      </a>
    </div>
  );
}
