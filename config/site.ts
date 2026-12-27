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

export const siteConfig = {
  name: "Surya Ambulance",
  fullName: "Surya Ambulance Medical Service & Transport",
  tagline: "Layanan Ambulans & Transportasi Medis Terpercaya",
  description:
    "Surya Ambulance Medical Service & Transport menyediakan layanan ambulans darurat, non-darurat, transportasi medis, rujukan antar kota, dan dukungan medis acara dengan respons cepat dan penuh kehati-hatian.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://surya-ambulance.example.com",

  /**
   * Informasi kontak dan lokasi resmi Surya Ambulance Medical Service & Transport.
   */
  contact: {
    phoneDisplay: "0882-3356-6104",
    phoneHref: "tel:+6288233566104",
    emergencyDisplay: "0882-3356-6104",
    emergencyHref: "tel:+6288233566104",
    whatsappNumber: "6288233566104",
    whatsappDisplay: "+62 882-3356-6104",
    email: "bharatsurya35@gmail.com",
    address:
      "Jl. Rengas Raya 195 RT 5 RW 5, Depan Bunderan, Kel. Padangsari, Kec. Banyumanik, Semarang, Jawa Tengah",
    operationalHours: "Siaga 24 Jam / 7 Hari (Placeholder — sesuaikan jika ada jadwal khusus)",
    googleMapsEmbedUrl:
      "https://maps.google.com/maps?q=Jl.+Rengas+Raya+195+Padangsari+Banyumanik+Semarang+Jawa+Tengah&t=&z=16&ie=UTF8&iwloc=&output=embed",
  },

  navLinks: [
    { label: "Beranda", href: "/" },
    { label: "Layanan", href: "/layanan" },
    { label: "Tentang Kami", href: "/tentang-kami" },
    { label: "Kontak", href: "/kontak" },
  ],

  services: [
    {
      id: "ambulance-emergency",
      slug: "ambulance-emergency",
      title: "Ambulance Emergency",
      shortTitle: "Darurat 24 Jam",
      category: "Darurat",
      summary:
        "Penjemputan dan evakuasi medis darurat dengan respons cepat menuju fasilitas kesehatan tujuan.",
      description:
        "Layanan ambulans untuk kondisi mendesak yang membutuhkan penjemputan segera dari lokasi kejadian, rumah, atau fasilitas kesehatan menuju IGD rumah sakit rujukan.",
      suitableFor: [
        "Kondisi medis mendadak yang memerlukan rujukan segera ke IGD",
        "Evakuasi pasien dari rumah atau tempat umum ke rumah sakit",
        "Koordinasi pengantaran darurat dalam kota maupun area sekitar",
      ],
      highlights: [
        "Prioritas keberangkatan cepat",
        "Dilengkapi tandu/stretcher standar evakuasi & tabung oksigen",
        "Pendampingan tim operasional berpengalaman",
      ],
      iconName: "Siren",
      image: "/images/ambulance-hero.jpg",
      imageAlt:
        "Armada Surya Ambulance siap siaga di jalan raya dengan lampu rotator menyala",
    },
    {
      id: "ambulance-non-emergency",
      slug: "ambulance-non-emergency",
      title: "Ambulance Non-Emergency",
      shortTitle: "Non-Darurat",
      category: "Non-Darurat",
      summary:
        "Transportasi pasien terjadwal untuk kontrol rutin, pulang rawat inap, atau kunjungan klinik.",
      description:
        "Layanan antar-jemput pasien non-darurat yang mengutamakan kenyamanan, ketepatan waktu, serta keamanan posisi pasien selama perjalanan.",
      suitableFor: [
        "Pasien pulang dari rawat inap rumah sakit menuju rumah",
        "Jadwal kontrol rutin, fisioterapi, atau hemodialisis",
        "Pasien dengan keterbatasan mobilitas yang memerlukan posisi berbaring",
      ],
      highlights: [
        "Penjadwalan fleksibel sesuai waktu janji temu",
        "Kabin bersih, ber-AC, dan nyaman untuk pasien serta pendamping",
        "Penjemputan tepat waktu dari kamar perawatan atau rumah",
      ],
      iconName: "HeartPulse",
      image: "/images/ambulance-hospital.jpg",
      imageAlt:
        "Unit Surya Ambulance terparkir rapi di area lobi penjemputan rumah sakit",
    },
    {
      id: "medical-transportation",
      slug: "medical-transportation",
      title: "Medical Transportation",
      shortTitle: "Transportasi Medis",
      category: "Non-Darurat",
      summary:
        "Layanan transportasi medis terencana dengan perlengkapan dasar pemantauan kenyamanan pasien.",
      description:
        "Solusi mobilitas medis bagi pasien yang membutuhkan kendaraan khusus ber-stretcher maupun kursi pendamping dengan standar kebersihan kabin yang terjaga.",
      suitableFor: [
        "Mobilisasi pasien antar fasilitas pemeriksaan diagnostik",
        "Pengantaran pasien lansia atau pasca-operasi",
        "Kebutuhan transportasi medis dengan dukungan oksigen portabel",
      ],
      highlights: [
        "Interior kabin higienis dengan perlengkapan P3K dasar",
        "Akses keluar-masuk tandu yang stabil dan aman",
        "Komunikasi transparan dengan keluarga pasien",
      ],
      iconName: "Truck",
      image: "/images/ambulance-interior.jpg",
      imageAlt:
        "Interior kabin Surya Ambulance dilengkapi tandu pasien, tabung oksigen, dan kotak P3K",
    },
    {
      id: "ambulance-antar-kota",
      slug: "ambulance-antar-kota",
      title: "Ambulance Antar Kota",
      shortTitle: "Antar Kota",
      category: "Khusus",
      summary:
        "Layanan pengantaran pasien jarak jauh antar kota atau lintas wilayah dengan persiapan armada matang.",
      description:
        "Melayani perjalanan medis jarak jauh antar kota maupun antar provinsi bagi pasien yang perlu dirujuk atau kembali ke daerah asal dengan aman dan nyaman.",
      suitableFor: [
        "Rujukan pasien dari daerah menuju rumah sakit pusat di kota lain",
        "Pemulangan pasien ke kampung halaman dengan pengawasan perjalanan",
        "Perjalanan medis jarak jauh yang membutuhkan kenyamanan ekstra",
      ],
      highlights: [
        "Pemeriksaan kesiapan armada dan perlengkapan sebelum berangkat",
        "Estimasi rute dan komunikasi berkala kepada keluarga",
        "Kenyamanan kabin untuk perjalanan durasi panjang",
      ],
      iconName: "MapPin",
      image: "/images/ambulance-hero.jpg",
      imageAlt:
        "Armada Surya Ambulance siap melayani perjalanan medis antar kota",
    },
    {
      id: "medical-event-support",
      slug: "medical-event-support",
      title: "Medical Event Support",
      shortTitle: "Standby Acara",
      category: "Khusus",
      summary:
        "Penyediaan unit ambulans siaga dan pos pertolongan pertama untuk acara olahraga, konser, maupun korporasi.",
      description:
        "Mendukung penyelenggara acara dalam menjaga kesiapsiagaan medis di lokasi kegiatan, termasuk penempatan unit ambulans standby dan area penanganan awal.",
      suitableFor: [
        "Turnamen olahraga, maraton, dan kegiatan komunitas",
        "Konser musik, festival, pameran, dan acara berskala besar",
        "Kegiatan perusahaan, upacara, atau proyek lapangan",
      ],
      highlights: [
        "Unit ambulans standby di titik strategis lokasi acara",
        "Kesiapan tandu evakuasi dan pertolongan pertama awal",
        "Akses evakuasi cepat ke rumah sakit terdekat bila diperlukan",
      ],
      iconName: "ShieldCheck",
      image: "/images/medical-event-support.jpg",
      imageAlt:
        "Tim medis siaga Surya Ambulance memberikan penanganan awal di tenda medis acara",
    },
    {
      id: "layanan-home-care",
      slug: "layanan-home-care",
      title: "Layanan Home Care",
      shortTitle: "Home Care",
      category: "Non-Darurat",
      summary:
        "Pendampingan perawatan kesehatan dasar di rumah bagi pasien pemulihan, lansia, atau dengan mobilitas terbatas.",
      description:
        "Layanan kunjungan dan pendampingan kesehatan di rumah agar pasien tetap mendapatkan perhatian yang nyaman tanpa harus sering berpindah ke fasilitas kesehatan.",
      suitableFor: [
        "Pasien dalam masa pemulihan pasca-rawat inap di rumah",
        "Pendampingan perawatan dasar untuk pasien lansia",
        "Kebutuhan kunjungan terjadwal sesuai kesepakatan keluarga",
      ],
      highlights: [
        "Kunjungan terjadwal dengan komunikasi yang jelas kepada keluarga",
        "Mengutamakan kenyamanan dan privasi pasien di rumah",
        "Terintegrasi dengan layanan transportasi ambulans bila diperlukan rujukan",
      ],
      iconName: "Home",
      image: "/images/ambulance-hospital.jpg",
      imageAlt:
        "Armada Surya Ambulance siap mendukung layanan kunjungan dan home care",
    },
    {
      id: "layanan-cargo-jenazah",
      slug: "layanan-cargo-jenazah",
      title: "Layanan Cargo Jenazah",
      shortTitle: "Cargo Jenazah",
      category: "Khusus",
      summary:
        "Pengurusan transportasi dan pengiriman jenazah antar kota, antar pulau, maupun melalui jalur udara secara tertib.",
      description:
        "Membantu keluarga dalam proses koordinasi pengantaran jenazah ke bandara maupun kota tujuan dengan prosedur yang rapi, hormat, dan terencana.",
      suitableFor: [
        "Pengiriman jenazah menuju daerah asal lintas kota atau lintas pulau",
        "Koordinasi pengantaran dari rumah sakit menuju terminal kargo bandara",
        "Kebutuhan pendampingan administrasi pengiriman jenazah",
      ],
      highlights: [
        "Koordinasi alur penjemputan dan pengantaran yang tertib",
        "Armada khusus yang bersih dan terjaga",
        "Komunikasi transparan kepada pihak keluarga sepanjang proses",
      ],
      iconName: "Plane",
      image: "/images/ambulance-side.jpg",
      imageAlt:
        "Armada Surya Ambulance siap melayani pengantaran dan cargo jenazah",
    },
    {
      id: "layanan-kedukaan",
      slug: "layanan-kedukaan",
      title: "Layanan Kedukaan",
      shortTitle: "Kedukaan",
      category: "Khusus",
      summary:
        "Layanan pengantaran jenazah dan pendampingan transportasi kedukaan dari rumah sakit atau rumah duka dengan penuh hormat.",
      description:
        "Mendampingi keluarga pada masa duka dengan menyediakan layanan ambulans jenazah yang tertib, tenang, dan menghormati adat serta kebutuhan keluarga.",
      suitableFor: [
        "Pengantaran jenazah dari rumah sakit menuju rumah duka atau kediaman",
        "Pengantaran menuju tempat pemakaman dalam kota maupun luar kota",
        "Koordinasi kebutuhan transportasi keluarga pada saat kedukaan",
      ],
      highlights: [
        "Pelayanan yang santun, tenang, dan penuh empati",
        "Kabin kendaraan bersih dan terawat",
        "Ketepatan waktu penjemputan sesuai jadwal keluarga",
      ],
      iconName: "HeartHandshake",
      image: "/images/ambulance-hero.jpg",
      imageAlt:
        "Unit Surya Ambulance siap melayani kebutuhan transportasi kedukaan",
    },
    {
      id: "layanan-tim-medis",
      slug: "layanan-tim-medis",
      title: "Layanan Tim Medis",
      shortTitle: "Tim Medis",
      category: "Khusus",
      summary:
        "Penyediaan tim medis pendamping untuk kebutuhan evakuasi pasien, perjalanan jarak jauh, maupun kegiatan khusus.",
      description:
        "Layanan penyediaan personel medis pendamping yang bekerja sama dengan armada Surya Ambulance untuk menjaga kondisi dan kenyamanan pasien selama perjalanan atau kegiatan.",
      suitableFor: [
        "Pendampingan pasien selama perjalanan rujukan atau antar kota",
        "Dukungan tim medis lapangan untuk kegiatan instansi dan komunitas",
        "Koordinasi penanganan awal bersama unit ambulans siaga",
      ],
      highlights: [
        "Koordinasi terpadu antara pengemudi dan tim pendamping",
        "Fokus pada pemantauan kenyamanan dan keselamatan pasien",
        "Dapat disesuaikan dengan kebutuhan acara atau perjalanan",
      ],
      iconName: "Stethoscope",
      image: "/images/medical-event-support.jpg",
      imageAlt:
        "Tim medis Surya Ambulance bertugas memberikan pendampingan di lapangan",
    },
  ] satisfies ServiceItem[],

  advantages: [
    {
      title: "Respons Cepat & Terkoordinasi",
      description:
        "Alur komunikasi pemesanan yang ringkas agar tim dapat segera menyiapkan keberangkatan sesuai kebutuhan darurat maupun terjadwal.",
    },
    {
      title: "Kebersihan & Kesiapan Kabin",
      description:
        "Setiap unit dibersihkan secara berkala dan diperiksa kelengkapan dasarnya seperti tandu, tabung oksigen, dan kotak P3K sebelum bertugas.",
    },
    {
      title: "Pengemudi & Kru Berdedikasi",
      description:
        "Mengutamakan etika pelayanan medis, berkendara stabil demi kenyamanan pasien, serta komunikasi yang santun kepada keluarga.",
    },
    {
      title: "Transparansi Informasi Layanan",
      description:
        "Estimasi rute, jenis layanan, dan kebutuhan perjalanan diinformasikan secara jelas sejak awal sebelum unit diberangkatkan.",
    },
  ],

  serviceAreas: [
    {
      region: "Semarang & Sekitarnya",
      coverage: "Penjemputan & pengantaran di Banyumanik, Kota Semarang, serta wilayah penyangga sekitar.",
    },
    {
      region: "Rujukan Antar Rumah Sakit",
      coverage: "Koordinasi transfer pasien antar klinik, puskesmas, dan rumah sakit rujukan.",
    },
    {
      region: "Layanan Antar Kota & Provinsi",
      coverage: "Pengantaran jarak jauh terencana sesuai kesepakatan rute dan jadwal.",
    },
    {
      region: "Standby Lokasi Acara",
      coverage: "Penempatan unit siaga di venue acara olahraga, konser, maupun kegiatan instansi.",
    },
  ],

  bookingSteps: [
    {
      step: "01",
      title: "Hubungi atau Isi Form",
      description:
        "Sampaikan kebutuhan melalui tombol panggilan darurat, WhatsApp, atau formulir pemesanan online.",
    },
    {
      step: "02",
      title: "Konfirmasi Lokasi & Layanan",
      description:
        "Tim kami memverifikasi titik jemput, lokasi tujuan, jenis layanan, serta waktu keberangkatan.",
    },
    {
      step: "03",
      title: "Persiapan & Keberangkatan Unit",
      description:
        "Armada yang sesuai disiapkan beserta perlengkapan standar, lalu segera meluncur ke titik jemput.",
    },
    {
      step: "04",
      title: "Pengantaran Aman ke Tujuan",
      description:
        "Pasien diantar dengan aman dan nyaman hingga proses serah terima di lokasi tujuan selesai.",
    },
  ],

  testimonials: [
    {
      quote:
        "Contoh ulasan placeholder: Proses koordinasi penjemputan dari rumah sakit ke rumah berjalan tertib, kabin ambulans bersih, dan pengemudi berkendara dengan sangat hati-hati.",
      author: "Keluarga Pasien — Contoh Testimoni (Placeholder)",
      context: "Layanan Ambulance Non-Emergency",
    },
    {
      quote:
        "Contoh ulasan placeholder: Tim sangat membantu saat kami membutuhkan pemindahan pasien antar kota. Komunikasi jelas sejak awal hingga pasien tiba dengan selamat.",
      author: "Koordinator Keluarga — Contoh Testimoni (Placeholder)",
      context: "Layanan Ambulance Antar Kota",
    },
    {
      quote:
        "Contoh ulasan placeholder: Kehadiran unit siaga selama acara berlangsung memberikan rasa aman bagi panitia dan peserta. Koordinasi di lapangan berjalan lancar.",
      author: "Panitia Penyelenggara Acara — Contoh Testimoni (Placeholder)",
      context: "Layanan Medical Event Support",
    },
  ],

  faqs: [
    {
      question: "Bagaimana cara memesan ambulans dengan cepat?",
      answer:
        "Untuk kondisi mendesak, silakan langsung menekan tombol Panggilan Darurat atau WhatsApp agar terhubung dengan tim kami. Untuk kebutuhan terjadwal, Anda juga dapat mengisi formulir di halaman Booking Ambulance.",
    },
    {
      question: "Informasi apa saja yang perlu disiapkan saat memesan?",
      answer:
        "Cukup siapkan nama pemesan, nomor telepon aktif, lokasi penjemputan yang jelas, lokasi tujuan, serta waktu yang diinginkan. Anda juga dapat menambahkan catatan umum kebutuhan transportasi seperti penggunaan tandu atau pendamping.",
    },
    {
      question: "Apakah melayani penjemputan di luar jam kerja atau malam hari?",
      answer:
        "Ketersediaan layanan mengikuti jadwal operasional yang berlaku (saat ini tercantum sebagai placeholder siaga 24 jam). Silakan hubungi kontak resmi untuk konfirmasi ketersediaan unit secara langsung.",
    },
    {
      question: "Apakah melayani pengantaran pasien antar kota?",
      answer:
        "Ya, kami menyediakan layanan Ambulance Antar Kota untuk kebutuhan rujukan maupun pemulangan pasien jarak jauh dengan persiapan armada dan rute yang terencana.",
    },
    {
      question: "Apakah keluarga diperbolehkan mendampingi pasien di dalam ambulans?",
      answer:
        "Umumnya tersedia ruang untuk pendamping keluarga di dalam kabin sesuai kapasitas unit agar tetap aman dan tidak mengganggu ruang kerja serta kenyamanan pasien.",
    },
  ] satisfies FaqItem[],
};
