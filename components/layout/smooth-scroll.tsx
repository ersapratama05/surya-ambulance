"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

let lenisInstance: Lenis | null = null;

export function getLenisInstance(): Lenis | null {
  return lenisInstance;
}

function hasScrollableParentInsideDialog(
  target: EventTarget | null,
  dialog: HTMLDialogElement
): boolean {
  let node = target instanceof Element ? target : null;
  while (node && node !== dialog) {
    const style = window.getComputedStyle(node);
    const canScrollY =
      (style.overflowY === "auto" || style.overflowY === "scroll") &&
      node.scrollHeight > node.clientHeight;
    if (canScrollY) return true;
    node = node.parentElement;
  }
  return dialog.scrollHeight > dialog.clientHeight;
}

export function SmoothScroll() {
  const pathname = usePathname();

  React.useEffect(() => {
    const lenis = getLenisInstance();
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
      const rafId = window.requestAnimationFrame(() => lenis.resize());
      return () => window.cancelAnimationFrame(rafId);
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Skip Lenis rAF loop on touch devices where native momentum scrolling is used
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const lenis = new Lenis({
      lerp: 0.1,
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      syncTouch: false,
      autoRaf: true,
    });

    lenisInstance = lenis;

    const bodyResizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => lenis.resize())
        : null;
    bodyResizeObserver?.observe(document.body);

    const syncDialogLock = () => {
      const hasOpenDialog = Boolean(document.querySelector("dialog[open]"));
      if (hasOpenDialog) {
        lenis.stop();
      } else {
        lenis.start();
        lenis.resize();
      }
    };

    const observer = new MutationObserver(syncDialogLock);
    observer.observe(document.body, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ["open"],
    });

    const handleWheelWhileModalOpen = (e: WheelEvent) => {
      const openDialog = document.querySelector<HTMLDialogElement>("dialog[open]");
      if (!openDialog) return;
      if (!hasScrollableParentInsideDialog(e.target, openDialog)) {
        e.preventDefault();
      }
    };

    window.addEventListener("wheel", handleWheelWhileModalOpen, {
      passive: false,
    });

    return () => {
      bodyResizeObserver?.disconnect();
      observer.disconnect();
      window.removeEventListener("wheel", handleWheelWhileModalOpen);
      lenis.destroy();
      if (lenisInstance === lenis) {
        lenisInstance = null;
      }
    };
  }, []);

  return null;
}
