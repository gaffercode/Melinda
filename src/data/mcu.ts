// Single Source of Truth (SSOT) for RSIA Melinda DHAI Kediri Care Packages, Flagship Programs & Diagnostic Services.

export type McuCategory =
  | "Semua Layanan"
  | "Medical Check-Up (MCU)"
  | "Persalinan & Ibu-Anak"
  | "Skrining Genetik & USG"
  | "Program Unggulan"
  | "Laboratorium & Penunjang"
  | "Vaksinasi & Farmasi";

export interface McuPackage {
  slug: string;
  title: string;
  category: Exclude<McuCategory, "Semua Layanan">;
  badge?: string;
  isInformational?: boolean;
  priceDisplay: string;
  originalPriceDisplay?: string;
  hospitalAvailability: string;
  fastingRequired: boolean;
  durationEstimate: string;
  testsCount: number;
  image: string;
  summary: string;
  includedItems: string[];
  preparationNotes: string[];
}

export const MCU_CATEGORIES: readonly McuCategory[] = [
  "Semua Layanan",
  "Medical Check-Up (MCU)",
  "Persalinan & Ibu-Anak",
  "Skrining Genetik & USG",
  "Program Unggulan",
  "Laboratorium & Penunjang",
  "Vaksinasi & Farmasi",
] as const;

export const MCU_PACKAGES: readonly McuPackage[] = [
  {
    slug: "mcu-primecare-penyakit-dalam",
    title: "Melinda PrimeCare MCU — Cek Kesehatan Dewasa & EKG (Sp.PD)",
    category: "Medical Check-Up (MCU)",
    badge: "Dokter Sp.PD",
    priceDisplay: "Reservasi Jadwal via WA Admission",
    hospitalAvailability: "Poli Penyakit Dalam, Lab & Radiologi",
    fastingRequired: true,
    durationEstimate: "90 – 120 Menit",
    testsCount: 8,
    image: "/media/facilities/coe-mcu-penyakit-dalam-v2.webp",
    summary:
      "PrimeCare MCU adalah paket pemeriksaan kesehatan dewasa bersama dokter spesialis penyakit dalam. Lihat pemeriksaan yang tercakup, ketentuan paket, dan persiapan sebelum datang.",
    includedItems: [
      "Pemeriksaan fisik & konsultasi hasil bersama dr. Al Imroatus Sholihah, Sp.PD",
      "Rekam jantung (EKG) & foto rontgen dada",
      "Cek gula darah puasa, 2 jam setelah makan & HbA1c",
      "Cek kolesterol lengkap (LDL, HDL, Trigliserida) & asam urat",
      "Cek fungsi hati (SGOT, SGPT) & fungsi ginjal",
      "Cek darah lengkap & tes urine",
      "Saran pola makan dan tindak lanjut medis yang jelas",
      "Opsi antar obat atau suplemen ke rumah via Hay Melinda",
    ],
    preparationNotes: [
      "Puasa makan 8–10 jam sebelum cek darah pagi hari (air putih tetap boleh diminum).",
      "Konfirmasi jadwal melalui WhatsApp Admission (+62 811-3650-101) minimal H-1.",
      "Bawa daftar obat rutin dan hasil cek lab lama jika ada.",
    ],
  },
  {
    slug: "mcu-prakonsepsi-komorbid-maternal",
    title: "Melinda Maternal-Safe & Couple MCU — Skrining Pra-Hamil",
    category: "Medical Check-Up (MCU)",
    badge: "Sp.PD × Sp.OG",
    priceDisplay: "Info Paket via WA Admission",
    hospitalAvailability: "Poli Penyakit Dalam & Poli Kandungan",
    fastingRequired: true,
    durationEstimate: "60 – 90 Menit",
    testsCount: 6,
    image: "/media/facilities/mcu-maternal-safe-couple.webp",
    summary:
      "Paket ini membantu pasangan menyiapkan konsultasi sebelum hamil. Diskusikan riwayat kesehatan, seperti tekanan darah tinggi, diabetes, anemia, atau gangguan tiroid, dengan dokter.",
    includedItems: [
      "Konsultasi bersama dr. Al Imroatus Sholihah, Sp.PD",
      "Cek darah lengkap, status anemia, golongan darah & Rhesus",
      "Cek gula darah & tekanan darah",
      "Pemeriksaan tiroid sesuai kebutuhan medis",
      "Tes urine lengkap",
      "Rencana pendampingan bersama dokter kandungan RSIA Melinda",
    ],
    preparationNotes: [
      "Puasa 8–10 jam jika paket mencakup cek gula darah puasa dan kolesterol.",
      "Cocok bagi pasangan yang merencanakan kehamilan sehat.",
    ],
  },
  {
    slug: "persalinan-nyaman-eracs-dan-normal",
    title: "Layanan Persalinan SC ERACS & Normal 24 Jam",
    category: "Persalinan & Ibu-Anak",
    badge: "Unggulan Ibu-Anak",
    priceDisplay: "Info Kelas Kamar via WA",
    hospitalAvailability: "Kamar VIP – Kelas 3 KRIS",
    fastingRequired: false,
    durationEstimate: "Rawat Inap Terpadu",
    testsCount: 7,
    image: "/media/facilities/eracs.webp",
    summary:
      "Persalinan normal 24 jam maupun operasi sesar metode ERACS (mengacu pedoman ERAS Society & SOAP) bersama dokter spesialis kandungan, dokter anestesi Sp.An-KIC, dokter anak, dan konselor laktasi agar pemulihan ibu lebih nyaman serta cepat.",
    includedItems: [
      "Pendampingan persalinan 24 jam oleh dokter spesialis kandungan dan bidan Kamar Bersalin (VK)",
      "Pembiusan metode ERACS dan analgesia multimodal non-opioid bersama dr. Hanifah Ratih, Sp.An-KIC",
      "Pemeriksaan bayi baru lahir oleh dokter spesialis anak dengan kesiapan 20 box bayi dan 2 bed NICU 24 jam",
      "Pilihan kamar rawat inap VIP Tulip, Rafflesia, Kelas 1 dan 2, hingga Kelas 3 KRIS",
      "Inisiasi Menyusu Dini (IMD), rawat gabung ibu-bayi, dan pendampingan menyusui di kamar",
      "Menu makanan rawat inap Dapur Sehat Jawa yang disesuaikan dengan standar gizi rumah sakit",
      "Menerima penjaminan pasien Umum, BPJS Kesehatan (sesuai ketentuan JKN), serta Asuransi AdMedika",
    ],
    preparationNotes: [
      "Diskusikan rencana persalinan normal atau SC ERACS serta konsultasi pra-anestesi sejak usia kehamilan 32 hingga 36 minggu.",
      "Bawa KTP, Kartu Keluarga, Buku KIA, hasil laboratorium dan USG terbaru, serta kartu BPJS Kesehatan atau asuransi.",
      "Hubungi WhatsApp Admission (+62 811-3650-101) untuk informasi ketersediaan kamar, ketentuan penjaminan, dan estimasi biaya.",
    ],
  },
  {
    slug: "skrining-genetik-m-nipt-hpv",
    title: "Tes Skrining M-NIPT & HPV DNA",
    category: "Skrining Genetik & USG",
    badge: "Usia Hamil ≥10 Minggu",
    priceDisplay: "Info Tarif via WA Admission",
    hospitalAvailability: "Poli Kandungan & Laboratorium",
    fastingRequired: false,
    durationEstimate: "30 – 45 Menit",
    testsCount: 6,
    image: "/media/facilities/mcu-skrining-m-nipt-hpv.webp",
    summary:
      "Layanan skrining molekuler non-invasif di RSIA Melinda DHAI Kediri yang mencakup tes M-NIPT berbasis sampel darah vena ibu (mulai usia kehamilan 10 minggu) untuk menilai risiko kelainan kromosom janin serta tes HPV DNA untuk deteksi dini virus penyebab kanker leher rahim, disertai konseling dokter spesialis kandungan.",
    includedItems: [
      "Konseling pra-tes dan pemeriksaan USG konfirmasi usia serta viabilitas kehamilan oleh dokter Sp.OG",
      "Pengambilan sampel darah vena lengan ibu untuk analisis cell-free fetal DNA (cfDNA) yang aman bagi janin",
      "Penilaian risiko kelainan kromosom utama Trisomi 21 (Down), Trisomi 18 (Edwards), dan Trisomi 13 (Patau)",
      "Opsi pemeriksaan HPV DNA molekuler untuk mendeteksi subtipe Human Papillomavirus risiko tinggi (HPV 16, 18, dan subtipe risiko tinggi lain)",
      "Penjelasan menyeluruh hasil skrining oleh dokter penanggung jawab dengan pemisahan jelas antara skrining dan diagnosis",
      "Penyusunan rencana pemantauan lanjutan, kolposkopi/evaluasi ginekologi, atau rujukan konseling sesuai indikasi klinis",
    ],
    preparationNotes: [
      "Tidak perlu berpuasa sebelum pengambilan sampel darah M-NIPT; ibu hamil tetap dianjurkan makan dan minum air putih cukup.",
      "Tes M-NIPT dapat dilakukan mulai usia kehamilan 10 minggu setelah usia janin dipastikan lewat pemeriksaan USG.",
      "Untuk tes HPV DNA, hindari pemeriksaan saat sedang menstruasi aktif, serta hindari hubungan seksual, bilas vagina (douching), atau obat vagina selama 48 jam sebelum pengambilan sampel.",
      "Bawa Buku KIA, hasil USG terbaru, dan catatan hasil Pap smear atau skrining serviks sebelumnya bila tersedia.",
    ],
  },
  {
    slug: "usg-4d-dan-fetomaternal",
    title: "OBGYN & Pemeriksaan USG 2D/3D/4D — Skrining Anatomi & Pertumbuhan Janin",
    category: "Skrining Genetik & USG",
    badge: "Senin – Minggu",
    priceDisplay: "Reservasi via WA Admission",
    hospitalAvailability: "Poli Kandungan & Private Clinic Minggu",
    fastingRequired: false,
    durationEstimate: "30 – 45 Menit",
    testsCount: 6,
    image: "/media/facilities/usg-4d.webp",
    summary:
      "Pemeriksaan antenatal terstruktur mengikuti kebijakan ANC 6 kali Kemenkes RI dan pedoman skrining anatomi ISUOG, mencakup USG 2D/3D/4D, biometri pertumbuhan, aliran darah plasenta, serta konsultasi langsung dokter spesialis kandungan.",
    includedItems: [
      "Pengukuran biometri standar (BPD, HC, AC, FL), denyut jantung, dan perkiraan berat janin",
      "Skrining anatomi organ janin 2D mengacu pada panduan ISUOG (optimal usia 18 hingga 22 minggu)",
      "Visualisasi wajah, profil, dan gerak janin secara real-time menggunakan USG 3D/4D",
      "Evaluasi letak plasenta, indeks cairan ketuban (ICA), dan Doppler aliran darah tali pusat",
      "Tersedia USG transvaginal, rekam jantung janin (CTG), serta opsi tes skrining kromosom M-NIPT",
      "Penjelasan menyeluruh dan rencana kontrol antenatal langsung oleh dokter Sp.OG RSIA Melinda",
    ],
    preparationNotes: [
      "Tidak perlu berpuasa sebelum pemeriksaan; kenakan pakaian dua potong yang nyaman agar area perut mudah diperiksa.",
      "Bawa selalu Buku KIA, hasil cetak USG sebelumnya, hasil laboratorium, serta daftar obat atau vitamin yang dikonsumsi.",
      "Usia kehamilan 24 hingga 32 minggu umumnya memberikan visualisasi wajah janin paling jernih pada USG 4D.",
    ],
  },
  {
    slug: "hay-melinda-antar-obat",
    title: "Hay Melinda — Layanan Antar Obat ke Rumah",
    category: "Vaksinasi & Farmasi",
    badge: "Tanpa Antre Apotek",
    priceDisplay: "Konfirmasi Area via WA",
    hospitalAvailability: "Instalasi Farmasi RSIA Melinda DHAI",
    fastingRequired: false,
    durationEstimate: "Diantar Langsung ke Alamat",
    testsCount: 6,
    image: "/media/archive/hay-melinda-fix-awv9vjlbx0h907kw.webp",
    summary:
      "Layanan pengantaran obat resep Instalasi Farmasi RSIA Melinda DHAI Kediri langsung ke rumah pasien dengan telaah ganda apoteker sesuai standar Permenkes No. 72/2016, kemasan tersegel higienis, dan edukasi Pelayanan Informasi Obat (PIO) via WhatsApp.",
    includedItems: [
      "Telaah resep dan verifikasi ganda identitas pasien, dosis, serta interaksi obat oleh apoteker",
      "Pengemasan tersegel rapi untuk tablet, kapsul, sirup kering, puyer anak, dan suplemen nifas",
      "Penanganan kemasan pelindung khusus bagi sediaan yang peka terhadap suhu atau cahaya",
      "Etiket aturan pakai lengkap, batas waktu penggunaan (BUD), dan instruksi penyimpanan di rumah",
      "Konsultasi Pelayanan Informasi Obat (PIO) langsung bersama apoteker melalui WhatsApp resmi",
      "Pengantaran kurir terkoordinasi untuk area jangkauan Kota dan Kabupaten Kediri",
    ],
    preparationNotes: [
      "Sampaikan permintaan layanan Hay Melinda kepada petugas kasir atau loket Instalasi Farmasi segera setelah selesai konsultasi.",
      "Pastikan alamat pengiriman lengkap, patokan rumah jelas, serta nomor WhatsApp penerima aktif untuk konfirmasi serah terima.",
      "Informasikan kepada apoteker apabila terdapat riwayat alergi obat, kehamilan, atau sedang menyusui agar edukasi obat sesuai.",
      "Periksa keutuhan segel kemasan dan kecocokan nama pasien pada etiket saat paket diterima di rumah.",
    ],
  },
  {
    slug: "baby-newborn-photography",
    title: "Foto Bayi Baru Lahir di Rumah Sakit",
    category: "Persalinan & Ibu-Anak",
    badge: "Usia 5–14 Hari",
    priceDisplay: "Reservasi via WA Admission",
    hospitalAvailability: "Ruang Ramah Bayi RSIA Melinda DHAI",
    fastingRequired: false,
    durationEstimate: "60 – 90 Menit (Mengikuti Ritme Bayi)",
    testsCount: 6,
    image: "/media/facilities/program-baby-newborn.webp",
    summary:
      "Dokumentasi profesional hari-hari pertama bayi baru lahir usia 5 hingga 14 hari di lingkungan ruang hangat RSIA Melinda DHAI Kediri dengan protokol pencegahan infeksi rumah sakit, kain lembut khusus bayi yang dicuci steril, dan jeda menyusui yang tenang.",
    includedItems: [
      "Pilihan tiga konsep pemotretan: Classic Pure, Themed Sets, dan Family Bonding bersama orang tua",
      "Seluruh kain bedong, selimut, dan properti dicuci dengan detergen khusus bayi dan disterilkan setiap sesi",
      "Ruang pemotretan bersuhu hangat nyaman untuk menjaga kestabilan suhu tubuh bayi baru lahir",
      "Penanganan bayi secara lembut dengan pose fisiologis aman tanpa pemaksaan posisi sendi atau leher",
      "Alur sesi santai dengan jeda menyusui, ganti popok, dan penenangan bayi kapan saja dibutuhkan",
      "File foto digital beresolusi tinggi dengan penyuntingan warna natural lembut yang siap cetak",
    ],
    preparationNotes: [
      "Rentang usia terbaik untuk sesi foto bayi baru lahir adalah 5 hingga 14 hari karena bayi masih sering tidur pulas dan lentur.",
      "Jadwal dapat dipesan sejak trimester ketiga kehamilan atau dikoordinasikan langsung selama ibu menjalani rawat inap persalinan.",
      "Susui bayi sekitar 20 hingga 30 menit sebelum sesi dimulai agar bayi tenang, kenyang, dan mudah tertidur nyaman.",
      "Siapkan popok cadangan, pakaian ganti sederhana, serta pilih busana bernuansa netral bila orang tua ikut sesi Family Bonding.",
    ],
  },
  {
    slug: "dapur-sehat-jawa",
    title: "Dapur Sehat Jawa",
    category: "Program Unggulan",
    isInformational: true,
    priceDisplay: "Tersedia Selama Rawat Inap",
    hospitalAvailability: "Instalasi Gizi RSIA Melinda DHAI",
    fastingRequired: false,
    durationEstimate: "Selama Masa Rawat Inap",
    testsCount: 6,
    image: "/media/facilities/program-rasayana.webp",
    summary:
      "Program kuliner kesehatan rawat inap Instalasi Gizi RSIA Melinda DHAI Kediri yang memadukan cita rasa masakan tradisional Jawa dengan standar Pelayanan Gizi Rumah Sakit (Permenkes No. 78/2013) dan kebutuhan energi, protein, serta cairan ibu nifas dan menyusui (AKG Permenkes No. 28/2019).",
    includedItems: [
      "Menyajikan menu tradisional Jawa bercita rasa rumahan yang dimodifikasi sesuai diet klinis rumah sakit (rendah garam, gula, dan lemak jenuh).",
      "Menunjang pemulihan jaringan pascapersalinan normal maupun SC ERACS serta pemenuhan energi dan protein tambahan ibu menyusui.",
      "Menyesuaikan susunan diet secara individual bagi pasien dengan diabetes gestasional, hipertensi atau preeklampsia, anemia, maupun alergi makanan.",
      "Mengolah bahan pangan lokal segar dengan standar keamanan pangan rumah sakit (higiene penjamah, kontrol suhu saji, dan ketepatan porsi).",
      "Mengedukasi ibu dan keluarga mengenai pemilihan bahan pangan lokal bergizi agar mudah diteruskan di dapur rumah setelah pulang.",
      "Melestarikan kekayaan kuliner Jawa yang hangat dan menggugah selera dalam kerangka pemulihan klinis modern.",
    ],
    preparationNotes: [],
  },
  {
    slug: "vaksinasi-anak-idai-dan-ibu-hamil",
    title: "Imunisasi Lengkap Anak & Vaksin Ibu Hamil",
    category: "Vaksinasi & Farmasi",
    badge: "Sesuai Jadwal IDAI",
    priceDisplay: "Cek Stok Vaksin via WA",
    hospitalAvailability: "Poli Anak & Poli Kandungan",
    fastingRequired: false,
    durationEstimate: "30 – 45 Menit",
    testsCount: 6,
    image: "/media/facilities/mcu-imunisasi-anak-vaksin-hamil.webp",
    summary:
      "Layanan imunisasi dasar, lanjutan, dan kejar (catch-up) untuk bayi serta anak usia 0 hingga 18 tahun sesuai Jadwal Imunisasi IDAI terbaru, ditambah vaksinasi Tdap (usia kehamilan 27 hingga 36 minggu) dan Influenza bagi ibu hamil dengan rantai dingin terpantau 2 hingga 8 derajat Celsius.",
    includedItems: [
      "Pemeriksaan fisik, suhu tubuh, dan penapisan kontraindikasi oleh dokter spesialis sebelum penyuntikan",
      "Vaksin dasar anak: HB0, BCG, Polio (OPV/IPV), DPT Combo (Pentabio/Hexaxim), PCV, Rotavirus, dan MR/MMR",
      "Vaksin lanjutan dan remaja: Influenza tahunan, Varicella, Hepatitis A, Japanese Encephalitis (JE), Tifoid, dan HPV",
      "Vaksinasi ibu hamil: Tdap pada minggu ke-27 hingga 36 setiap kehamilan serta vaksin Influenza inaktif",
      "Pengelolaan rantai dingin vaksin (cold chain) bersuhu 2 hingga 8 derajat Celsius dengan pemantauan berkala",
      "Pencatatan lengkap nomor batch, tanggal pemberian, jadwal dosis berikutnya di Buku KIA, serta edukasi penanganan KIPI",
    ],
    preparationNotes: [
      "Konfirmasi ketersediaan stok jenis vaksin yang dibutuhkan melalui WhatsApp Admission (+62 811-3650-101) sebelum datang.",
      "Bawa Buku KIA atau catatan imunisasi sebelumnya agar dokter dapat memverifikasi riwayat dosis dan jadwal kejar bila ada yang terlewat.",
      "Pastikan anak atau ibu hamil dalam kondisi cukup makan dan istirahat; sampaikan kepada dokter bila ada demam tinggi atau riwayat alergi berat.",
      "Kenakan pakaian berlengan longgar atau celana yang mudah dibuka di area paha/lengan untuk kenyamanan saat penyuntikan.",
    ],
  },
  {
    slug: "laboratorium-pk-dan-radiologi-24-jam",
    title: "Laboratorium Klinik, EKG & Radiologi 24 Jam",
    category: "Laboratorium & Penunjang",
    badge: "Buka 24 Jam",
    priceDisplay: "Rawat Jalan & Rawat Inap",
    hospitalAvailability: "Instalasi Lab & Radiologi",
    fastingRequired: true,
    durationEstimate: "30 – 60 Menit",
    testsCount: 6,
    image: "/media/facilities/hospital-galeri-4.webp",
    summary:
      "Instalasi Laboratorium Patologi Klinik, Rekam Jantung (EKG), dan Radiologi Diagnostik RSIA Melinda DHAI Kediri beroperasi 24 jam mengacu standar Cara Penyelenggaraan Laboratorium Klinik yang Baik (Permenkes No. 43/2013) dan keselamatan radiasi Peraturan BAPETEN No. 4/2020 untuk ibu hamil, bayi, anak, dan dewasa.",
    includedItems: [
      "Hematologi lengkap, golongan darah, Rhesus, feritin, dan skrining anemia kehamilan serta infeksi ibu-anak",
      "Kimia klinik metabolik: gula darah puasa, gula darah 2 jam setelah makan (2JPP), TTGO kehamilan, HbA1c, dan profil lipid",
      "Panel fungsi hati (SGOT/SGPT), fungsi ginjal (ureum/kreatinin), elektrolit, serta pemeriksaan bilirubin bayi baru lahir",
      "Urinalisis lengkap (proteinuria preeklampsia, infeksi saluran kemih) dan pemeriksaan feses rutin",
      "Radiologi konvensional dada, abdomen, tulang, serta foto rontgen khusus neonatus (Babygram) berprinsip dosis rendah ALARA",
      "Pemeriksaan Rekam Jantung (Elektrokardiografi / EKG) untuk skrining jantung dewasa, evaluasi praoperasi, dan PrimeCare MCU",
    ],
    preparationNotes: [
      "Puasa 10 hingga 12 jam (hanya boleh minum air putih biasa) diperlukan untuk pemeriksaan gula darah puasa dan profil lipid (kolesterol/trigliserida).",
      "Pemeriksaan darah lengkap rutin ibu hamil, HbA1c, urinalisis, rekam jantung EKG, dan foto rontgen dada umumnya tidak memerlukan puasa.",
      "Informasikan segera kepada petugas radiologi apabila pasien sedang hamil atau ada kemungkinan hamil sebelum tindakan rontgen dilakukan.",
      "Bawa surat pengantar dokter (bila ada), kartu identitas, Buku KIA, dan daftar obat yang rutin diminum agar hasil dapat ditelaah akurat.",
    ],
  },
  {
    slug: "melinda-voyage-outreach",
    title: "Melinda Voyage — Pemeriksaan USG Bergerak Kediri Raya",
    category: "Program Unggulan",
    badge: "Program CSR Maternal",
    priceDisplay: "Gratis (Peserta Mitra)",
    hospitalAvailability: "Puskesmas, Posyandu, Bidan & Komunitas Kediri Raya",
    fastingRequired: false,
    durationEstimate: "Kunjungan Lapangan Terjadwal",
    testsCount: 6,
    image: "/media/facilities/mcu-melinda-voyage-usg.webp",
    summary:
      "Program tanggung jawab sosial (CSR) RSIA Melinda DHAI Kediri yang terjun langsung ke masyarakat Kediri Raya untuk menjembatani keterbatasan akses pemeriksaan USG kehamilan, sebagai upaya nyata deteksi dini risiko tinggi obstetri guna mendukung penurunan Angka Kematian Ibu (AKI) dan Angka Kematian Bayi/Anak (AKB).",
    includedItems: [
      "Pemeriksaan USG obstetri bergerak secara langsung oleh dokter spesialis kandungan RSIA Melinda di lokasi mitra",
      "Deteksi dini faktor risiko tinggi kehamilan: letak plasenta, posisi janin, pertumbuhan janin, dan volume air ketuban",
      "Penapisan tekanan darah, risiko preeklampsia, dan edukasi tanda bahaya kehamilan bagi ibu serta keluarga",
      "Pencatatan temuan klinis dan saran tindak lanjut secara terstruktur pada Buku KIA masing-masing ibu hamil",
      "Sinergi penguatan layanan bersama bidan desa, puskesmas, dan kader kesehatan setempat",
      "Koordinasi jalur rujukan terencana ke poliklinik maupun IGD 24 Jam RSIA Melinda bila ditemukan indikasi risiko tinggi",
    ],
    preparationNotes: [
      "Puskesmas, bidan koordinator, perangkat desa, atau komunitas ibu hamil dapat mengajukan jadwal kunjungan melalui Humas dan WhatsApp Admission RSIA Melinda (+62 811-3650-101).",
      "Peserta ibu hamil diimbau membawa Buku KIA, KTP, kartu JKN/BPJS Kesehatan (bila memiliki), serta hasil pemeriksaan kehamilan sebelumnya.",
      "Kenakan pakaian dua potong yang longgar dan nyaman agar proses pemeriksaan USG di lokasi berlangsung cepat serta menjaga privasi ibu.",
      "Apabila ibu hamil mengalami perdarahan, ketuban pecah, gerak janin berkurang, atau pusing berat dengan tekanan darah tinggi, jangan menunggu jadwal kunjungan CSR dan segera menuju IGD 24 Jam (0354-691016).",
    ],
  },
  {
    slug: "pelatihan-usg-klinis",
    title: "Pelatihan USG Dasar bagi Dokter Umum & Bidan",
    category: "Program Unggulan",
    badge: "70% Praktik Langsung",
    priceDisplay: "Daftar per Angkatan via WA",
    hospitalAvailability: "RSIA Melinda DHAI Kediri",
    fastingRequired: false,
    durationEstimate: "Kelas Kelompok Kecil Terbimbing",
    testsCount: 6,
    image: "/media/facilities/program-pelatihan-usg.webp",
    summary:
      "Program pelatihan ultrasonografi obstetri dasar terbatas bagi dokter umum dan bidan faskes tingkat pertama dengan porsi 70% praktik langsung terbimbing dokter spesialis kandungan RSIA Melinda DHAI Kediri, bertujuan memperkuat deteksi dini risiko kehamilan di FKTP dan membangun jejaring rujukan aman untuk menekan AKI dan AKB.",
    includedItems: [
      "Pemahaman prinsip fisika dasar ultrasonografi, knobologi mesin USG, dan teknik ergonomis memegang probe",
      "Porsi 70% praktik hands-on langsung pada simulator dan pasien model di bawah supervisi dokter Sp.OG",
      "Keterampilan evaluasi kehamilan trimester pertama: konfirmasi kantung gestasi, jumlah janin, dan denyut jantung janin",
      "Pengukuran biometri dasar, identifikasi presentasi janin, penilaian awal letak plasenta, serta indeks cairan ketuban",
      "Pembekalan batas kewenangan USG dasar terbatas di FKTP serta keselamatan akustik (prinsip ALARA)",
      "Standarisasi pencatatan temuan skrining dan alur rujukan terkoordinasi ke dokter spesialis kandungan atau IGD 24 Jam",
    ],
    preparationNotes: [
      "Terbuka bagi dokter umum dan bidan yang bertugas di puskesmas, klinik pratama, maupun praktik mandiri bidan di wilayah Kediri Raya dan sekitarnya.",
      "Jumlah peserta dibatasi dalam kelompok kecil agar setiap peserta memperoleh jam praktik hands-on yang optimal pada unit USG.",
      "Hubungi WhatsApp Admission RSIA Melinda (+62 811-3650-101) untuk informasi silabus angkatan berjalan, jadwal kelas, dan ketentuan pendaftaran.",
      "Peserta dianjurkan menyiapkan studi kasus kehamilan dari praktik harian di faskes masing-masing untuk dibahas pada sesi diskusi klinis.",
    ],
  },
];

export function getMcuBySlug(slug: string): McuPackage | undefined {
  return MCU_PACKAGES.find((item) => item.slug === slug);
}
