"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, PhoneCall, Cross, CalendarCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      {/* Top emergency utility bar */}
      <div className="bg-[#0B2545] text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-xs sm:px-6 lg:px-8">
          <p className="truncate font-medium text-slate-200">
            {siteConfig.fullName} — Siaga Transportasi Medis &amp; Ambulans
          </p>
          <a
            href={siteConfig.contact.emergencyHref}
            className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-white hover:text-sky-200 transition-colors"
          >
            <PhoneCall className="h-3.5 w-3.5 text-red-400" aria-hidden="true" />
            <span>Darurat: {siteConfig.contact.emergencyDisplay}</span>
          </a>
        </div>
      </div>

      {/* Main navigation */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] rounded-lg"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0B2545] text-white shadow-xs">
            <Cross className="h-5 w-5 text-sky-400" aria-hidden="true" />
          </span>
          <div className="flex flex-col">
            <span className="whitespace-nowrap text-base font-bold leading-tight tracking-tight text-[#0B2545]">
              Surya Ambulance
            </span>
            <span className="whitespace-nowrap text-[11px] font-medium leading-tight text-slate-500">
              Medical Service &amp; Transport
            </span>
          </div>
        </Link>

        {/* Desktop links */}
        <nav aria-label="Navigasi Utama" className="hidden items-center gap-1 lg:flex">
          {siteConfig.navLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-sky-50 text-[#0284C7] font-semibold"
                    : "text-slate-600 hover:bg-slate-50 hover:text-[#0B2545]"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <a
            href={siteConfig.contact.emergencyHref}
            className={buttonVariants({ variant: "emergency", size: "sm" })}
          >
            <PhoneCall className="h-4 w-4" aria-hidden="true" />
            <span>Panggilan Darurat</span>
          </a>
          <Link
            href="/booking"
            className={buttonVariants({ variant: "default", size: "sm" })}
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            <span>Booking Ambulans</span>
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? "Tutup menu" : "Buka menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-[#0B2545] hover:bg-slate-50 lg:hidden cursor-pointer"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 pb-5 pt-3 lg:hidden">
          <nav aria-label="Navigasi Mobile" className="flex flex-col gap-1">
            {siteConfig.navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-sky-50 text-[#0284C7] font-semibold"
                      : "text-slate-700 hover:bg-slate-50"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-slate-100 pt-4">
            <a
              href={siteConfig.contact.emergencyHref}
              className={buttonVariants({ variant: "emergency", size: "default" })}
            >
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
              <span>Panggilan Darurat</span>
            </a>
            <Link
              href="/booking"
              onClick={() => setMobileMenuOpen(false)}
              className={buttonVariants({ variant: "default", size: "default" })}
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              <span>Booking Ambulans</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
