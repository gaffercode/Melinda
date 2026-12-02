// Single Source of Truth (SSOT) for RSIA Melinda DHAI Kediri Centers of Excellence & Clinical Units.

export interface CenterOfExcellence {
  slug: string;
  name: string;
  nameEn: string;
  shortName: string;
  tagline: string;
  summary: string;
  description: string;
  iconKey:
    | "heart"
    | "ribbon"
    | "brain"
    | "baby"
    | "stomach"
    | "bone"
    | "kidney"
    | "sparkles";
  accentBg: string;
  accentText: string;
  heroImage: string;
  subSpecialties: string[];
  conditions: string[];
  procedures: string[];
  statsLabel: string;
}

export const CENTERS_OF_EXCELLENCE: readonly CenterOfExcellence[] = [
  {
    slug: "ibu-dan-anak",
    name: "Persalinan Nyaman, SC ERACS & Kamar Bersalin 24 Jam",
    nameEn: "Maternity, ERACS & Family Delivery Suite",
    shortName: "Persalinan & ERACS",
    tagline: "Persalinan normal 24 jam dan operasi sesar metode ERACS berbasis bukti untuk pemulihan ibu yang lebih tenang serta cepat.",
    summary: "Kamar Bersalin dan Operasi 24 jam, protokol SC ERACS (ERAS Society & SOAP), Inisiasi Menyusu Dini, rawat gabung, dan Dapur Sehat Jawa.",
    description:
      "Kami mendampingi persalinan normal 24 jam maupun operasi sesar metode ERACS melalui kolaborasi dokter spesialis kandungan, dokter spesialis anestesi konsultan perawatan intensif (Sp.An-KIC), dokter anak, bidan jaga, dan konselor laktasi. Penerapan puasa prabedah modern, analgesia multimodal, serta mobilisasi dini 6 hingga 12 jam membantu ibu pulih lebih nyaman bersama bayi.",
    iconKey: "baby",
    accentBg: "#fff0f4",
    accentText: "#d6336c",
    heroImage: "/media/facilities/coe-persalinan-konsultasi.webp",
    subSpecialties: [
      "Persalinan normal 24 jam di Kamar Bersalin (VK) dengan pemantauan CTG",
      "Operasi sesar metode ERACS (puasa prabedah modern, analgesia multimodal, mobilisasi dini)",
      "Pendampingan kehamilan berisiko tinggi, komorbid medis, dan kehamilan kembar",
      "Inisiasi Menyusu Dini (IMD) dan rawat gabung ibu-bayi sejak jam pertama",
      "Nutrisi pemulihan nifas Dapur Sehat Jawa yang dikurasi Instalasi Gizi RS",
    ],
    conditions: [
      "Persalinan pervaginam fisiologis maupun operasi sesar elektif dan darurat",
      "Ibu hamil dengan riwayat operasi sesar sebelumnya",
      "Kehamilan kembar, presentasi sungsang atau melintang, dan plasenta letak rendah",
      "Hipertensi dalam kehamilan, preeklampsia, dan diabetes gestasional (bersama Sp.PD)",
      "Ketuban pecah dini, perdarahan obstetri, dan tanda bahaya persalinan",
    ],
    procedures: [
      "Operasi sesar SC ERACS dengan pembiusan spinal terukur dan profilaksis antimual",
      "Persalinan normal dengan pemantauan detak jantung janin (CTG) 24 jam",
      "Pengendalian nyeri multimodal non-opioid terjadwal bersama dr. Hanifah Ratih, Sp.An-KIC",
      "Perawatan kamar rawat inap VIP Tulip, Rafflesia, Kelas 1 dan 2, hingga Kelas 3 KRIS",
      "Konseling laktasi di kamar perawatan serta opsi dokumentasi bayi baru lahir",
    ],
    statsLabel: "Kamar Bersalin & Operasi Buka 24 Jam • Tim OBGYN, Anestesi & Anak",
  },
  {
    slug: "obgyn-fetomaternal",
    name: "Kebidanan, Kandungan & USG 4D",
    nameEn: "Obstetrics, Gynecology & 4D Ultrasound",
    shortName: "OBGYN & USG 4D",
    tagline: "Pelayanan antenatal terstruktur minimal 6 kali kunjungan, skrining anatomi USG 2D/3D/4D acuan ISUOG, dan kesehatan reproduksi wanita.",
    summary: "Kontrol kehamilan trimester 1 hingga 3, USG 2D/3D/4D dan Doppler, M-NIPT, skrining serviks, serta Private Clinic hari Minggu.",
    description:
      "Poliklinik Kebidanan dan Kandungan melayani pemeriksaan kehamilan menyeluruh mengikuti kebijakan ANC 6 kali Kemenkes RI dan panduan skrining anatomi ISUOG, pencitraan USG 2D/3D/4D, program hamil, konseling KB, serta penanganan keluhan ginekologi bersama tiga dokter spesialis kandungan Senin hingga Minggu.",
    iconKey: "sparkles",
    accentBg: "#fef3f8",
    accentText: "#a61e69",
    heroImage: "/media/facilities/coe-obgyn-usg4d.webp",
    subSpecialties: [
      "Kontrol kehamilan terstruktur trimester 1, 2, dan 3 (ANC minimal 6 kali)",
      "USG 2D skrining anatomi janin acuan ISUOG (18 hingga 22 minggu) dan USG 3D/4D",
      "Evaluasi Doppler aliran darah tali pusat, plasenta, dan volume cairan ketuban",
      "Private Clinic hari Minggu dan konsultasi program hamil terpadu",
      "Skrining kesehatan reproduksi wanita, serviks, serta konseling kontrasepsi (KB)",
    ],
    conditions: [
      "Pemantauan kurva pertumbuhan janin, presentasi janin, dan letak plasenta",
      "Program perencanaan kehamilan sehat dan evaluasi awal trimester pertama",
      "Kista ovarium, mioma uteri, gangguan siklus menstruasi, dan keluhan nyeri haid",
      "Deteksi dini kanker leher rahim serta skrining risiko kelainan kromosom janin",
      "Pemilihan metode KB aman pascapersalinan dan menyusui (IUD, implan, suntik, steril)",
    ],
    procedures: [
      "USG obstetri 2D/3D/4D, pengukuran biometri (BPD, HC, AC, FL), dan USG transvaginal",
      "Pemantauan detak jantung janin dan kontraksi rahim dengan kardiotokografi (CTG)",
      "Pemeriksaan Pap smear, tes IVA, dan deteksi virus serviks HPV DNA",
      "Tindakan operasi ginekologi terencana dengan pendampingan dokter anestesi",
      "Tes darah non-invasif skrining kromosom janin M-NIPT (usia kehamilan >=10 minggu)",
    ],
    statsLabel: "3 Dokter Spesialis Kandungan • Buka Senin–Minggu",
  },
  {
    slug: "anak-perinatologi",
    name: "Kesehatan Anak, Tumbuh Kembang & NICU 24 Jam",
    nameEn: "Pediatrics, Child Development & NICU Care",
    shortName: "Anak & NICU",
    tagline: "Perawatan bayi baru lahir, NICU 24 jam berbasis pemantauan intensif, fototerapi pedoman AAP, tumbuh kembang, dan imunisasi IDAI.",
    summary: "20 box bayi, 2 bed NICU 24 jam (CPAP), fototerapi bayi kuning, perawatan metode kanguru (KMC), poli anak, dan imunisasi lengkap IDAI.",
    description:
      "Bersama dr. Hidayati Utami Dewi, Sp.A dan tim perinatologi 24 jam, kami merawat bayi baru lahir dan prematur di ruang NICU 24 jam, melayani fototerapi bayi kuning sesuai nomogram usia jam AAP, memantau tumbuh kembang serta gizi anak, dan menyediakan imunisasi dasar hingga lanjutan sesuai jadwal IDAI.",
    iconKey: "heart",
    accentBg: "#ffeef0",
    accentText: "#c81e3a",
    heroImage: "/media/facilities/coe-anak-perinatologi.webp",
    subSpecialties: [
      "Stabilisasi bayi baru lahir, bayi prematur, dan berat badan lahir rendah (BBLR)",
      "Ruang intensif bayi (NICU) 24 jam dengan dukungan CPAP dan monitor vital kontinu",
      "Tata laksana bayi kuning (hiperbilirubinemia) dengan fototerapi sinar biru acuan AAP",
      "Imunisasi dasar, lanjutan, dan kejar (catch-up) sesuai jadwal IDAI terbaru",
      "Poli tumbuh kembang, edukasi MPASI padat gizi, alergi, dan penanganan infeksi anak",
    ],
    conditions: [
      "Bayi lahir prematur, berat badan lahir rendah, dan gangguan adaptasi napas neonatus",
      "Ikterus neonatorum (bayi kuning) pada minggu pertama kehidupan",
      "Demam akut, infeksi saluran napas, diare dengan risiko dehidrasi, dan alergi anak",
      "Evaluasi kurva berat badan (weight faltering), tinggi badan, dan keterlambatan bicara",
      "Jadwal imunisasi anak yang tertunda dan membutuhkan penyesuaian kejar",
    ],
    procedures: [
      "Perawatan intensif NICU 24 jam, bantuan napas non-invasif CPAP, dan inkubator termonetral",
      "Fototerapi sinar biru intensif disertai evaluasi kadar bilirubin darah berkala",
      "Penerapan Kangaroo Mother Care (KMC) pada bayi prematur stabil sesuai anjuran WHO",
      "Vaksinasi HB-0, BCG, OPV/IPV, DTP-HepB-Hib, PCV, Rotavirus, Influenza, MR/MMR, Varisela, dan Hepatitis A",
      "Pemeriksaan antropometri tumbuh kembang, terapi nebulisasi, serta tindik telinga steril",
    ],
    statsLabel: "20 Box Bayi + 2 Bed NICU 24 Jam • Jadwal Imunisasi IDAI",
  },
  {
    slug: "penyakit-dalam",
    name: "Spesialis Penyakit Dalam & Medical Check-Up",
    nameEn: "Internal Medicine & Medical Check-Up",
    shortName: "Penyakit Dalam & MCU",
    tagline: "Pemeriksaan kesehatan dewasa (PrimeCare MCU), tata laksana penyakit kronis berbasis bukti, dan pendampingan medis ibu hamil.",
    summary: "Melinda PrimeCare MCU, Maternal-Safe & Couple MCU, EKG, diabetes (ADA), hipertensi (ESC 2024), tiroid, dan komorbid kehamilan.",
    description:
      "Bersama dr. Al Imroatus Sholihah, Sp.PD, Poliklinik Penyakit Dalam melayani Medical Check-Up dewasa, pengendalian diabetes dan hipertensi mengacu pada pedoman ADA serta ESC 2024, penanganan keluhan organ dalam, dan kolaborasi lintas disiplin bersama dokter Sp.OG untuk ibu hamil dengan penyakit penyerta.",
    iconKey: "stomach",
    accentBg: "#e9faf6",
    accentText: "#067577",
    heroImage: "/media/facilities/coe-mcu-penyakit-dalam-v2.webp",
    subSpecialties: [
      "Melinda PrimeCare MCU dewasa dan lansia (panel metabolik, EKG, dan foto rontgen)",
      "Melinda Maternal-Safe & Couple MCU untuk skrining kesehatan pasangan pra-hamil",
      "Kolaborasi Sp.PD dan Sp.OG bagi ibu hamil dengan hipertensi, diabetes, anemia, atau tiroid",
      "Tata laksana penyakit kronis (diabetes, hipertensi, dislipidemia, hati, ginjal, dan GERD)",
      "Evaluasi kelayakan medis prabedah sebelum operasi sesar maupun ginekologi terencana",
    ],
    conditions: [
      "Diabetes melitus tipe 2, diabetes gestasional, dan gangguan toleransi glukosa",
      "Hipertensi kronis, hipertensi dalam kehamilan, dan peningkatan kolesterol (dislipidemia)",
      "Penyakit asam lambung (GERD), gastritis kronis, asam urat, serta gangguan fungsi hati dan ginjal",
      "Anemia kehamilan, gangguan kelenjar tiroid (hipotiroid atau hipertiroid), dan asma dewasa",
      "Penyakit infeksi akut dewasa seperti demam berdarah dengue (DBD) dan demam tifoid",
    ],
    procedures: [
      "Pemeriksaan fisik menyeluruh dan konsultasi hasil laboratorium bersama dokter Sp.PD",
      "Rekam jantung elektrokardiografi (EKG) dan panel laboratorium metabolik 24 jam",
      "Skrining diabetes gestasional (OGTT 24 hingga 28 minggu) dan pengaturan terapi nutrisi atau insulin",
      "Pemantauan HbA1c, profil lipid, fungsi hati-ginjal, serta penyesuaian obat aman kehamilan",
      "Penilaian risiko kardiopulmoner pra-operasi berkoordinasi dengan tim Sp.OG dan Sp.An-KIC",
    ],
    statsLabel: "Ditangani Dokter Spesialis Penyakit Dalam • PrimeCare MCU",
  },
  {
    slug: "laktasi-nutrisi",
    name: "Klinik Konseling Laktasi & Dapur Sehat Jawa",
    nameEn: "Lactation Clinic & Dapur Sehat Jawa",
    shortName: "Laktasi & Dapur Sehat Jawa",
    tagline: "Pendampingan menyusui berbasis pedoman WHO, UNICEF, dan ABM Protocol #36 disertai menu gizi pemulihan Dapur Sehat Jawa.",
    summary: "Konseling laktasi privat sejak trimester 3, evaluasi pelekatan, penanganan bengkak payudara non-traumatik, panduan ASIP, dan Dapur Sehat Jawa.",
    description:
      "Klinik Konseling Laktasi mendampingi ibu dan keluarga secara privat bersama konselor laktasi Andreanti Dewi Anggraeni, S.E., M.M. mengikuti Sepuluh Langkah Keberhasilan Menyusui WHO/UNICEF serta ABM Clinical Protocol #36. Selama rawat inap, pemulihan stamina ibu didukung Dapur Sehat Jawa dari Instalasi Gizi RSIA Melinda DHAI Kediri.",
    iconKey: "ribbon",
    accentBg: "#f3eefc",
    accentText: "#5b2eb8",
    heroImage: "/media/facilities/coe-konseling-laktasi.webp",
    subSpecialties: [
      "Edukasi persiapan menyusui dan fisiologi kolostrum sejak trimester ketiga",
      "Evaluasi langsung posisi menyusui, kedalaman pelekatan areola, dan hisapan efektif bayi",
      "Tata laksana bengkak payudara, puting lecet, bingung puting, dan relaktasi acuan ABM #36",
      "Strategi manajemen dan penyimpanan ASI perah (ASIP) bagi ibu bekerja sesuai standar CDC/ABM",
      "Menu rawat inap Dapur Sehat Jawa yang memadukan cita rasa lokal dengan standar diet klinis RS",
    ],
    conditions: [
      "Bayi kesulitan melekat pada hari-hari pertama setelah persalinan normal maupun sesar",
      "Nyeri puting menetap, puting lecet, kekhawatiran ASI belum lancar, dan bayi bingung puting",
      "Payudara terasa penuh, bengkak, saluran tersumbat, dan pencegahan mastitis inflamasi",
      "Pemulihan energi dan pemenuhan gizi ibu selama masa nifas serta menyusui",
      "Persiapan transisi ibu kembali bekerja dengan tetap menjaga ASI eksklusif 6 bulan",
    ],
    procedures: [
      "Sesi konseling laktasi privat sesuai perjanjian (By Appointment) bersama ibu dan pendamping",
      "Pendampingan Inisiasi Menyusu Dini (IMD) dalam 1 jam pertama dan rawat gabung 24 jam",
      "Panduan kompres dingin dan manajemen menyusui responsif tanpa pijatan keras yang mencederai jaringan",
      "Penyusunan jadwal memerah, pelabelan FIFO, dan pencairan ASIP yang higienis tanpa microwave",
      "Penyesuaian menu harian Dapur Sehat Jawa oleh ahli gizi sesuai kondisi medis dan alergi ibu",
    ],
    statsLabel: "Konselor Menyusui Privat • Menu Gizi Kurasi Ahli Gizi RS",
  },
  {
    slug: "anestesi-perioperatif",
    name: "Anestesi ERACS & Perawatan Intensif",
    nameEn: "ERACS Anesthesia & Intensive Care",
    shortName: "Anestesi & KIC",
    tagline: "Pembiusan modern yang aman, minim mual, dan membantu ibu bergerak lebih cepat setelah operasi.",
    summary: "Pembiusan dosis terukur untuk SC ERACS, pemantauan ketat di kamar operasi, dan perawatan intensif.",
    description:
      "Dipimpin oleh dokter spesialis anestesi konsultan perawatan intensif (Sp.An-KIC), setiap tindakan operasi sesar maupun kandungan dilakukan dengan pembiusan yang aman, rasa nyeri lebih terkendali, dan pemulihan lebih cepat.",
    iconKey: "brain",
    accentBg: "#e6f5f6",
    accentText: "#067577",
    heroImage: "/media/facilities/coe-anestesi-perawatan.webp",
    subSpecialties: [
      "Pembiusan khusus operasi sesar metode ERACS",
      "Pengendalian nyeri setelah operasi",
      "Pemeriksaan keamanan fisik sebelum pembiusan",
      "Penanganan kondisi darurat & perawatan intensif",
      "Dukungan keselamatan di kamar operasi 24 jam",
    ],
    conditions: [
      "Persiapan operasi sesar terencana maupun darurat",
      "Kehamilan dengan tekanan darah tinggi berat atau perdarahan",
      "Operasi kandungan seperti pengangkatan kista atau mioma",
      "Kebutuhan pengendalian nyeri setelah operasi",
      "Kondisi darurat ibu yang memerlukan pengawasan ketat",
    ],
    procedures: [
      "Pembiusan spinal dosis terukur untuk operasi sesar ERACS",
      "Konsultasi sebelum operasi & panduan puasa yang lebih nyaman",
      "Pemantauan tekanan darah dan napas selama operasi",
      "Obat pereda nyeri berlapis agar ibu bisa segera duduk & menyusui",
      "Pendampingan darurat terpadu di IGD & Kamar Operasi",
    ],
    statsLabel: "Ditangani Dokter Spesialis Anestesi Konsultan Intensif (Sp.An-KIC)",
  },
  {
    slug: "diagnostik-nipt",
    name: "Skrining M-NIPT, Laboratorium, Radiologi & Hay Melinda",
    nameEn: "M-NIPT, Clinical Lab, Radiology & Hay Melinda",
    shortName: "M-NIPT & Penunjang",
    tagline: "Tes darah kromosom janin mulai 10 minggu, lab & radiologi 24 jam, serta antar obat ke rumah.",
    summary: "Skrining M-NIPT, tes HPV DNA, laboratorium 24 jam, rontgen bayi, 8 depo farmasi, dan antar obat.",
    description:
      "Unit penunjang kami memudahkan pasien dalam satu tempat: mulai dari tes darah skrining janin M-NIPT yang aman tanpa menyentuh kantung ketuban, cek laboratorium 24 jam, rontgen, hingga layanan antar obat Hay Melinda langsung ke rumah.",
    iconKey: "kidney",
    accentBg: "#eef7f7",
    accentText: "#067577",
    heroImage: "/media/facilities/program-nipt.webp",
    subSpecialties: [
      "Tes darah skrining kromosom janin M-NIPT (usia ≥10 minggu)",
      "Tes deteksi dini virus serviks HPV DNA",
      "Laboratorium klinik buka 24 jam",
      "Radiologi, rekam jantung EKG & rontgen bayi (Babygram)",
      "8 depo farmasi & layanan antar obat Hay Melinda",
    ],
    conditions: [
      "Skrining dini kelainan kromosom janin sejak trimester pertama",
      "Deteksi dini risiko kanker leher rahim",
      "Cek anemia, infeksi, gula darah, fungsi hati & ginjal",
      "Pemeriksaan foto rontgen dada, perut & bayi baru lahir",
      "Pengiriman obat resep rawat jalan tanpa perlu antre",
    ],
    procedures: [
      "Pengambilan sampel darah lengan ibu untuk tes M-NIPT",
      "Cek darah lengkap, elektrolit, HbA1c & tes urine",
      "Foto rontgen dada, perut & rontgen khusus bayi",
      "Pemeriksaan ulang resep oleh apoteker berlisensi",
      "Pengantaran obat tersegel ke alamat rumah via Hay Melinda",
    ],
    statsLabel: "Lab & Radiologi 24 Jam • Antar Obat ke Rumah Hay Melinda",
  },
  {
    slug: "gawat-darurat-igd",
    name: "IGD 24 Jam, Poliklinik Umum & Ambulance",
    nameEn: "24/7 Emergency, General Clinic & Ambulance",
    shortName: "IGD 24 Jam & Umum",
    tagline: "Penanganan darurat ibu, bayi, dan keluarga 24 jam di Jl. Balowerti II No. 59 Kota Kediri.",
    summary: "IGD 24 jam (0354-691016), dokter jaga, Poliklinik Umum Senin–Sabtu, dan ambulance siap panggil.",
    description:
      "IGD RSIA Melinda DHAI buka 24 jam setiap hari untuk menangani tanda bahaya kehamilan, demam tinggi atau kejang pada anak, hingga keluhan darurat keluarga, didukung tim dokter jaga dan armada ambulance.",
    iconKey: "bone",
    accentBg: "#fff6e6",
    accentText: "#b86e00",
    heroImage: "/media/facilities/igd-24jam.webp",
    subSpecialties: [
      "IGD khusus kehamilan & persalinan darurat 24 jam",
      "IGD bayi baru lahir & kegawatdaruratan anak",
      "Poliklinik Dokter Umum sore–malam (Senin–Sabtu)",
      "Layanan ambulance jemput pasien & rujukan 24 jam",
      "Jejaring rujukan bidan & puskesmas (Melinda Voyage)",
    ],
    conditions: [
      "Perdarahan saat hamil, nyeri perut hebat & tekanan darah melonjak",
      "Gerak janin berkurang & ketuban pecah sebelum waktunya",
      "Demam tinggi, kejang demam, sesak napas & dehidrasi pada anak",
      "Keluhan sakit harian anak maupun orang dewasa",
      "Butuh penjemputan ambulance untuk ibu yang akan bersalin",
    ],
    procedures: [
      "Pemeriksaan cepat & penanganan awal gawat darurat 24 jam",
      "Cek detak jantung janin (CTG) & pemantauan di ruang IGD",
      "Terapi uap (nebulisasi), infus cairan & perawatan luka",
      "Konsultasi Poliklinik Umum Senin–Sabtu 15.00–20.00 WIB",
      "Penjemputan & pendampingan medis ambulance (0354-691016)",
    ],
    statsLabel: "Hotline IGD & Ambulance 24 Jam: 0354-691016",
  },
] as const;

export function getCoeBySlug(slug: string): CenterOfExcellence | undefined {
  return CENTERS_OF_EXCELLENCE.find((item) => item.slug === slug);
}
