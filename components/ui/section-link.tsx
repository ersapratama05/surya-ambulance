"use client";

import * as React from "react";
import { getLenisInstance } from "@/components/layout/smooth-scroll";

const SMOOTH_EASING = (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t));

export function scrollToSectionHref(href: string) {
  if (typeof window === "undefined" || !href.startsWith("#")) return;

  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const lenis = getLenisInstance();

  if (href === "#beranda") {
    if (lenis && !prefersReduced) {
      lenis.scrollTo(0, { duration: 1.0, easing: SMOOTH_EASING });
    } else {
      window.scrollTo({
        top: 0,
        behavior: prefersReduced ? "auto" : "smooth",
      });
    }
    window.dispatchEvent(new CustomEvent("surya:replay-hero"));
  } else {
    const target = document.getElementById(href.slice(1));
    if (target) {
      if (lenis && !prefersReduced) {
        lenis.scrollTo(target, {
          duration: 1.0,
          easing: SMOOTH_EASING,
        });
      } else {
        target.scrollIntoView({
          behavior: prefersReduced ? "auto" : "smooth",
          block: "start",
        });
      }
    }
  }

  if (window.location.hash) {
    window.history.replaceState(
      null,
      "",
      window.location.pathname + window.location.search
    );
  }
}

interface SectionLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
}

export function SectionLink({
  href,
  onClick,
  children,
  ...rest
}: SectionLinkProps) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (
      e.defaultPrevented ||
      !href.startsWith("#") ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey
    ) {
      return;
    }
    e.preventDefault();
    if (e.detail > 0) {
      e.currentTarget.blur();
    }
    scrollToSectionHref(href);
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
