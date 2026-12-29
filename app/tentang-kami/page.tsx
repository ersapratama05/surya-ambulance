import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ShieldCheck,
  Clock,
  MapPinned,
  Stethoscope,
  ReceiptText,
  Truck,
  Handshake,
  Zap,
  Heart,
  ArrowRight,
} from "lucide-react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Mengenal Surya Ambulance Medical Service & Transport: profil operasional berbasis di Semarang, standar armada medis, nilai pelayanan, dan layanan 24 jam seluruh Indonesia.",
};

const coreValues = [
  {
    icon: Handshake,
    title: "Profesional",
    description:
      "Bekerja tertib sesuai prosedur keselamatan pasien dan koordinasi rumah sakit.",
  },
  {
    icon: ShieldCheck,
    title: "Aman",
    description:
      "Mengutamakan kestabilan dan kenyamanan pasien sepanjang perjalanan.",
  },
  {
    icon: Zap,
    title: "Cepat",
    description:
      "Respons langsung via WhatsApp agar unit segera meluncur tanpa alur berbelit.",
  },
  {
    icon: Heart,
    title: "Peduli",
    description:
      "Melayani dengan sikap tenang, santun, dan membantu meringankan beban keluarga.",
  },
];

const operationalStandards = [
  {
    icon: Truck,
    title: "Armada & Kabin Siap Pakai",
    description:
      "Tandu dorong stabil, tabung oksigen, tas medis P3K, dan AC kabin rutin dicek sebelum jalan.",
  },
  {
    icon: Stethoscope,
    title: "Tim Berpengalaman",
    description:
      "Pengemudi terlatih dan tenaga medis pendamping yang terbiasa menangani pasien dengan tenang.",
  },
  {
    icon: ReceiptText,
    title: "Koordinasi & Biaya Jelas",
    description:
      "Kesiapan unit, estimasi waktu jemput, serta rincian tarif disampaikan terbuka di awal.",
  },
  {
    icon: Clock,
    title: "Siaga 24 Jam Setiap Hari",
    description:
      "Melayani penjemputan darurat, kontrol terjadwal, standby acara, hingga layanan kedukaan.",
  },
];

export default function TentangKamiPage() {
  return (
    <div className="bg-white">
      {/* 1. Lanjutan dari Tentang Surya Ambulance — background putih dengan garis biru-merah terpisah di belakang cutout petugas */}
      <section className="relative overflow-hidden border-b border-sky-100/90 bg-white pt-22 sm:pt-24 lg:pt-24">
        {/* Background putih menyatu + garis diagonal biru & merah terpisah seperti hero utama */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-white via-[#F8FBFF]/60 to-[#EFF6FF]/45 lg:bg-gradient-to-r lg:from-white lg:via-white lg:to-[#DBEAFE]/65" />
          <div className="hidden lg:block lg:absolute lg:inset-y-0 lg:left-0 lg:w-[55%] lg:bg-gradient-to-r lg:from-white lg:via-white/95 lg:to-transparent" />

          {/* Garis biru & merah terpisah di latar belakang kanan atas */}
          <div className="hidden lg:block">
            <div className="absolute -top-14 right-[19%] h-84 w-24 rotate-[34deg] bg-gradient-to-b from-[#3B82F6]/85 via-[#60A5FA]/50 to-transparent" />
            <div className="absolute top-6 right-[17.5%] h-48 w-2.5 rotate-[34deg] bg-[#DC2626]/90" />
            <div className="absolute top-44 -right-12 h-16 w-88 -rotate-[28deg] bg-[#DC2626]" />
            <div className="absolute top-28 -right-10 h-14 w-88 -rotate-[28deg] bg-[#0284C7]/90" />
          </div>
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="hero-animate grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left: Heading, Profile Copy, and Key Highlights */}
            <div className="pb-6 pt-2 lg:col-span-6 lg:self-center lg:py-12">
              <div className="space-y-3.5">
                <h1 className="hero-anim-title text-[clamp(1.85rem,1.25rem+1.8vw,2.75rem)] font-extrabold leading-[1.15] tracking-tight text-[#0B2545]">
                  Tentang{" "}
                  <span className="text-[#0369A1]">Surya Ambulance</span>
                </h1>
                <p className="hero-anim-desc text-sm leading-relaxed text-slate-600 sm:text-base">
                  Surya Ambulance Medical Service &amp; Transport adalah
                  penyedia layanan transportasi medis yang berbasis di
                  Banyumanik, Semarang. Kami hadir untuk membantu pasien dan
                  keluarga mendapatkan akses mobil ambulans yang cepat, layak,
                  dan mudah dihubungi kapan saja.
                </p>
                <p className="hero-anim-desc text-sm leading-relaxed text-slate-600 sm:text-base">
                  Mulai dari penjemputan darurat dalam kota, kontrol rutin rumah
                  sakit, rujukan lintas provinsi, hingga pengiriman jenazah
                  antar pulau, setiap perjalanan disiapkan dengan pengecekan
                  kabin dan komunikasi rute yang jelas dari awal.
                </p>
              </div>

              <div className="hero-anim-bar mt-7 grid grid-cols-3 divide-x divide-slate-200/90 border-t border-slate-200/80 pt-5 text-center sm:text-left">
                <div className="flex flex-col items-center gap-1.5 pr-2 sm:flex-row sm:items-center sm:gap-2.5 sm:pr-4">
                  <Clock
                    className="h-5 w-5 shrink-0 text-[#0369A1]"
                    strokeWidth={1.9}
                    aria-hidden="true"
                  />
                  <span className="text-xs font-bold text-[#0B2545] sm:text-sm">
                    Siaga 24 Jam
                  </span>
                </div>
                <div className="flex flex-col items-center gap-1.5 px-2 sm:flex-row sm:items-center sm:gap-2.5 sm:px-4">
                  <ShieldCheck
                    className="h-5 w-5 shrink-0 text-[#0369A1]"
                    strokeWidth={1.9}
                    aria-hidden="true"
                  />
                  <span className="text-xs font-bold text-[#0B2545] sm:text-sm">
                    Kabin Medis
                  </span>
                </div>
                <div className="flex flex-col items-center gap-1.5 pl-2 sm:flex-row sm:items-center sm:gap-2.5 sm:pl-4">
                  <MapPinned
                    className="h-5 w-5 shrink-0 text-[#0369A1]"
                    strokeWidth={1.9}
                    aria-hidden="true"
                  />
                  <span className="text-xs font-bold text-[#0B2545] sm:text-sm">
                    Seluruh Indonesia
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Cutout transparan petugas & ambulans menempel rapi di tepi bawah */}
            <div className="hero-anim-car lg:col-span-6 lg:self-end">
              <div className="relative ml-auto w-full max-w-[560px]">
                <Image
                  src="/images/petugas-surya-cutout.webp"
                  alt="Petugas Surya Ambulance berseragam resmi menyiapkan tandu di bagian belakang unit ambulans"
                  width={1200}
                  height={736}
                  priority
                  fetchPriority="high"
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  className="block h-auto w-full object-contain object-bottom drop-shadow-[0_12px_24px_rgba(11,37,69,0.12)]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Nilai-Nilai yang Kami Junjung (desain 4 kolom bersih dalam container biru lembut) */}
      <section className="bg-white pt-10 pb-4 sm:pt-12 sm:pb-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-sky-100 bg-[#EFF6FF]/75 px-6 py-10 sm:px-10 sm:py-12">
            <svg
              aria-hidden="true"
              viewBox="0 0 120 120"
              className="pointer-events-none absolute -right-6 top-1/2 hidden h-52 w-52 -translate-y-1/2 text-[#0369A1]/7 lg:block"
              fill="currentColor"
            >
              <rect x="46" y="8" width="28" height="104" rx="8" />
              <rect
                x="46"
                y="8"
                width="28"
                height="104"
                rx="8"
                transform="rotate(60 60 60)"
              />
              <rect
                x="46"
                y="8"
                width="28"
                height="104"
                rx="8"
                transform="rotate(120 60 60)"
              />
            </svg>

            <ScrollReveal
              variant="up"
              className="relative mx-auto max-w-2xl text-center"
            >
              <h2 className="text-2xl font-extrabold tracking-tight text-[#0B2545] sm:text-3xl">
                Nilai-Nilai yang Kami Junjung
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                Kami percaya bahwa pelayanan medis bukan sekadar perjalanan,
                tetapi tentang kepedulian dan tanggung jawab.
              </p>
            </ScrollReveal>

            <div className="relative mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-sky-200/80">
              {coreValues.map((value, idx) => {
                const Icon = value.icon;
                return (
                  <ScrollReveal
                    key={value.title}
                    variant="card"
                    delayMs={idx * 80}
                    className="flex flex-col items-center px-4 text-center"
                  >
                    <Icon
                      className="h-8 w-8 text-[#0369A1]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <h3 className="mt-3 text-base font-bold text-[#0B2545]">
                      {value.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {value.description}
                    </p>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Standar Armada & Pelayanan (2 kolom kiri penjelasan + kanan grid 2x2) */}
      <section className="bg-white py-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <ScrollReveal variant="left" className="space-y-3.5 lg:col-span-5">
              <h2 className="text-2xl font-extrabold tracking-tight text-[#0B2545] sm:text-3xl">
                Standar Armada &amp; Pelayanan
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                Kami menjaga kesiapan unit, kelengkapan kabin medis, serta
                koordinasi langsung via WhatsApp agar keluarga pasien merasa
                tenang di setiap penugasan.
              </p>
              <div className="pt-1">
                <Link
                  href="/layanan"
                  className="inline-flex min-h-10 items-center gap-2 rounded-full border border-sky-200 bg-white px-5 py-2 text-sm font-bold text-[#0369A1] shadow-[0_1px_2px_rgba(11,37,69,0.04)] transition-colors hover:border-[#0369A1] hover:bg-[#0369A1] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0369A1]"
                >
                  <span>Lihat Daftar Layanan</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {operationalStandards.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <ScrollReveal
                    key={item.title}
                    variant="card"
                    delayMs={idx * 80}
                    className="h-full"
                  >
                    <div className="flex h-full items-start gap-3.5 rounded-2xl border border-slate-200/90 bg-[#F8FBFF]/65 p-5 shadow-[0_1px_2px_rgba(11,37,69,0.03)]">
                      <Icon
                        className="mt-0.5 h-6 w-6 shrink-0 text-[#0369A1]"
                        strokeWidth={1.85}
                        aria-hidden="true"
                      />
                      <div>
                        <h3 className="text-sm font-bold text-[#0B2545] sm:text-base">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
