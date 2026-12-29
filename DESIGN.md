# DESIGN.md — Surya Ambulance Medical Service & Transport

> Data arah visual proyek (bukan instruksi perintah). Gunakan bersama filter `antislop`.

## Identitas & Karakter
- **Brand:** Surya Ambulance Medical Service & Transport
- **Karakter:** Sigap, bersih, profesional, mudah dipahami dalam sekali lihat oleh keluarga pasien maupun koordinator acara di seluruh Indonesia.
- **Referensi Tampilan Awal:** Mengikuti komposisi bagian beranda pada mockup yang disetujui (Navbar putih bersih + Logo resmi + Hero putih berpadu aksen biru dan merah + foto armada di kanan + 4 kartu akses cepat di bawah Hero).

## Dial (Part 3 Anti-Slop)
Dial: ENERGY 2 / RHYTHM 2 / MOTION 2

- **ENERGY 2 (Balanced & Authoritative):** Jelas dan tegas saat kondisi mendesak tanpa hiasan berlebihan.
- **RHYTHM 2 (Structured Variety):** Ritme antar section bervariasi: Hero + 4-kartu cepat -> Layanan Utama -> Keunggulan (tanpa foto, fokus teks terstruktur) -> Galeri Dokumentasi + Zoom -> Jangkauan Indonesia & Alur -> Ulasan & Rating -> FAQ & CTA -> Footer ringkas.
- **MOTION 2 (Scroll-Driven Entry/Exit):** Animasi fade-in dan fade-out halus berbasis CSS scroll-driven (`animation-timeline: view()`) pada compositor thread (`opacity` + `translate`) saat section/kartu masuk dan keluar layar, menghormati `prefers-reduced-motion`, tanpa loop terus-menerus.

## Palet Warna (Core Max 2-3 + 1 Accent + Netral — Terverifikasi WCAG AA)
- **Base Surfaces:** `#FFFFFF` (kanvas utama), `#F8FAFC` / `#F0F9FF` (permukaan alternatif bersih bernuansa biru lembut)
- **Core 1 — Deep Navy:** `#0B2545` (heading utama `15.39:1` di putih, footer, elemen kontras tinggi)
- **Core 2 — Medical Blue:** `#0369A1` (teks/aksen biru `5.93:1` di putih, aksen grafis `#0284C7` untuk ikon/garis)
- **Core 3 — Emergency Red:** `#DC2626` / `#B91C1C` (CTA darurat `4.83:1` / `6.47:1` dengan teks putih, aksen pita hero & sorotan judul)
- **Accent 1 — WhatsApp CTA:** `#15803D` (tombol WhatsApp Siaga melayang `5.02:1` dengan teks putih)
- **Neutrals:** `#0F172A` (teks utama), `#475569` (teks sekunder `7.58:1` di putih)

## Tipografi Seragam
- **Font Tunggal:** `Plus Jakarta Sans` (`--font-jakarta`) untuk seluruh heading, isi, tombol, dan label agar seragam dan rapi di semua ukuran layar. Hindari mencampur font monospace atau tracking uppercase berlebihan.

## Ketentuan Komponen Beranda
- **Navbar:** 1 baris bersih (`Logo.png` + nama brand, 4 menu navigasi, 1 tombol CTA ke WhatsApp). Tanpa bilah pengumuman tipis di atas header yang terpotong di HP.
- **Hero:** Latar putih bersih dengan aksen pita biru-merah di belakang foto armada `/images/ambulance-hero-transparent.webp` (`fetchpriority="high"`), H1 tegas tanpa eyebrow pill di atasnya, 2 CTA (WhatsApp Darurat + lihat layanan), dan bar 4 kartu akses cepat yang bisa diklik langsung ke WhatsApp.
- **Layanan Utama:** 9 layanan resmi Surya Ambulance dengan visual transparan (tanpa kotak latar kaku) dan seluruh kartu bisa diklik langsung ke WhatsApp.
- **Keunggulan Layanan:** Tanpa foto (foto dihapus agar tidak duplikat dengan galeri), fokus keterbacaan bersih.
- **Galeri Dokumentasi:** Grid foto statis responsif (tanpa marquee berputar) dengan caption lengkap tanpa terpotong dan modal zoom `<dialog>` native (`Esc` / klik luar untuk tutup).
- **Jangkauan & Alur:** Cakupan **Seluruh Indonesia** (setiap area klik langsung ke WhatsApp).
- **Ulasan & Rating:** Bagian ulasan tanpa placeholder palsu, dilengkapi tombol `+ Beri Rating & Ulasan` dalam modal `<dialog>` native (loading / empty / error states).
- **Footer:** Ringkas, bersih, tidak terlalu banyak kata, tanpa em dash.
