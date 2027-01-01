"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, Play } from "lucide-react";
import { siteConfig } from "@/config/site";

function HeroHighlightIcon({
  type,
}: {
  type: "emergency" | "nonEmergency" | "transport" | "event";
}) {
  switch (type) {
    case "emergency":
      return (
        <svg
          viewBox="0 0 48 36"
          className="h-6 w-8 text-[#0284C7] sm:h-7 sm:w-10"
          fill="none"
          aria-hidden="true"
        >
          <rect x="20" y="3" width="6" height="3" rx="1.5" fill="#DC2626" />
          <path
            d="M4 11a4 4 0 0 1 4-4h20a3 3 0 0 1 3 3v16H4V11Z"
            fill="currentColor"
          />
          <path
            d="M31 12h6.8a3 3 0 0 1 2.7 1.66L44 20.5V26H31V12Z"
            fill="#0369A1"
          />
          <path d="M33.5 14.5h3.8l2.5 4.5h-6.3v-4.5Z" fill="#E0F2FE" />
          <path
            d="M16 12v8M12 16h8"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <circle
            cx="13"
            cy="27"
            r="4.2"
            fill="#0B2545"
            stroke="#FFFFFF"
            strokeWidth="1.5"
          />
          <circle
            cx="36"
            cy="27"
            r="4.2"
            fill="#0B2545"
            stroke="#FFFFFF"
            strokeWidth="1.5"
          />
        </svg>
      );
    case "nonEmergency":
      return (
        <svg
          viewBox="0 0 48 36"
          className="h-6 w-8 text-[#0284C7] sm:h-7 sm:w-10"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M7 16h24l8-5.5a2 2 0 0 1 2.8.55 2 2 0 0 1-.55 2.75L32.5 19.5H7a2 2 0 0 1 0-4Z"
            fill="currentColor"
          />
          <rect
            x="9"
            y="12.5"
            width="16"
            height="3.5"
            rx="1.75"
            fill="#0369A1"
          />
          <path
            d="M14 20l16 8M30 20l-16 8M11 28h22"
            stroke="#0369A1"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="12" cy="29.5" r="2.6" fill="#0B2545" />
          <circle cx="32" cy="29.5" r="2.6" fill="#0B2545" />
        </svg>
      );
    case "transport":
      return (
        <svg
          viewBox="0 0 40 36"
          className="h-6 w-7 text-[#0284C7] sm:h-7 sm:w-8"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="19" cy="6.5" r="3.4" fill="currentColor" />
          <path
            d="M18 11.5v7.5h8.5l3.5 7.5"
            stroke="#0369A1"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M18 15h6.5"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M15 16.5a8 8 0 1 0 10.6 9.5"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      );
    case "event":
      return (
        <svg
          viewBox="0 0 44 36"
          className="h-6 w-8 text-[#0284C7] sm:h-7 sm:w-9"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M16 10V7.5A2.5 2.5 0 0 1 18.5 5h7A2.5 2.5 0 0 1 28 7.5V10"
            stroke="#0369A1"
            strokeWidth="2.6"
          />
          <rect x="6" y="10" width="32" height="21" rx="4" fill="currentColor" />
          <path
            d="M22 15.5v10M17 20.5h10"
            stroke="#FFFFFF"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

export function HeroSection() {
  const heroSectionRef = React.useRef<HTMLElement>(null);
  const heroCopyRef = React.useRef<HTMLDivElement>(null);
  const hasLeftRef = React.useRef(false);
  const [animateActive, setAnimateActive] = React.useState(true);

  React.useEffect(() => {
    const sectionEl = heroSectionRef.current;
    const copyEl = heroCopyRef.current;
    if (!sectionEl || !copyEl || typeof IntersectionObserver === "undefined") {
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Only reset to hidden AFTER the user has genuinely scrolled past the hero (never at scrollY === 0)
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting && window.scrollY > 200) {
            hasLeftRef.current = true;
            setAnimateActive(false);
          } else if (
            entry.isIntersecting &&
            hasLeftRef.current &&
            window.innerWidth < 1024
          ) {
            hasLeftRef.current = false;
            setAnimateActive(true);
          }
        }
      },
      { threshold: 0 }
    );

    // On desktop, wait until the hero heading block is comfortably back in view before replaying
    const copyObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (
            entry.isIntersecting &&
            hasLeftRef.current &&
            window.innerWidth >= 1024
          ) {
            hasLeftRef.current = false;
            setAnimateActive(true);
          }
        }
      },
      { threshold: 0.35 }
    );

    sectionObserver.observe(sectionEl);
    copyObserver.observe(copyEl);
    return () => {
      sectionObserver.disconnect();
      copyObserver.disconnect();
    };
  }, []);

  React.useEffect(() => {
    let timerId: number | null = null;
    let rafId1: number | null = null;
    let rafId2: number | null = null;
    let scrollCleanup: (() => void) | null = null;

    const triggerReplay = () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      hasLeftRef.current = false;
      setAnimateActive(false);
      rafId1 = window.requestAnimationFrame(() => {
        rafId2 = window.requestAnimationFrame(() => {
          setAnimateActive(true);
        });
      });
    };

    const handleReplayEvent = () => {
      if (timerId !== null) window.clearTimeout(timerId);
      if (rafId1 !== null) window.cancelAnimationFrame(rafId1);
      if (rafId2 !== null) window.cancelAnimationFrame(rafId2);
      scrollCleanup?.();
      scrollCleanup = null;

      if (window.scrollY <= 80) {
        triggerReplay();
        return;
      }

      let fired = false;
      const fireOnce = () => {
        if (fired) return;
        fired = true;
        scrollCleanup?.();
        scrollCleanup = null;
        if (timerId !== null) {
          window.clearTimeout(timerId);
          timerId = null;
        }
        triggerReplay();
      };

      const onScroll = () => {
        if (window.scrollY <= 120) {
          fireOnce();
        }
      };

      window.addEventListener("scroll", onScroll, { passive: true });
      scrollCleanup = () => window.removeEventListener("scroll", onScroll);
      timerId = window.setTimeout(fireOnce, 1150);
    };

    window.addEventListener("surya:replay-hero", handleReplayEvent);
    return () => {
      window.removeEventListener("surya:replay-hero", handleReplayEvent);
      if (timerId !== null) window.clearTimeout(timerId);
      if (rafId1 !== null) window.cancelAnimationFrame(rafId1);
      if (rafId2 !== null) window.cancelAnimationFrame(rafId2);
      scrollCleanup?.();
    };
  }, []);

  return (
    <section
      ref={heroSectionRef}
      className={`relative flex min-h-[100dvh] flex-col justify-between overflow-hidden bg-white pt-18 pb-4 sm:pt-20 sm:pb-5 lg:pt-20 lg:pb-5 ${
        animateActive ? "hero-animate" : "hero-staged"
      }`}
    >
      {/* Right-side cool sky & road horizon backdrop blending smoothly into crisp white on the left */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-white via-[#F8FBFF] to-[#DBEAFE]/65 lg:bg-gradient-to-r lg:from-white lg:via-[#F8FBFF] lg:to-[#DBEAFE]/75" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#CBD5E1]/45 via-[#E2E8F0]/25 to-transparent lg:left-[35%]" />
        <div className="hidden lg:block lg:absolute lg:inset-y-0 lg:left-0 lg:w-[58%] lg:bg-gradient-to-r lg:from-white lg:via-white/95 lg:to-transparent" />

        {/* Diagonal medical-blue & red ribbons extending from top-right edge behind navbar & vehicle */}
        <div className="hidden lg:block">
          <div className="absolute -top-12 right-[18%] h-84 w-24 rotate-[34deg] bg-gradient-to-b from-[#3B82F6]/85 via-[#60A5FA]/50 to-transparent" />
          <div className="absolute top-8 right-[16.5%] h-48 w-2.5 rotate-[34deg] bg-[#DC2626]/90" />
          <div className="absolute top-52 -right-12 h-20 w-84 -rotate-[28deg] bg-[#DC2626]" />
        </div>

        {/* Flowing blue wave positioned lower near the full-screen bottom edge */}
        <svg
          viewBox="0 0 1440 200"
          preserveAspectRatio="none"
          className="absolute inset-x-0 bottom-0 h-24 w-full sm:h-28 lg:h-28"
        >
          <path
            d="M0,96 C260,46 560,136 920,84 C1160,50 1320,66 1440,86 L1440,200 L0,200 Z"
            fill="#BFDBFE"
            fillOpacity="0.58"
          />
          <path
            d="M0,132 C340,98 700,164 1100,124 C1270,108 1365,116 1440,128 L1440,200 L0,200 Z"
            fill="#DBEAFE"
            fillOpacity="0.82"
          />
          <path
            d="M0,186 C440,198 1000,196 1440,182 L1440,200 L0,200 Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-4 sm:px-6 lg:px-8">
        <div className="my-auto grid grid-cols-1 items-center gap-6 py-4 sm:gap-8 lg:grid-cols-12 lg:gap-6 lg:py-4">
          {/* Copy & CTAs: centered on mobile for clean vertical symmetry, left-aligned on desktop */}
          <div
            ref={heroCopyRef}
            className="flex flex-col items-center space-y-3.5 text-center sm:space-y-4 lg:col-span-6 lg:items-start lg:text-left"
          >
            <h1 className="hero-anim-title text-[clamp(1.75rem,1.2rem+2vw,3rem)] font-extrabold leading-[1.13] tracking-tight text-[#0B2545]">
              Layanan Ambulans 24 Jam
              <br />
              <span className="text-[#DC2626]">Profesional</span> &amp; Terpercaya
            </h1>

            <p className="hero-anim-desc max-w-md text-sm leading-relaxed text-slate-700 sm:text-base lg:text-lg">
              Siap melayani kebutuhan medis Anda dengan cepat, aman, dan penuh
              kepedulian.
            </p>

            <div className="hero-anim-cta flex flex-wrap items-center justify-center gap-2.5 pt-1 sm:gap-3 lg:justify-start">
              <a
                href={siteConfig.contact.emergencyHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Hubungi Kami via WhatsApp"
                className="inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#DC2626] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#B91C1C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626] sm:min-h-12 sm:px-6 sm:py-3 sm:text-base"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Hubungi Kami</span>
              </a>

              <Link
                href="/layanan"
                className="inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#0B2545]/35 bg-white/95 px-4 py-2.5 text-sm font-semibold text-[#0B2545] transition-colors hover:border-[#0369A1] hover:bg-sky-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0369A1] sm:min-h-12 sm:gap-2.5 sm:px-5 sm:py-3 sm:text-base"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#0369A1] text-white"
                >
                  <Play className="ml-0.5 h-2.5 w-2.5 fill-current" />
                </span>
                <span>Pelajari Layanan</span>
              </Link>
            </div>
          </div>

          {/* Official ambulance cutout aligned flush with the right container margin */}
          <div className="hero-anim-car lg:col-span-6">
            <div className="relative mx-auto max-w-sm sm:max-w-lg lg:ml-auto lg:mr-0 lg:max-w-none">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 bottom-1 h-5 rounded-full bg-[#0B2545]/20 blur-lg sm:h-7"
              />
              <Image
                src="/images/ambulance-hero-transparent.webp"
                alt="Armada Surya Ambulance Medical Service & Transport"
                width={760}
                height={530}
                priority
                fetchPriority="high"
                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 512px, 580px"
                className="relative mx-auto h-auto max-h-[240px] w-full object-contain drop-shadow-md sm:max-h-[300px] lg:ml-auto lg:mr-0 lg:max-h-[min(430px,56dvh)] lg:object-right"
              />
            </div>
          </div>
        </div>

        {/* Slim static 4-card summary bar so the blue curved wave stays clearly visible behind it */}
        <div className="hero-anim-bar relative z-10 mt-3 rounded-2xl border border-sky-100/90 bg-white/95 px-1.5 py-1.5 shadow-lg shadow-[#0B2545]/8 sm:mt-4 sm:px-3 sm:py-2 lg:mt-3">
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {siteConfig.heroHighlights.map((item) => (
              <div
                key={item.id}
                className="flex flex-col items-center justify-center gap-1 border-slate-200/70 px-2 py-2 text-center [&:nth-child(odd)]:border-r [&:nth-child(-n+2)]:border-b sm:px-3 sm:py-1.5 lg:border-b-0 lg:border-r lg:last:border-r-0 lg:[&:nth-child(-n+2)]:border-b-0"
              >
                <HeroHighlightIcon type={item.icon} />
                <div>
                  <p className="text-xs font-bold leading-tight text-[#0B2545] sm:text-[13px]">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-[11px] leading-tight text-slate-600">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
