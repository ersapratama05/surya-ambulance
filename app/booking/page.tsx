import { Suspense } from "react";
import type { Metadata } from "next";
import { PhoneCall, ShieldAlert, Clock } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Badge } from "@/components/ui/badge";
import { BookingForm } from "@/components/forms/booking-form";

export const metadata: Metadata = {
  title: "Booking Ambulans",
  description:
    "Formulir pemesanan layanan Surya Ambulance Medical Service & Transport untuk kebutuhan ambulans darurat, non-darurat, rujukan pasien, atau standby acara.",
};

export default function BookingPage() {
  return (
    <>
      <section className="border-b border-slate-200 bg-slate-50 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <Badge variant="medical">Pemesanan Layanan</Badge>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#0B2545] sm:text-4xl">
              Booking Layanan Ambulans
            </h1>
            <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
              Isi detail lokasi penjemputan, tujuan, serta jadwal yang dibutuhkan.
              Untuk kondisi darurat yang membutuhkan penanganan segera, gunakan
              tombol panggilan telepon langsung.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
                <h2 className="text-xl font-extrabold text-[#0B2545] sm:text-2xl">
                  Formulir Permintaan Ambulans
                </h2>
                <p className="mt-1.5 mb-6 text-sm text-slate-600">
                  Lengkapi data pemesanan di bawah ini. Tidak perlu mencantumkan
                  informasi rekam medis sensitif.
                </p>

                <Suspense
                  fallback={
                    <div className="py-10 text-sm text-slate-500">
                      Memuat formulir pemesanan...
                    </div>
                  }
                >
                  <BookingForm />
                </Suspense>
              </div>
            </div>

            <aside className="lg:col-span-4 space-y-5">
              <div className="rounded-2xl border border-red-200 bg-red-50 p-6 space-y-3">
                <div className="flex items-center gap-2 text-[#DC2626]">
                  <ShieldAlert className="h-5 w-5" aria-hidden="true" />
                  <h3 className="text-base font-bold">Kondisi Darurat?</h3>
                </div>
                <p className="text-sm leading-relaxed text-slate-700">
                  Jika pasien membutuhkan penjemputan segera, hubungi langsung nomor
                  darurat kami tanpa menunggu pengisian formulir.
                </p>
                <a
                  href={siteConfig.contact.emergencyHref}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#DC2626] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#B91C1C]"
                >
                  <PhoneCall className="h-4 w-4" aria-hidden="true" />
                  <span>Call Now: {siteConfig.contact.emergencyDisplay}</span>
                </a>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 space-y-3">
                <div className="flex items-center gap-2 text-[#0B2545]">
                  <Clock className="h-5 w-5 text-[#0284C7]" aria-hidden="true" />
                  <h3 className="text-base font-bold">Catatan Pemesanan</h3>
                </div>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li>
                    • Pastikan titik penjemputan dan nomor telepon aktif tertulis
                    dengan benar.
                  </li>
                  <li>
                    • Untuk perjalanan antar kota atau event standby, disarankan
                    konfirmasi jadwal lebih awal.
                  </li>
                  <li>
                    • Pengiriman data saat ini diteruskan melalui WhatsApp resmi
                    karena belum terhubung ke database backend.
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
