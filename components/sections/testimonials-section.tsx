"use client";

import * as React from "react";
import {
  Star,
  Plus,
  X,
  RotateCw,
  AlertCircle,
  CheckCircle2,
  MessageSquare,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { siteConfig, type TestimonialItem } from "@/config/site";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

const URL_PATTERN =
  /(https?:\/\/|www\.|\.(com|net|org|id|co\.id|xyz|site|online|info|top)\b)/i;

type LoadState = "idle" | "loading" | "ready" | "error";

export function TestimonialsSection() {
  const [reviews, setReviews] = React.useState<TestimonialItem[]>(
    siteConfig.testimonials
  );
  const [loadState, setLoadState] = React.useState<LoadState>(
    siteConfig.reviewsEndpoint ? "loading" : "ready"
  );
  const [loadError, setLoadError] = React.useState<string>("");

  const sectionRef = React.useRef<HTMLElement>(null);
  const trackRef = React.useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = React.useState(false);
  const [canNext, setCanNext] = React.useState(true);
  const [trackInView, setTrackInView] = React.useState(false);

  const dialogRef = React.useRef<HTMLDialogElement>(null);
  const pressedOutsideRef = React.useRef(false);

  const [name, setName] = React.useState("");
  const [serviceUsed, setServiceUsed] = React.useState(
    siteConfig.services[0]?.title || "Ambulance Emergency"
  );
  const [city, setCity] = React.useState("");
  const [rating, setRating] = React.useState<number>(5);
  const [comment, setComment] = React.useState("");
  const [honeypot, setHoneypot] = React.useState("");

  const [submitting, setSubmitting] = React.useState(false);
  const [formError, setFormError] = React.useState("");
  const [toastMessage, setToastMessage] = React.useState("");

  React.useEffect(() => {
    if (!toastMessage) return;
    const id = window.setTimeout(() => setToastMessage(""), 6000);
    return () => window.clearTimeout(id);
  }, [toastMessage]);

  const loadFromEndpoint = React.useCallback(async () => {
    const res = await fetch(siteConfig.reviewsEndpoint, {
      method: "GET",
      cache: "no-store",
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    const data = await res.json();
    const liveItems: TestimonialItem[] = Array.isArray(data?.reviews)
      ? data.reviews
          .filter(
            (item: TestimonialItem) =>
              item &&
              typeof item.name === "string" &&
              typeof item.comment === "string" &&
              Number(item.rating) >= 1 &&
              Number(item.rating) <= 5
          )
          .slice(0, 12)
      : [];
    return liveItems;
  }, []);

  const retryFetchReviews = React.useCallback(async () => {
    if (!siteConfig.reviewsEndpoint) {
      setLoadState("ready");
      return;
    }

    setLoadState("loading");
    setLoadError("");
    try {
      const items = await loadFromEndpoint();
      setReviews(items);
      setLoadState("ready");
    } catch {
      setLoadError(
        "Ulasan terbaru gagal dimuat. Periksa koneksi internet Anda lalu coba lagi."
      );
      setLoadState("error");
    }
  }, [loadFromEndpoint]);

  React.useEffect(() => {
    if (!siteConfig.reviewsEndpoint) return;
    let active = true;
    let hasStartedInitialFetch = false;
    let lastFetchAt = 0;

    const fetchReviews = (silent: boolean) => {
      const now = Date.now();
      if (silent && now - lastFetchAt < 5000) return;
      lastFetchAt = now;

      loadFromEndpoint()
        .then((items) => {
          if (!active) return;
          setReviews(items);
          setLoadState("ready");
        })
        .catch(() => {
          if (!active || silent) return;
          setLoadError(
            "Ulasan terbaru gagal dimuat. Periksa koneksi internet Anda lalu coba lagi."
          );
          setLoadState("error");
        });
    };

    const startInitialFetch = () => {
      if (hasStartedInitialFetch) return;
      hasStartedInitialFetch = true;
      fetchReviews(false);
    };

    // Defer Google Sheets fetch until user approaches #ulasan so initial page load & LCP stay instant
    const sectionEl = sectionRef.current;
    let fetchObserver: IntersectionObserver | null = null;
    if (sectionEl && typeof IntersectionObserver !== "undefined") {
      fetchObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              startInitialFetch();
              fetchObserver?.disconnect();
              break;
            }
          }
        },
        { rootMargin: "500px 0px" }
      );
      fetchObserver.observe(sectionEl);
    } else {
      startInitialFetch();
    }

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible" && hasStartedInitialFetch) {
        fetchReviews(true);
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      active = false;
      fetchObserver?.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [loadFromEndpoint]);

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
  }, [reviews.length, loadState]);

  const syncScrollButtons = React.useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    setCanPrev(track.scrollLeft > 4);
    setCanNext(track.scrollLeft < maxScroll - 4);
  }, []);

  React.useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const rafId = window.requestAnimationFrame(syncScrollButtons);
    track.addEventListener("scroll", syncScrollButtons, { passive: true });
    window.addEventListener("resize", syncScrollButtons);
    return () => {
      window.cancelAnimationFrame(rafId);
      track.removeEventListener("scroll", syncScrollButtons);
      window.removeEventListener("resize", syncScrollButtons);
    };
  }, [syncScrollButtons, reviews.length]);

  const scrollTrackBy = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const firstSlide = track.children[0] as HTMLElement | undefined;
    const step = (firstSlide?.offsetWidth ?? 360) + 16;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    track.scrollBy({
      left: direction * step,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  };

  const openModal = () => {
    setFormError("");
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  const closeModal = () => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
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

  const averageRating = React.useMemo(() => {
    if (reviews.length === 0) return null;
    const sum = reviews.reduce((acc, item) => acc + Number(item.rating), 0);
    return (sum / reviews.length).toFixed(1);
  }, [reviews]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError("");

    if (honeypot.trim().length > 0) {
      setFormError("Pengiriman ditolak.");
      return;
    }

    const trimmedName = name.trim();
    const trimmedCity = city.trim();
    const trimmedComment = comment.trim();

    if (trimmedName.length < 2 || trimmedName.length > 60) {
      setFormError("Nama wajib diisi antara 2 sampai 60 karakter.");
      return;
    }

    if (trimmedCity.length < 2 || trimmedCity.length > 40) {
      setFormError("Kota wajib diisi antara 2 sampai 40 karakter.");
      return;
    }

    if (trimmedComment.length < 10 || trimmedComment.length > 300) {
      setFormError("Ulasan wajib diisi antara 10 sampai 300 karakter.");
      return;
    }

    if (
      URL_PATTERN.test(trimmedName) ||
      URL_PATTERN.test(trimmedCity) ||
      URL_PATTERN.test(trimmedComment)
    ) {
      setFormError(
        "Mohon tidak menyertakan tautan atau alamat website di ulasan."
      );
      return;
    }

    if (!siteConfig.reviewsEndpoint) {
      setFormError(
        "Endpoint Google Sheets belum diisi pada NEXT_PUBLIC_REVIEWS_ENDPOINT."
      );
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(siteConfig.reviewsEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify({
          nama: trimmedName,
          layanan_kota: `${serviceUsed.trim()} · ${trimmedCity}`,
          rating,
          ulasan: trimmedComment,
        }),
      });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      setName("");
      setCity("");
      setComment("");
      setRating(5);
      closeModal();
      setToastMessage(
        "Terima kasih! Ulasan Anda sudah diterima dan akan tampil setelah disetujui tim Surya Ambulance."
      );
    } catch {
      setFormError("Gagal mengirim ulasan. Silakan coba beberapa saat lagi.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="ulasan"
      className="scroll-mt-18 border-t border-sky-100/90 bg-[#F7FBFF] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <ScrollReveal variant="left" className="max-w-2xl space-y-1.5">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#0B2545] sm:text-3xl">
              Ulasan Pengguna Layanan
            </h2>
            {averageRating !== null && (
              <div className="inline-flex items-center gap-2 text-sm text-slate-600">
                <span className="inline-flex items-center gap-1 font-bold text-[#0B2545]">
                  <Star
                    className="h-4 w-4 fill-amber-400 text-amber-500"
                    aria-hidden="true"
                  />
                  <span>{averageRating} / 5.0</span>
                </span>
                <span aria-hidden="true">·</span>
                <span>{reviews.length} ulasan pelanggan</span>
              </div>
            )}
          </ScrollReveal>

          <ScrollReveal
            variant="right"
            delayMs={90}
            className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto"
          >
            {reviews.length > 1 && (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={!canPrev}
                  onClick={() => scrollTrackBy(-1)}
                  aria-label="Ulasan sebelumnya"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-[#0B2545] transition-colors hover:border-[#0369A1] hover:bg-sky-50 hover:text-[#0369A1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0369A1] disabled:border-slate-200 disabled:text-slate-300 disabled:hover:bg-white"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  disabled={!canNext}
                  onClick={() => scrollTrackBy(1)}
                  aria-label="Ulasan berikutnya"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-[#0B2545] transition-colors hover:border-[#0369A1] hover:bg-sky-50 hover:text-[#0369A1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0369A1] disabled:border-slate-200 disabled:text-slate-300 disabled:hover:bg-white"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={openModal}
              className="inline-flex min-h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#0369A1] px-5 py-2 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#075985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0369A1]"
            >
              <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Beri Rating &amp; Ulasan</span>
            </button>
          </ScrollReveal>
        </div>

        {/* Loading state */}
        {loadState === "loading" && (
          <div
            role="status"
            aria-live="polite"
            className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3"
          >
            <span className="sr-only">Memuat ulasan pelanggan...</span>
            {[0, 1, 2].map((skeleton) => (
              <div
                key={skeleton}
                className="h-44 animate-pulse rounded-2xl border border-sky-100 bg-white p-6"
              />
            ))}
          </div>
        )}

        {/* Error state */}
        {loadState === "error" && (
          <div
            role="alert"
            className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-red-200 bg-white p-6 sm:flex-row sm:items-center"
          >
            <div className="flex items-start gap-3">
              <AlertCircle
                className="mt-0.5 h-5 w-5 shrink-0 text-[#DC2626]"
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-bold text-[#0B2545]">
                  Tidak dapat memuat ulasan
                </p>
                <p className="mt-0.5 text-sm text-slate-600">{loadError}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => void retryFetchReviews()}
              className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-[#0B2545] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#133866]"
            >
              <RotateCw className="h-4 w-4" aria-hidden="true" />
              <span>Coba Muat Ulang</span>
            </button>
          </div>
        )}

        {/* Empty state when 0 reviews are checked in Google Sheets */}
        {loadState === "ready" && reviews.length === 0 && (
          <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-sky-100 bg-white p-6 sm:flex-row sm:items-center sm:p-7">
            <div className="flex items-start gap-3.5">
              <MessageSquare
                className="mt-0.5 h-6 w-6 shrink-0 text-[#0369A1]"
                aria-hidden="true"
              />
              <div className="space-y-1">
                <p className="text-base font-bold text-[#0B2545]">
                  Belum ada ulasan yang ditampilkan
                </p>
                <p className="text-sm text-slate-600">
                  Jadilah yang pertama membagikan pengalaman Anda menggunakan
                  layanan Surya Ambulance.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={openModal}
              className="inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#0369A1] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#075985]"
            >
              <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Kirim Ulasan Pertama</span>
            </button>
          </div>
        )}

        {/* Swipeable Reviews Track (3 cards sweeping in diagonally with subtle fan straighten) */}
        {loadState === "ready" && reviews.length > 0 && (
          <div
            ref={trackRef}
            data-track-visible={trackInView ? "true" : "false"}
            tabIndex={0}
            aria-label="Daftar ulasan pelanggan"
            className="gallery-carousel-track mt-6 pb-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0369A1]"
          >
            {reviews.map((item, index) => (
              <figure
                key={item.id}
                style={
                  {
                    "--card-delay": `${Math.min(index, 2) * 110}ms`,
                  } as React.CSSProperties
                }
                className="review-slide review-card-anim flex flex-col justify-between rounded-2xl border border-sky-100/90 bg-white p-5 shadow-[0_1px_3px_rgba(11,37,69,0.04)] sm:p-6"
              >
                <div>
                  <div
                    className="flex items-center gap-1"
                    aria-label={`Rating ${item.rating} dari 5 bintang`}
                  >
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={
                          star <= item.rating
                            ? "h-4 w-4 fill-amber-400 text-amber-500"
                            : "h-4 w-4 text-slate-200"
                        }
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <blockquote className="mt-3 text-sm leading-relaxed text-slate-700">
                    &ldquo;{item.comment}&rdquo;
                  </blockquote>
                </div>

                <figcaption className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-3.5">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EFF6FF] text-xs font-extrabold text-[#0369A1]"
                  >
                    {item.name.slice(0, 1).toUpperCase()}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-[#0B2545]">
                      {item.name}
                    </p>
                    <p className="truncate text-xs text-slate-600">
                      {item.serviceOrCity}
                    </p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>

      {/* Native accessible modal dialog for adding a customer review */}
      <dialog
        ref={dialogRef}
        aria-labelledby="review-dialog-title"
        closedby="any"
        onPointerDown={(e) => {
          const dialog = dialogRef.current;
          if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;
          pressedOutsideRef.current = isPointerOutsideDialog(e, dialog);
        }}
        onPointerUp={(e) => {
          const dialog = dialogRef.current;
          if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;
          if (pressedOutsideRef.current && isPointerOutsideDialog(e, dialog)) {
            closeModal();
          }
          pressedOutsideRef.current = false;
        }}
        className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white p-0 shadow-2xl"
      >
        <div className="flex max-h-[90dvh] flex-col">
          <div className="flex shrink-0 items-center justify-between gap-4 border-b border-sky-100 bg-[#F8FBFF] px-5 py-3.5 sm:px-6">
            <h1
              id="review-dialog-title"
              className="text-base font-extrabold text-[#0B2545] sm:text-lg"
            >
              Beri Rating &amp; Ulasan
            </h1>
            <button
              type="button"
              onClick={closeModal}
              aria-label="Tutup form ulasan"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0369A1]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-3 overflow-y-auto px-5 py-4 sm:px-6 sm:py-4"
          >
            {/* Honeypot anti-spam field */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="hp_contact_note">Catatan Tambahan</label>
              <input
                id="hp_contact_note"
                name="hp_contact_note"
                type="text"
                tabIndex={-1}
                autoComplete="new-password"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            <fieldset>
              <legend className="text-xs font-bold text-[#0B2545] sm:text-sm">
                Pilih Bintang
              </legend>
              <div className="mt-1.5 flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((value) => {
                  const selected = value <= rating;
                  return (
                    <label
                      key={value}
                      className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg border border-slate-200 px-2 transition-colors hover:border-[#0369A1] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#0369A1]"
                    >
                      <input
                        type="radio"
                        name="rating"
                        value={value}
                        checked={rating === value}
                        onChange={() => setRating(value)}
                        className="sr-only"
                      />
                      <Star
                        className={
                          selected
                            ? "h-5 w-5 fill-amber-400 text-amber-500"
                            : "h-5 w-5 text-slate-300"
                        }
                        aria-hidden="true"
                      />
                      <span className="sr-only">{value} bintang</span>
                    </label>
                  );
                })}
                <span className="ml-1 text-sm font-semibold text-slate-700">
                  {rating} / 5
                </span>
              </div>
            </fieldset>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="review-name"
                  className="block text-xs font-bold text-[#0B2545] sm:text-sm"
                >
                  Nama Anda
                </label>
                <input
                  id="review-name"
                  type="text"
                  autoFocus
                  required
                  minLength={2}
                  maxLength={60}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1 block min-h-10 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-[#0369A1] focus:outline-2 focus:outline-[#0369A1]"
                />
              </div>

              <div>
                <label
                  htmlFor="review-city"
                  className="block text-xs font-bold text-[#0B2545] sm:text-sm"
                >
                  Kota / Daerah
                </label>
                <input
                  id="review-city"
                  type="text"
                  required
                  minLength={2}
                  maxLength={40}
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="mt-1 block min-h-10 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-[#0369A1] focus:outline-2 focus:outline-[#0369A1]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="review-service"
                className="block text-xs font-bold text-[#0B2545] sm:text-sm"
              >
                Layanan yang Digunakan
              </label>
              <select
                id="review-service"
                value={serviceUsed}
                onChange={(e) => setServiceUsed(e.target.value)}
                className="mt-1 block min-h-10 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-[#0369A1] focus:outline-2 focus:outline-[#0369A1]"
              >
                {siteConfig.services.map((service) => (
                  <option key={service.id} value={service.title}>
                    {service.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="review-comment"
                className="block text-xs font-bold text-[#0B2545] sm:text-sm"
              >
                Ulasan Anda
              </label>
              <textarea
                id="review-comment"
                required
                rows={2}
                minLength={10}
                maxLength={300}
                placeholder="Ceritakan pengalaman Anda menggunakan layanan Surya Ambulance (10-300 karakter)"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="mt-1 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0369A1] focus:outline-2 focus:outline-[#0369A1]"
              />
            </div>

            {formError && (
              <p
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-medium text-[#B91C1C] sm:text-sm"
              >
                {formError}
              </p>
            )}

            <div className="flex justify-end border-t border-slate-100 pt-3">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex min-h-11 w-full shrink-0 items-center justify-center rounded-full bg-[#0369A1] px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#075985] disabled:opacity-60 sm:w-auto"
              >
                {submitting ? "Mengirim..." : "Kirim Ulasan"}
              </button>
            </div>
          </form>
        </div>
      </dialog>

      {/* Top-center solid contrast toast alert shown after modal closes */}
      {toastMessage && (
        <div className="pointer-events-none fixed inset-x-0 top-20 z-50 flex justify-center px-4">
          <div
            role="status"
            aria-live="polite"
            className="toast-enter pointer-events-auto flex w-full max-w-lg items-start gap-3.5 rounded-2xl border border-sky-300/30 bg-[#0F4C81] px-5 py-3.5 text-white shadow-2xl shadow-[#0B2545]/25"
          >
            <span
              aria-hidden="true"
              className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15"
            >
              <CheckCircle2 className="h-5 w-5 text-white" />
            </span>
            <div className="min-w-0 flex-1 space-y-0.5">
              <p className="text-sm font-bold text-white">Ulasan Terkirim</p>
              <p className="text-xs leading-relaxed text-sky-50 sm:text-sm">
                {toastMessage}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setToastMessage("")}
              aria-label="Tutup notifikasi"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sky-100 transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
