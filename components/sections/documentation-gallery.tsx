"use client";

import * as React from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { cn } from "@/lib/utils";

type GalleryCategory =
  | "Semua"
  | "Armada & Kabin"
  | "Evakuasi Pasien"
  | "Event & Kedukaan";

interface DocumentationPhoto {
  src: string;
  alt: string;
  caption: string;
  category: Exclude<GalleryCategory, "Semua">;
  objectPosition?: string;
}

const CATEGORIES: GalleryCategory[] = [
  "Semua",
  "Armada & Kabin",
  "Evakuasi Pasien",
  "Event & Kedukaan",
];

const documentationPhotos: DocumentationPhoto[] = [
  // 1. Armada & Kabin
  {
    src: "/images/armada.jpeg",
    alt: "Dua unit armada Surya Ambulance bersiaga berdampingan siap beroperasi melayani penjemputan.",
    caption: "Armada Surya Ambulance",
    category: "Armada & Kabin",
    objectPosition: "object-[50%_55%]",
  },
  {
    src: "/images/ambulance-road-siaga.webp",
    alt: "Armada Surya 02 Siaga berpelat G 1523 DE bersiaga di jalan raya dengan kondisi prima dan bersih.",
    caption: "Armada Surya 02 Siaga",
    category: "Armada & Kabin",
    objectPosition: "object-center",
  },
  {
    src: "/images/unit-surya-front-blue.webp",
    alt: "Unit Surya Ambulance berpelat G 1523 DE dengan lampu rotator biru menyala saat bertugas di jalan raya.",
    caption: "Unit Siaga Rotator Biru",
    category: "Armada & Kabin",
    objectPosition: "object-center",
  },
  {
    src: "/images/unit-surya-rolling-red.webp",
    alt: "Unit Surya Ambulance melaju dengan lampu rotator darurat merah menyala penuh.",
    caption: "Unit Siaga Rotator Merah",
    category: "Armada & Kabin",
    objectPosition: "object-center",
  },
  {
    src: "/images/unit-surya-rear.webp",
    alt: "Tampak belakang unit Surya Ambulance Semarang lengkap dengan stiker identitas dan nomor layanan.",
    caption: "Identitas Belakang Unit",
    category: "Armada & Kabin",
    objectPosition: "object-center",
  },
  {
    src: "/images/unit-surya-side-blue.webp",
    alt: "Tampak samping kanan unit Surya Ambulance dengan emblem Star of Life dan garis EKG.",
    caption: "Profil Samping Unit 02",
    category: "Armada & Kabin",
    objectPosition: "object-center",
  },
  {
    src: "/images/unit-surya-side-red.webp",
    alt: "Tampak samping unit Surya Ambulance dengan rotator merah menyala di jalan raya.",
    caption: "Samping Unit Siaga Darurat",
    category: "Armada & Kabin",
    objectPosition: "object-center",
  },
  {
    src: "/images/unit-surya-rolling-blue.webp",
    alt: "Tampak depan unit Surya Ambulance bersiaga penuh di jalur operasional.",
    caption: "Tampak Depan Unit Siaga",
    category: "Armada & Kabin",
    objectPosition: "object-center",
  },
  {
    src: "/images/unit1.jpeg",
    alt: "Interior kabin Surya Ambulance dilengkapi tandu oranye, tas medis, tabung oksigen, kotak P3K, dan APAR.",
    caption: "Kabin & Perlengkapan Medis",
    category: "Armada & Kabin",
    objectPosition: "object-center",
  },
  {
    src: "/images/ambulance-hospital.jpg",
    alt: "Unit Surya Ambulance bersiaga di area lobi penjemputan rumah sakit untuk rujukan pasien.",
    caption: "Penjemputan Rumah Sakit",
    category: "Armada & Kabin",
    objectPosition: "object-center",
  },
  {
    src: "/images/ambulance-side.jpg",
    alt: "Tampak samping unit Surya Ambulance dengan identitas layanan darurat 24 jam.",
    caption: "Unit Tampak Samping",
    category: "Armada & Kabin",
    objectPosition: "object-[50%_60%]",
  },

  // 2. Evakuasi Pasien
  {
    src: "/images/jemput-pasien1.jpeg",
    alt: "Petugas Surya Ambulance bersama pendamping memasukkan tandu pasien dengan aman ke dalam kabin.",
    caption: "Penjemputan & Pendampingan Pasien",
    category: "Evakuasi Pasien",
    objectPosition: "object-center",
  },
  {
    src: "/images/jemput-pasien2.jpeg",
    alt: "Evakuasi pasien menggunakan tandu bersama petugas dan keluarga langsung dari kediaman.",
    caption: "Evakuasi Pasien dari Rumah",
    category: "Evakuasi Pasien",
    objectPosition: "object-[50%_38%]",
  },
  {
    src: "/images/pasien2.jpeg",
    alt: "Penanganan dan stabilisasi pasien cedera kaki di atas tandu dalam kabin ambulans.",
    caption: "Penanganan Pasien di Kabin",
    category: "Evakuasi Pasien",
    objectPosition: "object-[50%_48%]",
  },

  // 3. Event & Kedukaan
  {
    src: "/images/medic.jpeg",
    alt: "Tenda posko MEDIC dan tim siaga Surya Ambulance di lokasi kegiatan lapangan.",
    caption: "Posko Medis Event Lapangan",
    category: "Event & Kedukaan",
    objectPosition: "object-[50%_52%]",
  },
  {
    src: "/images/event1.jpeg",
    alt: "Tandu evakuasi dan tim medis Surya Ambulance bersiaga di lokasi kejuaraan olahraga.",
    caption: "Standby Kejuaraan Olahraga",
    category: "Event & Kedukaan",
    objectPosition: "object-[50%_68%]",
  },
  {
    src: "/images/medical-event-support.jpg",
    alt: "Tim medis Surya Ambulance memberikan pertolongan awal di tenda medis acara.",
    caption: "Pertolongan Pertama Acara",
    category: "Event & Kedukaan",
    objectPosition: "object-[50%_35%]",
  },
  {
    src: "/images/jenazah-clean.webp",
    alt: "Layanan pengantaran jenazah dengan kabin bersih, tenang, dan tertata santun.",
    caption: "Layanan Mobil Jenazah",
    category: "Event & Kedukaan",
    objectPosition: "object-center",
  },
];

export function DocumentationGallery() {
  const [activeCategory, setActiveCategory] =
    React.useState<GalleryCategory>("Semua");
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [maxScrollIndex, setMaxScrollIndex] = React.useState(
    documentationPhotos.length - 1
  );
  const [statusMessage, setStatusMessage] = React.useState("");
  const [selectedIndex, setSelectedIndex] = React.useState<number | null>(null);
  const [trackInView, setTrackInView] = React.useState(false);

  const trackRef = React.useRef<HTMLDivElement>(null);
  const prevBtnRef = React.useRef<HTMLButtonElement>(null);
  const nextBtnRef = React.useRef<HTMLButtonElement>(null);
  const dialogRef = React.useRef<HTMLDialogElement>(null);
  const pressedOutsideRef = React.useRef(false);
  const lastSettledIndexRef = React.useRef(0);
  const pendingTargetRef = React.useRef<number | null>(null);
  const rafRef = React.useRef<number | null>(null);

  const filteredPhotos = React.useMemo(() => {
    if (activeCategory === "Semua") return documentationPhotos;
    return documentationPhotos.filter(
      (photo) => photo.category === activeCategory
    );
  }, [activeCategory]);

  const slideCount = filteredPhotos.length;
  const selectedPhoto =
    selectedIndex !== null ? filteredPhotos[selectedIndex] ?? null : null;

  const computeMaxScrollIndex = React.useCallback(() => {
    const track = trackRef.current;
    if (!track) return Math.max(0, slideCount - 1);
    const slides = Array.from(track.children) as HTMLElement[];
    if (slides.length === 0) return 0;

    const maxScrollLeft = Math.max(0, track.scrollWidth - track.clientWidth);
    if (maxScrollLeft <= 4) return 0;

    let lastReachable = 0;
    for (let i = 0; i < slides.length; i++) {
      if (slides[i].offsetLeft <= maxScrollLeft + 8) {
        lastReachable = i;
      }
    }
    return lastReachable;
  }, [slideCount]);

  const getNearestSlideIndex = React.useCallback(() => {
    const track = trackRef.current;
    if (!track) return 0;
    const slides = Array.from(track.children) as HTMLElement[];
    if (slides.length === 0) return 0;

    const maxIdx = computeMaxScrollIndex();
    if (maxIdx === 0) return 0;

    let nearestIdx = 0;
    let minDistance = Infinity;
    for (let i = 0; i <= maxIdx; i++) {
      const distance = Math.abs(slides[i].offsetLeft - track.scrollLeft);
      if (distance < minDistance) {
        minDistance = distance;
        nearestIdx = i;
      }
    }
    return nearestIdx;
  }, [computeMaxScrollIndex]);

  React.useEffect(() => {
    const updateMax = () => {
      const maxIdx = computeMaxScrollIndex();
      setMaxScrollIndex(maxIdx);
      setActiveIndex((prev) => Math.min(prev, maxIdx));
    };

    const rafId = window.requestAnimationFrame(updateMax);
    window.addEventListener("resize", updateMax);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", updateMax);
    };
  }, [computeMaxScrollIndex, activeCategory]);

  const scrollToSlide = React.useCallback(
    (targetIndex: number) => {
      const track = trackRef.current;
      if (!track) return;
      const maxIdx = computeMaxScrollIndex();
      const clamped = Math.max(0, Math.min(targetIndex, maxIdx));
      const slide = track.children[clamped] as HTMLElement | undefined;
      if (!slide) return;

      pendingTargetRef.current = clamped;
      setActiveIndex(clamped);

      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      track.scrollTo({
        left: slide.offsetLeft,
        behavior: prefersReduced ? "auto" : "smooth",
      });
    },
    [computeMaxScrollIndex]
  );

  // Trigger 3D tilt-zoom card cascade whenever the gallery track enters/leaves viewport
  React.useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    if (typeof IntersectionObserver === "undefined") {
      const id = window.requestAnimationFrame(() => setTrackInView(true));
      return () => window.cancelAnimationFrame(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setTrackInView(entry.isIntersecting);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -16px 0px" }
    );

    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  // Redirect focus if Prev or Next becomes disabled at either end
  React.useEffect(() => {
    if (maxScrollIndex === 0) return;
    if (activeIndex === 0 && document.activeElement === prevBtnRef.current) {
      nextBtnRef.current?.focus();
    } else if (
      activeIndex >= maxScrollIndex &&
      document.activeElement === nextBtnRef.current
    ) {
      prevBtnRef.current?.focus();
    }
  }, [activeIndex, maxScrollIndex]);

  // Live marker tracking + settled-scroll status updates
  React.useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let debounceTimer: number | null = null;
    const supportsScrollEnd = "onscrollend" in window;

    const handleSettled = () => {
      const nearest = getNearestSlideIndex();
      pendingTargetRef.current = null;
      setActiveIndex(nearest);
      if (nearest !== lastSettledIndexRef.current) {
        lastSettledIndexRef.current = nearest;
        setStatusMessage(`Menampilkan foto ${nearest + 1} dari ${slideCount}`);
      }
    };

    const handleScroll = () => {
      if (pendingTargetRef.current === null && rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(() => {
          rafRef.current = null;
          const nearest = getNearestSlideIndex();
          setActiveIndex((prev) => (prev === nearest ? prev : nearest));
        });
      }

      if (!supportsScrollEnd) {
        if (debounceTimer !== null) window.clearTimeout(debounceTimer);
        debounceTimer = window.setTimeout(handleSettled, 150);
      }
    };

    track.addEventListener("scroll", handleScroll, { passive: true });
    if (supportsScrollEnd) {
      track.addEventListener("scrollend", handleSettled);
    }

    return () => {
      track.removeEventListener("scroll", handleScroll);
      if (supportsScrollEnd) {
        track.removeEventListener("scrollend", handleSettled);
      }
      if (debounceTimer !== null) window.clearTimeout(debounceTimer);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [getNearestSlideIndex, slideCount]);

  const handleCategoryChange = (
    e: React.MouseEvent<HTMLButtonElement>,
    category: GalleryCategory
  ) => {
    if (e.detail > 0) {
      e.currentTarget.blur();
    }
    setActiveCategory(category);
    setActiveIndex(0);
    setSelectedIndex(null);
    lastSettledIndexRef.current = 0;
    pendingTargetRef.current = null;
    setStatusMessage("");
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: "auto" });
    }
  };

  React.useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selectedPhoto && !dialog.open) {
      dialog.showModal();
    } else if (!selectedPhoto && dialog.open) {
      dialog.close();
    }
  }, [selectedPhoto]);

  const closeLightbox = () => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    } else {
      setSelectedIndex(null);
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

  const isAtStart = activeIndex <= 0;
  const isAtEnd = activeIndex >= maxScrollIndex;
  const markerIndices = Array.from({ length: maxScrollIndex + 1 }, (_, i) => i);

  return (
    <section
      id="dokumentasi"
      aria-roledescription="carousel"
      aria-label="Galeri Dokumentasi Armada dan Kegiatan Surya Ambulance"
      className="scroll-mt-18 bg-white py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal variant="left" className="max-w-2xl space-y-1.5">
          <h2 className="text-2xl font-extrabold tracking-tight text-[#0B2545] sm:text-3xl">
            Dokumentasi Armada &amp; Kegiatan
          </h2>
          <p className="text-pretty text-[13.5px] leading-relaxed text-slate-600 sm:text-base">
            Geser atau pilih kategori untuk melihat dokumentasi lapangan. Ketuk
            foto untuk memperbesar.
          </p>
        </ScrollReveal>

        {/* Single unified toolbar row: segmented capsule filter (left) + prev/next controls (right) */}
        <div className="mt-5 flex items-center justify-between gap-2.5 sm:gap-4">
          <ScrollReveal
            variant="pop"
            delayMs={80}
            className="min-w-0 flex-1 sm:flex-none"
          >
            <div
              role="group"
              aria-label="Filter kategori dokumentasi"
              className="flex flex-nowrap items-center gap-1 overflow-x-auto rounded-full border border-sky-200/80 bg-[#F7FBFF] p-1 shadow-[inset_0_1px_2px_rgba(11,37,69,0.03)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:inline-flex"
            >
              {CATEGORIES.map((category) => {
                const selected = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={selected}
                    onClick={(e) => handleCategoryChange(e, category)}
                    className={cn(
                      "inline-flex min-h-8 shrink-0 items-center whitespace-nowrap rounded-full px-3 py-1 text-xs transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0369A1] sm:min-h-9 sm:px-4 sm:py-1.5 sm:text-sm",
                      selected
                        ? "bg-[#0B2545] font-bold text-white shadow-xs"
                        : "font-medium text-slate-600 hover:text-[#0B2545]"
                    )}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </ScrollReveal>

          {/* Prev / Next controls placed inline on the same toolbar row */}
          <ScrollReveal
            variant="right"
            delayMs={100}
            className="flex shrink-0 items-center gap-1.5 sm:gap-2"
          >
            <button
              ref={prevBtnRef}
              type="button"
              disabled={isAtStart}
              onClick={() => {
                const current = pendingTargetRef.current ?? activeIndex;
                scrollToSlide(current - 1);
              }}
              aria-label="Foto sebelumnya"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0B2545] shadow-[0_1px_2px_rgba(11,37,69,0.04)] transition-colors hover:border-[#0369A1] hover:bg-sky-50 hover:text-[#0369A1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0369A1] disabled:border-slate-200/70 disabled:text-slate-300 disabled:shadow-none disabled:hover:bg-white sm:h-10 sm:w-10"
            >
              <ChevronLeft className="h-4.5 w-4.5 sm:h-5 sm:w-5" aria-hidden="true" />
            </button>
            <button
              ref={nextBtnRef}
              type="button"
              disabled={isAtEnd}
              onClick={() => {
                const current = pendingTargetRef.current ?? activeIndex;
                scrollToSlide(current + 1);
              }}
              aria-label="Foto berikutnya"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0B2545] shadow-[0_1px_2px_rgba(11,37,69,0.04)] transition-colors hover:border-[#0369A1] hover:bg-sky-50 hover:text-[#0369A1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0369A1] disabled:border-slate-200/70 disabled:text-slate-300 disabled:shadow-none disabled:hover:bg-white sm:h-10 sm:w-10"
            >
              <ChevronRight className="h-4.5 w-4.5 sm:h-5 sm:w-5" aria-hidden="true" />
            </button>
          </ScrollReveal>
        </div>

        {/* Swipeable horizontal scroll-snap track (4 compact cards with 3D tilt-zoom entrance) */}
        <div
          ref={trackRef}
          data-track-visible={trackInView ? "true" : "false"}
          tabIndex={0}
          role="group"
          aria-label={`Daftar foto kategori ${activeCategory}`}
          className="gallery-carousel-track mt-5 pb-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0369A1]"
        >
          {filteredPhotos.map((photo, index) => (
            <figure
              key={`${activeCategory}-${photo.src}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} dari ${slideCount}`}
              style={
                {
                  "--card-delay": `${Math.min(index, 3) * 90}ms`,
                } as React.CSSProperties
              }
              className="gallery-slide gallery-card-anim group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(11,37,69,0.04)] hover:border-[#0369A1] hover:shadow-md"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`Lihat detail foto ${photo.caption}`}
                className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0369A1]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={640}
                    height={480}
                    className={cn(
                      "h-full w-full object-cover transition-transform duration-300 group-hover:scale-105",
                      photo.objectPosition || "object-center"
                    )}
                  />
                </div>
                <figcaption className="px-3.5 py-3">
                  <span className="block truncate text-sm font-bold text-[#0B2545] transition-colors group-hover:text-[#0369A1]">
                    {photo.caption}
                  </span>
                </figcaption>
              </button>
            </figure>
          ))}
        </div>

        {/* Visually hidden live announcement region */}
        <p className="sr-only" role="status" aria-live="polite">
          {statusMessage}
        </p>

        {/* Slide Markers (only shown when track is scrollable) */}
        {markerIndices.length > 1 && (
          <nav
            aria-label="Pilih posisi galeri dokumentasi"
            className="mt-4 flex items-center justify-center gap-1"
          >
            {markerIndices.map((index) => {
              const isCurrent = index === activeIndex;
              return (
                <button
                  key={`marker-${activeCategory}-${index}`}
                  type="button"
                  aria-current={isCurrent ? "true" : undefined}
                  aria-label={`Geser ke posisi ${index + 1} dari ${markerIndices.length}`}
                  onClick={() => scrollToSlide(index)}
                  className="inline-flex h-7 min-w-7 items-center justify-center rounded-full p-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0369A1]"
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "block h-2 rounded-full transition-[width,background-color] duration-200",
                      isCurrent
                        ? "w-6 bg-[#0369A1]"
                        : "w-2 bg-slate-300 hover:bg-slate-400"
                    )}
                  />
                </button>
              );
            })}
          </nav>
        )}
      </div>

      {/* Clean floating full-photo lightbox: zero wasted dark box, controls anchored to viewport edges */}
      <dialog
        ref={dialogRef}
        aria-label={
          selectedPhoto
            ? `Pratinjau foto ${selectedPhoto.caption}`
            : "Pratinjau foto dokumentasi"
        }
        closedby="any"
        onClose={() => setSelectedIndex(null)}
        onPointerDown={(e) => {
          const dialog = dialogRef.current;
          if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;
          pressedOutsideRef.current = isPointerOutsideDialog(e, dialog);
        }}
        onPointerUp={(e) => {
          const dialog = dialogRef.current;
          if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;
          if (pressedOutsideRef.current && isPointerOutsideDialog(e, dialog)) {
            closeLightbox();
          }
          pressedOutsideRef.current = false;
        }}
        className="m-auto max-h-[calc(100dvh-2rem)] max-w-[calc(100vw-2rem)] overflow-visible border-0 bg-transparent p-0 shadow-none sm:max-h-[calc(100dvh-3rem)] sm:max-w-[calc(100vw-9rem)]"
      >
        {selectedPhoto && selectedIndex !== null && (
          <>
            <Image
              src={selectedPhoto.src}
              alt={selectedPhoto.alt}
              width={1600}
              height={1200}
              className="block max-h-[calc(100dvh-7rem)] w-auto max-w-[calc(100vw-2rem)] rounded-2xl object-contain shadow-2xl sm:max-h-[84dvh] sm:max-w-[calc(100vw-9rem)]"
            />

            <button
              type="button"
              autoFocus
              onClick={closeLightbox}
              aria-label="Tutup pratinjau foto"
              className="fixed right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#0B2545]/85 text-white shadow-lg backdrop-blur-xs transition-colors hover:bg-[#0B2545] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-6 sm:top-6 sm:h-11 sm:w-11"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            {slideCount > 1 && (
              <>
                <button
                  type="button"
                  disabled={selectedIndex <= 0}
                  onClick={() =>
                    setSelectedIndex((prev) =>
                      prev !== null && prev > 0 ? prev - 1 : prev
                    )
                  }
                  aria-label="Foto sebelumnya"
                  className="fixed left-4 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#0B2545]/80 text-white shadow-lg backdrop-blur-xs transition-colors hover:bg-[#0B2545] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:opacity-25 sm:left-6 sm:h-11 sm:w-11"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  disabled={selectedIndex >= slideCount - 1}
                  onClick={() =>
                    setSelectedIndex((prev) =>
                      prev !== null && prev < slideCount - 1 ? prev + 1 : prev
                    )
                  }
                  aria-label="Foto berikutnya"
                  className="fixed right-4 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#0B2545]/80 text-white shadow-lg backdrop-blur-xs transition-colors hover:bg-[#0B2545] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:opacity-25 sm:right-6 sm:h-11 sm:w-11"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </>
            )}
          </>
        )}
      </dialog>
    </section>
  );
}
