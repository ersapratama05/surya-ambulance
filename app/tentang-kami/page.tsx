import type { Metadata } from "next";
import Image from "next/image";
import { ShieldCheck, HeartHandshake, Award, Compass, Target } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/motion/reveal";
import { CtaBanner } from "@/components/sections/cta-banner";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Profil Surya Ambulance Medical Service & Transport, visi, misi, komitmen keselamatan dan kenyamanan pasien, serta standar profesionalisme layanan.",
};

export default function TentangKamiPage() {
  return (
    <>
      {/* Header */}
      <section className="border-b border-slate-200 bg-slate-50 py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <Badge variant="medical">Profil Perusahaan</Badge>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#0B2545] sm:text-4xl">
              Tentang Surya Ambulance Medical Service &amp; Transport
            </h1>
            <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
              Penyedia layanan ambulans dan transportasi medis yang berfokus pada
              keselamatan, ketenangan, dan kepastian koordinasi bagi pasien serta
              keluarga.
            </p>
          </div>
        </div>
      </section>

      {/* Profil & Visual */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-5">
              <Reveal>
                <p className="text-xs font-bold uppercase tracking-widest text-[#0284C7]">
                  Sekilas Profil
                </p>
                <h2 className="mt-2 text-2xl font-extrabold text-[#0B2545] sm:text-3xl">
                  Mendampingi Mobilitas Medis dengan Penuh Tanggung Jawab
                </h2>
                <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                  <p>
                    <strong>Surya Ambulance Medical Service &amp; Transport</strong>{" "}
                    hadir untuk membantu masyarakat, keluarga pasien, fasilitas
                    kesehatan, serta penyelenggara acara dalam menyediakan layanan
                    transportasi medis yang aman dan tertib.
                  </p>
                  <p>
                    Kami memahami bahwa setiap perjalanan medis—baik dalam kondisi
                    darurat maupun kontrol terjadwal—membutuhkan armada yang siap,
                    kebersihan kabin yang terjaga, serta sikap kru yang santun dan
                    empatik.
                  </p>
                  <p className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-500">
                    Catatan: Bagian profil ini disiapkan sebagai konten awal yang
                    mudah disesuaikan dengan sejarah pendirian, legalitas, dan data
                    resmi perusahaan Anda.
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <Reveal delay={0.08}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-md">
                  <Image
                    src="/images/ambulance-side.jpg"
                    alt="Armada Surya Ambulance Medical Service & Transport tampak samping"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Visi & Misi */}
      <section className="border-y border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-2xl border border-slate-200 bg-white p-8">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-[#0284C7]">
                  <Compass className="h-6 w-6" aria-hidden="true" />
                </span>
                <h2 className="mt-5 text-xl font-extrabold text-[#0B2545]">
                  Visi
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  Menjadi mitra layanan ambulans dan transportasi medis yang
                  terpercaya, responsif, dan mengutamakan standar keselamatan serta
                  kenyamanan pasien di setiap perjalanan.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="h-full rounded-2xl border border-slate-200 bg-white p-8">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-[#0284C7]">
                  <Target className="h-6 w-6" aria-hidden="true" />
                </span>
                <h2 className="mt-5 text-xl font-extrabold text-[#0B2545]">
                  Misi
                </h2>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                  <li>
                    • Menjaga kesiapan armada, kebersihan kabin, serta perlengkapan
                    transportasi pasien sebelum bertugas.
                  </li>
                  <li>
                    • Memberikan koordinasi pemesanan yang cepat, jelas, dan mudah
                    diakses oleh keluarga maupun instansi.
                  </li>
                  <li>
                    • Mengedepankan sikap profesional, empati, dan kehati-hatian
                    dalam setiap pengantaran darurat maupun non-darurat.
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Komitmen Nilai */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-bold uppercase tracking-widest text-[#0284C7]">
                Prinsip Kerja
              </p>
              <h2 className="text-2xl font-extrabold text-[#0B2545] sm:text-3xl">
                Komitmen Keselamatan &amp; Profesionalisme
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            <Reveal>
              <div className="h-full rounded-2xl border border-slate-200 p-6">
                <ShieldCheck className="h-7 w-7 text-[#0284C7]" aria-hidden="true" />
                <h3 className="mt-4 text-lg font-bold text-[#0B2545]">
                  Keselamatan Pasien
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Penempatan tandu yang stabil, pengemudian yang halus, dan
                  pemeriksaan kelengkapan dasar kabin sebelum keberangkatan.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div className="h-full rounded-2xl border border-slate-200 p-6">
                <HeartHandshake
                  className="h-7 w-7 text-[#0284C7]"
                  aria-hidden="true"
                />
                <h3 className="mt-4 text-lg font-bold text-[#0B2545]">
                  Kenyamanan &amp; Empati
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Lingkungan kabin yang bersih dan sejuk serta pelayanan ramah agar
                  pasien dan keluarga merasa tenang selama perjalanan.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="h-full rounded-2xl border border-slate-200 p-6">
                <Award className="h-7 w-7 text-[#0284C7]" aria-hidden="true" />
                <h3 className="mt-4 text-lg font-bold text-[#0B2545]">
                  Profesionalisme Layanan
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Ketepatan waktu penjemputan, komunikasi yang transparan, serta
                  koordinasi tertib di lokasi asal maupun fasilitas tujuan.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
