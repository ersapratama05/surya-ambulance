export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  category: "Darurat" | "Non-Darurat" | "Khusus";
  summary: string;
  description: string;
  suitableFor: string[];
  highlights: string[];
  iconName:
    | "Siren"
    | "TriangleAlert"
    | "HeartPulse"
    | "Truck"
    | "ArrowRightLeft"
    | "MapPin"
    | "ShieldCheck"
    | "Home"
    | "Plane"
    | "HeartHandshake"
    | "Stethoscope";
  image: string;
  imageAlt: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  serviceOrCity: string;
  rating: number;
  comment: string;
  createdAt?: string;
}

const WHATSAPP_NUMBER = "6288233566104";

export function buildWhatsappUrl(message?: string): string {
  const defaultMsg =
    "Halo Surya Ambulance, saya membutuhkan informasi atau pemesanan layanan ambulans.";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    message || defaultMsg
  )}`;
}

export const siteConfig = {
  name: "Surya Ambulance",
  fullName: "Surya Ambulance Medical Service & Transport",
  tagline: "Layanan Ambulans 24 Jam Seluruh Indonesia",
  description:
    "Surya Ambulance berbasis di Semarang, siaga 24 jam melayani ambulans darurat, kecelakaan lalu lintas, antar jemput pasien, rujukan antar kota, hingga jenazah seluruh Indonesia.",
  url: (
    process.env.NEXT_PUBLIC_SITE_URL || "https://surya-ambulance.netlify.app"
  ).replace(/\/+$/, ""),
  reviewsEndpoint: process.env.NEXT_PUBLIC_REVIEWS_ENDPOINT || "",

  contact: {
    phoneDisplay: "0882-3356-6104",
    telHref: "tel:+6288233566104",
    phoneHref: buildWhatsappUrl(
      "Halo Surya Ambulance, saya membutuhkan informasi layanan ambulans."
    ),
    emergencyDisplay: "0882-3356-6104",
    emergencyHref: buildWhatsappUrl(
      "Halo Surya Ambulance, saya membutuhkan ambulans DARURAT segera. Mohon bantuannya."
    ),
    whatsappNumber: WHATSAPP_NUMBER,
    whatsappDisplay: "+62 882-3356-6104",
    email: "bharatsurya35@gmail.com",
    address:
      "Jl. Rengas Raya 195 RT 5 RW 5, Depan Bunderan, Kel. Padangsari, Kec. Banyumanik, Semarang, Jawa Tengah",
    operationalHours: "Siaga 24 Jam / 7 Hari",
    googleMapsEmbedUrl:
      "https://maps.google.com/maps?q=Jl.+Rengas+Raya+195,+Padangsari,+Banyumanik,+Semarang,+Jawa+Tengah&hl=id&z=16&output=embed",
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Jl.+Rengas+Raya+195+Padangsari+Banyumanik+Semarang+Jawa+Tengah",
  },

  navLinks: [
    { label: "Beranda", href: "/" },
    { label: "Layanan", href: "/layanan" },
    { label: "Tentang Kami", href: "/tentang-kami" },
    { label: "Kontak", href: "/kontak" },
  ],

  heroHighlights: [
    {
      id: "ambulance-emergency",
      title: "Ambulans Emergency",
      subtitle: "Respon cepat 24 jam",
      icon: "emergency" as const,
      waMessage:
        "Halo Surya Ambulance, saya butuh layanan Ambulans Emergency segera.",
    },
    {
      id: "ambulance-non-emergency",
      title: "Ambulans Non-Emergency",
      subtitle: "Antar pasien terjadwal",
      icon: "nonEmergency" as const,
      waMessage:
        "Halo Surya Ambulance, saya ingin pesan layanan Ambulans Non-Emergency.",
    },
    {
      id: "medical-transportation",
      title: "Medical Transportation",
      subtitle: "Rujukan RS & antar kota",
      icon: "transport" as const,
      waMessage:
        "Halo Surya Ambulance, saya butuh layanan Medical Transportation.",
    },
    {
      id: "medical-event-support",
      title: "Event & Kegiatan Medis",
      subtitle: "Unit siaga lokasi acara",
      icon: "event" as const,
      waMessage:
        "Halo Surya Ambulance, saya ingin pesan layanan Event & Kegiatan Medis.",
    },
  ],

  services: [
    {
      id: "ambulance-emergency",
      slug: "ambulance-emergency",
      title: "Ambulance Emergency",
      shortTitle: "Darurat 24 Jam",
      category: "Darurat",
      summary:
        "Penjemputan darurat 24 jam menuju IGD rumah sakit rujukan.",
      description:
        "Layanan ambulans darurat dengan keberangkatan prioritas untuk kondisi medis mendesak menuju IGD rumah sakit rujukan.",
      suitableFor: [
        "Kondisi mendadak yang butuh rujukan cepat ke IGD",
        "Evakuasi pasien dari rumah atau area umum ke rumah sakit",
      ],
      highlights: [
        "Prioritas keberangkatan segera",
        "Tandu standar evakuasi dan tabung oksigen siap pakai",
      ],
      iconName: "Siren",
      image: "/images/ambulance-hero.jpg",
      imageAlt: "Unit Surya Ambulance siaga layanan darurat",
    },
    {
      id: "evakuasi-kecelakaan-lalu-lintas",
      slug: "evakuasi-kecelakaan-lalu-lintas",
      title: "Kecelakaan Lalu Lintas",
      shortTitle: "Kecelakaan Lalin",
      category: "Darurat",
      summary:
        "Evakuasi cepat korban kecelakaan jalan raya menuju IGD terdekat.",
      description:
        "Layanan evakuasi darurat di lokasi kecelakaan lalu lintas dengan penanganan awal yang hati-hati menuju IGD rumah sakit terdekat.",
      suitableFor: [
        "Evakuasi korban kecelakaan kendaraan di jalan raya atau tol",
        "Penjemputan darurat yang butuh mobilisasi tandu secara hati-hati",
      ],
      highlights: [
        "Respon cepat langsung menuju titik lokasi kejadian",
        "Tandu evakuasi, P3K darurat, dan tabung oksigen siap pakai",
      ],
      iconName: "TriangleAlert",
      image: "/images/ambulance-hero.jpg",
      imageAlt: "Unit Surya Ambulance siaga evakuasi kecelakaan lalu lintas",
    },
    {
      id: "ambulance-non-emergency",
      slug: "ambulance-non-emergency",
      title: "Ambulance Non-Emergency",
      shortTitle: "Non-Darurat",
      category: "Non-Darurat",
      summary:
        "Antar jemput terjadwal untuk kontrol rutin, cuci darah, atau pulang rawat inap.",
      description:
        "Transportasi pasien terjadwal dengan kabin bersih, ber-AC, dan jadwal penjemputan tepat waktu.",
      suitableFor: [
        "Pasien pulang dari rawat inap menuju rumah",
        "Jadwal kontrol poli, fisioterapi, atau hemodialisis",
      ],
      highlights: [
        "Penjadwalan fleksibel mengikuti jadwal kontrol",
        "Kabin bersih dengan ruang nyaman bagi pendamping",
      ],
      iconName: "HeartPulse",
      image: "/images/ambulance-hospital.jpg",
      imageAlt: "Unit Surya Ambulance di area lobi penjemputan rumah sakit",
    },
    {
      id: "medical-transportation",
      slug: "medical-transportation",
      title: "Medical Transportation",
      shortTitle: "Transportasi Medis",
      category: "Non-Darurat",
      summary:
        "Kendaraan medis ber-stretcher untuk lansia, pasca-operasi, atau cek medis.",
      description:
        "Kendaraan medis dengan akses tandu stabil dan dukungan oksigen portabel selama perjalanan.",
      suitableFor: [
        "Perpindahan pasien antar fasilitas pemeriksaan medis",
        "Mobilisasi pasien lansia atau pasca-operasi",
      ],
      highlights: [
        "Perlengkapan P3K dasar dan oksigen portabel",
        "Akses keluar-masuk tandu stabil dan aman",
      ],
      iconName: "Truck",
      image: "/images/ambulance-interior.jpg",
      imageAlt: "Interior kabin Surya Ambulance dengan tandu dan oksigen",
    },
    {
      id: "ambulance-antar-kota",
      slug: "ambulance-antar-kota",
      title: "Antar Kota & Provinsi",
      shortTitle: "Seluruh Indonesia",
      category: "Khusus",
      summary:
        "Rujukan dan pemulangan pasien jarak jauh ke seluruh Indonesia.",
      description:
        "Perjalanan medis jarak jauh antar kota maupun provinsi dengan persiapan rute dan armada yang matang.",
      suitableFor: [
        "Rujukan pasien menuju rumah sakit pusat di kota lain",
        "Pemulangan pasien ke kampung halaman lintas daerah",
      ],
      highlights: [
        "Jangkauan rute seluruh Indonesia",
        "Komunikasi rute dan posisi berkala kepada keluarga",
      ],
      iconName: "MapPin",
      image: "/images/ambulance-hero.jpg",
      imageAlt: "Armada Surya Ambulance siap perjalanan antar kota",
    },
    {
      id: "medical-event-support",
      slug: "medical-event-support",
      title: "Medical Event Support",
      shortTitle: "Standby Acara",
      category: "Khusus",
      summary:
        "Unit ambulans siaga dan tim P3K untuk acara olahraga, konser, dan instansi.",
      description:
        "Penempatan unit ambulans siaga di lokasi kegiatan agar evakuasi medis dapat segera dilakukan bila diperlukan.",
      suitableFor: [
        "Turnamen olahraga, lari maraton, dan acara komunitas",
        "Konser, festival, pameran, dan proyek perusahaan",
      ],
      highlights: [
        "Unit standby di titik strategis lokasi acara",
        "Akses cepat evakuasi ke rumah sakit terdekat",
      ],
      iconName: "ShieldCheck",
      image: "/images/medical-event-support.jpg",
      imageAlt: "Tim medis siaga Surya Ambulance di tenda medis acara",
    },
    {
      id: "layanan-home-care",
      slug: "layanan-home-care",
      title: "Home Care",
      shortTitle: "Home Care",
      category: "Non-Darurat",
      summary:
        "Pendampingan perawatan kesehatan dasar untuk pasien pemulihan di rumah.",
      description:
        "Kunjungan terjadwal ke rumah untuk pasien dengan keterbatasan mobilitas dengan privasi terjaga.",
      suitableFor: [
        "Pasien dalam masa pemulihan pasca-rawat inap",
        "Pendampingan dasar untuk pasien lansia di rumah",
      ],
      highlights: [
        "Jadwal kunjungan fleksibel sesuai kesepakatan keluarga",
        "Terhubung dengan armada ambulans bila perlu rujukan",
      ],
      iconName: "Home",
      image: "/images/ambulance-hospital.jpg",
      imageAlt: "Armada Surya Ambulance pendukung layanan home care",
    },
    {
      id: "layanan-cargo-jenazah",
      slug: "layanan-cargo-jenazah",
      title: "Cargo Jenazah",
      shortTitle: "Cargo Jenazah",
      category: "Khusus",
      summary:
        "Pengiriman jenazah lintas kota dan pulau melalui jalur darat, laut, dan udara.",
      description:
        "Membantu keluarga dalam pengantaran dan administrasi pengiriman jenazah jalur darat, laut, maupun udara.",
      suitableFor: [
        "Pengiriman jenazah ke daerah asal lintas pulau",
        "Pengantaran dari rumah sakit menuju kargo bandara",
      ],
      highlights: [
        "Koordinasi administrasi dan rute pengiriman yang tertib",
        "Armada bersih khusus pengantaran jarak jauh",
      ],
      iconName: "Plane",
      image: "/images/ambulance-side.jpg",
      imageAlt: "Unit Surya Ambulance layanan cargo jenazah",
    },
    {
      id: "layanan-kedukaan",
      slug: "layanan-kedukaan",
      title: "Mobil Jenazah & Kedukaan",
      shortTitle: "Kedukaan",
      category: "Khusus",
      summary:
        "Pengantaran jenazah dari rumah sakit ke rumah duka, kediaman, atau pemakaman.",
      description:
        "Pendampingan transportasi kedukaan dalam kota maupun luar kota dengan pelayanan yang tenang dan santun.",
      suitableFor: [
        "Pengantaran dari rumah sakit menuju rumah duka atau kediaman",
        "Pengantaran menuju lokasi pemakaman dalam dan luar kota",
      ],
      highlights: [
        "Pelayanan tenang, santun, dan tepat waktu",
        "Kabin bersih serta terawat",
      ],
      iconName: "HeartHandshake",
      image: "/images/ambulance-hero.jpg",
      imageAlt: "Unit Surya Ambulance layanan transportasi kedukaan",
    },
    {
      id: "layanan-tim-medis",
      slug: "layanan-tim-medis",
      title: "Pendampingan Tim Medis",
      shortTitle: "Tim Medis",
      category: "Khusus",
      summary:
        "Tenaga medis pendamping untuk rujukan jarak jauh dan kegiatan lapangan.",
      description:
        "Personel medis pendamping bersama armada Surya Ambulance untuk menjaga kondisi pasien selama perjalanan.",
      suitableFor: [
        "Pendampingan pasien selama perjalanan rujukan jarak jauh",
        "Dukungan tim medis lapangan untuk kegiatan instansi",
      ],
      highlights: [
        "Koordinasi langsung antara pengemudi dan tim medis",
        "Pemantauan kenyamanan pasien sepanjang perjalanan",
      ],
      iconName: "Stethoscope",
      image: "/images/medical-event-support.jpg",
      imageAlt: "Tim medis pendamping Surya Ambulance",
    },
  ] satisfies ServiceItem[],

  advantages: [
    {
      title: "Respons Cepat WA",
      description: "Koordinasi langsung ke tim siaga tanpa alur berbelit.",
    },
    {
      title: "Kabin Siap Pakai",
      description: "Tandu, tabung oksigen, dan P3K rutin dicek sebelum jalan.",
    },
    {
      title: "Seluruh Indonesia",
      description: "Melayani dalam kota, lintas provinsi, hingga antar pulau.",
    },
    {
      title: "Biaya Transparan",
      description: "Estimasi rute dan tarif disampaikan jelas di awal.",
    },
  ],

  serviceAreas: [
    {
      region: "Jabodetabek & Pulau Jawa",
      coverage: "Penjemputan darurat, kontrol RS, dan rujukan antar kota.",
    },
    {
      region: "Sumatera, Bali & Nusa Tenggara",
      coverage: "Pengantaran pasien dan kedukaan jalur darat & penyeberangan.",
    },
    {
      region: "Kalimantan, Sulawesi & Papua",
      coverage: "Koordinasi rujukan lanjutan dan kargo jenazah udara & laut.",
    },
    {
      region: "Standby Event Nasional",
      coverage: "Unit ambulans siaga dan tim medis untuk acara & instansi.",
    },
  ],

  bookingSteps: [
    {
      step: "01",
      title: "Klik Layanan atau WhatsApp",
      description:
        "Pilih tombol darurat atau klik kartu layanan sesuai kebutuhan agar langsung terhubung ke chat WhatsApp.",
    },
    {
      step: "02",
      title: "Kirim Lokasi & Tujuan",
      description:
        "Informasikan titik penjemputan, rumah sakit atau kota tujuan, serta jadwal keberangkatan.",
    },
    {
      step: "03",
      title: "Unit Siap Berangkat",
      description:
        "Tim menyiapkan armada beserta perlengkapan kabin sesuai kondisi perjalanan dan segera menuju lokasi.",
    },
    {
      step: "04",
      title: "Pengantaran Sampai Tujuan",
      description:
        "Pasien diantar dengan aman dan stabil hingga proses serah terima di lokasi tujuan selesai.",
    },
  ],

  // Live reviews are loaded from Google Sheets (NEXT_PUBLIC_REVIEWS_ENDPOINT)
  testimonials: [] as TestimonialItem[],

  faqs: [
    {
      question: "Apakah melayani penjemputan di malam hari atau hari libur?",
      answer:
        "Ya, Surya Ambulance siaga 24 jam setiap hari termasuk malam hari dan tanggal merah. Hubungi WhatsApp kami untuk cek kesiapan unit terdekat.",
    },
    {
      question: "Apakah bisa melayani pengantaran ke luar kota atau luar pulau?",
      answer:
        "Bisa. Kami melayani rujukan antar kota, lintas provinsi di seluruh Indonesia, serta pengurusan kargo jenazah jalur darat, laut, dan udara.",
    },
    {
      question: "Apakah keluarga boleh ikut mendampingi pasien di dalam kabin?",
      answer:
        "Boleh. Tersedia kursi pendamping di dalam kabin agar keluarga dapat menemani pasien dengan nyaman selama perjalanan.",
    },
    {
      question: "Informasi apa saja yang perlu disiapkan saat memesan?",
      answer:
        "Cukup kirim nama pemesan, alamat penjemputan, lokasi tujuan, kondisi umum pasien (butuh tandu/oksigen atau tidak), dan jadwal keberangkatan via WhatsApp.",
    },
  ] satisfies FaqItem[],
};
