"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getLenisInstance } from "@/components/layout/smooth-scroll";
import { cn } from "@/lib/utils";

function normalizePathname(path: string | null): string {
  if (!path || path === "/") return "/";
  return path.endsWith("/") ? path.slice(0, -1) : path;
}

export function Navbar() {
  const pathname = usePathname();
  const currentPath = normalizePathname(pathname);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const headerRef = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    const updateOnScroll = () => {
      setScrolled(window.scrollY > 8);
    };

    updateOnScroll();
    window.addEventListener("scroll", updateOnScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateOnScroll);
  }, []);

  React.useEffect(() => {
    if (!mobileMenuOpen) return;

    const handlePointerDown = (e: PointerEvent) => {
      if (
        headerRef.current &&
        e.target instanceof Node &&
        !headerRef.current.contains(e.target)
      ) {
        setMobileMenuOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setMobileMenuOpen(false);
    if (e.detail > 0) {
      e.currentTarget.blur();
    }

    if (href === "/" && currentPath === "/") {
      e.preventDefault();
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      const lenis = getLenisInstance();
      if (lenis && !prefersReduced) {
        lenis.scrollTo(0, { duration: 1.0 });
      } else {
        window.scrollTo({
          top: 0,
          behavior: prefersReduced ? "auto" : "smooth",
        });
      }
      window.dispatchEvent(new CustomEvent("surya:replay-hero"));
    }
  };

  const solidHeader = scrolled || mobileMenuOpen;

  return (
    <>
      {mobileMenuOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-30 bg-[#0B2545]/20 backdrop-blur-[1px] lg:hidden"
        />
      )}
      <header
        ref={headerRef}
        className={cn(
          "fixed inset-x-0 top-0 z-40 w-full border-b transition-[background-color,border-color,box-shadow] duration-200",
          solidHeader
            ? "border-slate-200/80 bg-white shadow-[0_1px_10px_rgba(11,37,69,0.06)]"
            : "border-transparent bg-transparent"
        )}
      >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-6 lg:h-18 lg:px-8">
        <Link
          href="/"
          onClick={(e) => handleNavClick(e, "/")}
          className="flex min-h-11 min-w-0 items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0369A1] sm:gap-3"
        >
          <Image
            src="/images/logo-surya.webp"
            alt="Logo Surya Ambulance"
            width={48}
            height={48}
            priority
            className="h-9 w-9 shrink-0 object-contain sm:h-11 sm:w-11 lg:h-12 lg:w-12"
          />
          <div className="flex min-w-0 flex-col">
            <span className="truncate text-sm font-extrabold leading-tight tracking-tight text-[#0B2545] sm:text-base lg:text-lg">
              SURYA AMBULANCE
            </span>
            <span className="truncate text-[11px] font-medium leading-tight text-slate-600 sm:text-xs">
              Medical Service &amp; Transport
            </span>
          </div>
        </Link>

        <nav
          aria-label="Navigasi Utama"
          className="hidden items-center gap-2 lg:flex"
        >
          {siteConfig.navLinks.map((link) => {
            const isActive = currentPath === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "relative whitespace-nowrap rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0369A1]",
                  isActive
                    ? "font-bold text-[#0B2545]"
                    : "text-slate-700 hover:text-[#0B2545]"
                )}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 bottom-1 h-[2.5px] rounded-full bg-[#DC2626]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center lg:flex">
          <a
            href={siteConfig.contact.emergencyHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Hubungi Kami via WhatsApp"
            className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full bg-[#DC2626] px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#B91C1C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
          >
            <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Hubungi Kami</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-white/90 px-3 text-sm font-semibold text-[#0B2545] transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0369A1] lg:hidden"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
          <span>Menu</span>
        </button>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-slate-200 bg-white px-4 pb-5 pt-3 shadow-md lg:hidden"
        >
          <nav aria-label="Navigasi Mobile" className="flex flex-col gap-1">
            {siteConfig.navLinks.map((link) => {
              const isActive = currentPath === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={cn(
                    "flex min-h-11 items-center rounded-lg px-3.5 py-2.5 text-sm font-semibold transition-colors",
                    isActive
                      ? "bg-sky-50 font-bold text-[#0369A1]"
                      : "text-slate-700 hover:bg-sky-50 hover:text-[#0B2545]"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-3 border-t border-slate-100 pt-3">
            <a
              href={siteConfig.contact.emergencyHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Hubungi Kami via WhatsApp"
              className="flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#DC2626] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#B91C1C]"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Hubungi Kami</span>
            </a>
          </div>
        </div>
      )}
      </header>
    </>
  );
}
