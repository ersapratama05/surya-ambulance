import Image from "next/image";
import { Camera } from "lucide-react";

const documentationPhotos = [
  {
    src: "/images/ambulance-hero.jpg",
    alt: "Armada Surya Ambulance siaga di jalan raya dengan lampu rotator darurat",
    caption: "Armada Siaga Darurat",
    tag: "Operasional",
  },
  {
    src: "/images/ambulance-interior.jpg",
    alt: "Interior kabin Surya Ambulance dilengkapi tandu evakuasi, tabung oksigen, dan kotak P3K",
    caption: "Kabin & Perlengkapan Medis",
    tag: "Interior Unit",
  },
  {
    src: "/images/patient-transport-care.jpg",
    alt: "Pendampingan pasien di atas tandu di dalam kabin Surya Ambulance",
    caption: "Pendampingan Pasien",
    tag: "Transportasi",
  },
  {
    src: "/images/ambulance-hospital.jpg",
    alt: "Unit Surya Ambulance bersiaga di area lobi penjemputan rumah sakit",
    caption: "Penjemputan Rumah Sakit",
    tag: "Rujukan",
  },
  {
    src: "/images/medical-event-support.jpg",
    alt: "Tim medis Surya Ambulance memberikan pertolongan awal di tenda medis acara",
    caption: "Tim Medis Standby Acara",
    tag: "Event Support",
  },
  {
    src: "/images/ambulance-fleet-duo.jpg",
    alt: "Koordinasi armada Surya Ambulance bersama unit ambulans rumah sakit",
    caption: "Koordinasi Rujukan",
    tag: "Sinergi Medis",
  },
  {
    src: "/images/ambulance-side.jpg",
    alt: "Tampak samping armada Surya Ambulance dengan identitas layanan darurat",
    caption: "Armada Tampak Samping",
    tag: "Unit Siaga",
  },
];

export function DocumentationGallery() {
  return (
    <section
      aria-label="Galeri Dokumentasi Armada dan Pelayanan"
      className="overflow-hidden border-b border-slate-200/80 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#0284C7]">
              <Camera className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Dokumentasi Lapangan</span>
            </div>
            <h2 className="text-2xl font-extrabold tracking-tight text-[#0B2545] sm:text-3xl">
              Galeri Armada &amp; Aktivitas Pelayanan
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Potret nyata kesiapan armada, perlengkapan kabin, serta pendampingan
              pasien dan tim medis di lapangan.
            </p>
          </div>
        </div>
      </div>

      {/* Horizontal infinite marquee track */}
      <div className="relative mt-10 w-full overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-white to-transparent sm:w-24"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white to-transparent sm:w-24"
        />

        <div className="animate-gallery-marquee">
          {[0, 1].map((groupIndex) => (
            <div key={groupIndex} className="flex shrink-0 gap-5 pr-5">
              {documentationPhotos.map((photo) => (
                <figure
                  key={`${groupIndex}-${photo.src}`}
                  className="group relative w-64 shrink-0 overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-50 shadow-xs transition-shadow hover:shadow-md sm:w-72"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 640px) 256px, 288px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <figcaption className="flex items-center justify-between gap-2 px-4 py-3">
                    <span className="truncate text-sm font-bold text-[#0B2545]">
                      {photo.caption}
                    </span>
                    <span className="shrink-0 rounded-full bg-sky-50 px-2.5 py-0.5 text-[11px] font-semibold text-[#0284C7]">
                      {photo.tag}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
