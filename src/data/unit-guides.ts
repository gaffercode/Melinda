// Single Source of Truth (SSOT) for comprehensive, evidence-based Indonesian clinical and service guides
// covering the flagship clinical units and hospital programs of RSIA Melinda DHAI Kediri.
// All content is strictly educational and non-diagnostic per SAFRS R3 boundaries.

export type UnitGuideKey =
  | "persalinan-eracs"
  | "obgyn-usg4d"
  | "nicu-anak"
  | "penyakit-dalam"
  | "konseling-laktasi"
  | "hay-melinda-antar-obat"
  | "baby-newborn-photography"
  | "dapur-sehat-jawa"
  | "vaksinasi-anak-hamil"
  | "lab-radiologi-24jam"
  | "skrining-m-nipt-hpv"
  | "melinda-voyage"
  | "pelatihan-usg-dasar";

export interface UnitGuidePillar {
  code: string;
  phase: string;
  title: string;
  summary: string;
  points: readonly string[];
}

export interface UnitGuideTable {
  eyebrow: string;
  title: string;
  caption: string;
  headers: readonly string[];
  rows: readonly (readonly string[])[];
}

export interface UnitGuideFaq {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface UnitGuideReference {
  organization: string;
  title: string;
  year: string;
}

export interface ClinicalUnitGuideData {
  key: UnitGuideKey;
  eyebrow: string;
  title: string;
  answerFirstSummary?: string;
  reviewedBy?: string;
  lastReviewedIso?: string;
  overviewParagraphs: readonly string[];
  clinicalPillarsTitle: string;
  clinicalPillarsEyebrow: string;
  clinicalPillars: readonly UnitGuidePillar[];
  referenceTable: UnitGuideTable;
  whenToConsultTitle: string;
  routineEyebrow?: string;
  routineHeading?: string;
  routineIndications: readonly string[];
  urgentEyebrow?: string;
  urgentHeading?: string;
  urgentRedFlags: readonly string[];
  preparationEyebrow?: string;
  preparationTitle: string;
  preparationSteps: readonly string[];
  faqs: readonly UnitGuideFaq[];
  referencesEyebrow?: string;
  references: readonly UnitGuideReference[];
  educationalNotice: string;
}

export const UNIT_CLINICAL_GUIDES: Record<UnitGuideKey, ClinicalUnitGuideData> = {
  "persalinan-eracs": {
    key: "persalinan-eracs",
    eyebrow: "Standar Klinis Persalinan & Pemulihan Cepat",
    title: "Pendekatan Terpadu Persalinan Normal 24 Jam dan SC ERACS",
    answerFirstSummary:
      "SC ERACS (Enhanced Recovery After Cesarean Surgery) di RSIA Melinda DHAI Kediri adalah protokol operasi caesar berbasis pedoman ERAS Society dan SOAP 2025 hingga 2026 yang menggabungkan pengaturan puasa modern, analgesia multimodal non-opioid, pencegahan mual, serta mobilisasi dini dalam 6 hingga 12 jam pascaoperasi dengan dukungan Kamar Bersalin dan NICU siaga 24 jam.",
    reviewedBy: "dr. Dibya Arfianda, Sp.OG., M.Ked.Klin. & dr. Hanifah Ratih, Sp.An-KIC",
    lastReviewedIso: "2026-12-03",
    overviewParagraphs: [
      "Persalinan di RSIA Melinda DHAI Kediri dijalankan melalui kerja sama terstruktur antara dokter spesialis obstetri dan ginekologi, dokter spesialis anestesi konsultan perawatan intensif (dr. Hanifah Ratih, Sp.An-KIC), dokter spesialis anak (dr. Hidayati Utami Dewi, Sp.A), bidan jaga 24 jam, serta konselor laktasi. Baik pada persalinan pervaginam (normal) maupun operasi sesar terencana, setiap langkah dirancang untuk menjaga keselamatan ibu dan bayi sekaligus mempercepat kemandirian ibu selama masa nifas.",
      "Pada persalinan sesar, kami menerapkan kerangka Enhanced Recovery After Cesarean Surgery (ERACS) yang merujuk pada pembaruan pedoman ERAS Society dan Society for Obstetric Anesthesia and Perinatology (SOAP) 2025 hingga 2026. Protokol ini meninggalkan kebiasaan puasa berkepanjangan sejak tengah malam dan menggantinya dengan pengaturan nutrisi prabedah yang lebih fisiologis, pengendalian nyeri berlapis berbasis non-opioid, pencegahan mual pascaoperasi, serta mobilisasi dini yang terukur.",
      "Begitu bayi lahir dalam kondisi stabil, tim memfasilitasi Inisiasi Menyusu Dini (IMD) melalui kontak kulit ke kulit dan perawatan rawat gabung (rooming-in) di kamar pemulihan, mulai dari kelas VIP Tulip dan Rafflesia hingga Kelas 3 KRIS. Selama rawat inap, asupan nutrisi ibu didukung menu Dapur Sehat Jawa yang diolah Instalasi Gizi agar sesuai kebutuhan pemulihan pascapersalinan.",
    ],
    clinicalPillarsEyebrow: "Protokol Berbasis Bukti",
    clinicalPillarsTitle: "Empat Fase Perawatan Persalinan & SC ERACS",
    clinicalPillars: [
      {
        code: "01",
        phase: "Pra-Persalinan & Edukasi",
        title: "Optimalisasi Kondisi Ibu Sebelum Tindakan",
        summary:
          "Persiapan dimulai sejak kunjungan antenatal trimester ketiga agar kondisi hemoglobin, tekanan darah, gula darah, dan rencana pembiusan dinilai secara menyeluruh sebelum hari persalinan tiba.",
        points: [
          "Skrining anemia dan evaluasi kesehatan umum bersama dokter Sp.OG serta konsultasi pra-anestesi bersama dokter Sp.An-KIC.",
          "Aturan puasa prabedah modern untuk operasi elektif: makanan ringan rendah lemak diperbolehkan hingga 6 jam sebelum tindakan, sedangkan cairan bening tetap diizinkan sampai 2 jam sebelum tindakan.",
          "Pemberian minuman karbohidrat bening non-karbonasi 2 jam sebelum operasi pada ibu tanpa diabetes guna menekan rasa haus, lapar, kecemasan, dan resistensi insulin.",
          "Penyusunan rencana persalinan, termasuk pilihan kamar rawat inap dan penjaminan (Umum, BPJS Kesehatan, atau Asuransi AdMedika).",
        ],
      },
      {
        code: "02",
        phase: "Kamar Bersalin & Operasi 24 Jam",
        title: "Pembiusan Terukur & Persalinan Aman",
        summary:
          "Kamar Bersalin (VK) dan Kamar Operasi RSIA Melinda DHAI Kediri beroperasi 24 jam untuk menangani persalinan normal fisiologis maupun tindakan sesar elektif dan darurat.",
        points: [
          "Pemantauan kesejahteraan janin berkala menggunakan kardiotokografi (CTG) selama proses persalinan normal.",
          "Pembiusan spinal dosis terukur dengan analgesia neuraksial yang meredakan nyeri operasi secara efektif tanpa membuat ibu mengantuk berat.",
          "Pencegahan hipotermia ibu dan pemberian obat antimual kombinasi (profilaksis PONV) untuk menjaga kenyamanan selama operasi berlangsung.",
          "Pendampingan langsung dokter spesialis anak dan tim perinatologi saat bayi lahir, dilengkapi fasilitas 20 box bayi dan 2 bed NICU 24 jam apabila bayi membutuhkan observasi intensif.",
        ],
      },
      {
        code: "03",
        phase: "Pemulihan Dini Pasca-Tindakan",
        title: "Analgesia Multimodal & Mobilisasi 6 hingga 12 Jam",
        summary:
          "Sesuai pembaruan pedoman pascaoperasi ERAS Society, pengendalian nyeri yang stabil sejak awal memungkinkan ibu segera minum, makan, dan bergerak tanpa menunggu keesokan hari.",
        points: [
          "Analgesia multimodal terjadwal memakai parasetamol dan obat antiinflamasi non-steroid (OAINS) sesuai evaluasi dokter, sehingga kebutuhan opioid tambahan jauh berkurang.",
          "Pemberian minum dan asupan makanan lunak secara dini segera setelah ibu sadar penuh dan tidak mengalami mual.",
          "Pelepasan kateter urine dan penghentian cairan infus lebih awal begitu asupan minum mencukupi untuk menurunkan risiko infeksi saluran kemih.",
          "Latihan duduk di tepi ranjang hingga berjalan perlahan secara bertahap dalam 6 sampai 12 jam pascaoperasi setelah fungsi motorik kaki pulih sempurna, guna mencegah kekakuan otot dan tromboemboli vena.",
        ],
      },
      {
        code: "04",
        phase: "Nifas, Laktasi & Pemulangan",
        title: "Rawat Gabung, Nutrisi Pemulihan & Pendampingan Menyusui",
        summary:
          "Masa perawatan di kamar difokuskan pada pemulihan luka, keberhasilan menyusui hari-hari pertama, dan kesiapan orang tua merawat bayi baru lahir di rumah.",
        points: [
          "Inisiasi Menyusu Dini (IMD) dan rawat gabung ibu-bayi sesuai kondisi klinis agar ikatan emosional serta refleks menyusui terbentuk sejak jam pertama.",
          "Pendampingan konselor laktasi di kamar perawatan untuk mengevaluasi posisi dan pelekatan mulut bayi.",
          "Penyajian menu Dapur Sehat Jawa yang telah disesuaikan dengan diet rumah sakit oleh ahli gizi untuk membantu regenerasi jaringan dan produksi ASI.",
          "Edukasi perawatan luka operasi, jadwal kontrol nifas, kontrol bayi baru lahir, serta opsi pengiriman obat pulang ke rumah melalui Hay Melinda.",
        ],
      },
    ],
    referenceTable: {
      eyebrow: "Ringkasan Protokol ERACS",
      title: "Alur Puasa, Analgesia, dan Mobilisasi pada SC ERACS Elektif",
      caption:
        "Disarikan dari pedoman ERAS Society & SOAP Cesarean Delivery Guidelines (pembaruan 2025/2026). Penerapan pada setiap pasien tetap disesuaikan dengan evaluasi dokter Sp.OG dan Sp.An-KIC.",
      headers: ["Tahapan", "Jendela Waktu", "Tindakan Klinis Utama"],
      rows: [
        [
          "Makanan Ringan Prabedah",
          "Hingga 6 jam sebelum operasi",
          "Makanan ringan rendah lemak masih diperbolehkan sesuai jadwal operasi elektif.",
        ],
        [
          "Cairan Bening & Karbohidrat",
          "Hingga 2 jam sebelum operasi",
          "Air putih atau minuman karbohidrat bening (bagi ibu non-diabetes) untuk mencegah dehidrasi dan lemas.",
        ],
        [
          "Anestesi & IMD di Kamar Operasi",
          "Selama tindakan",
          "Anestesi spinal dosis terukur, profilaksis antimual ganda, penjagaan suhu tubuh, dan IMD bila ibu serta bayi stabil.",
        ],
        [
          "Asupan Oral & Analgesia Terjadwal",
          "Segera setelah sadar penuh",
          "Minum dan makan bertahap disertai parasetamol dan OAINS terjadwal untuk menjaga skor nyeri tetap rendah.",
        ],
        [
          "Pelepasan Kateter & Mobilisasi Dini",
          "6 hingga 12 jam pascaoperasi",
          "Kateter urine dilepas setelah motorik pulih; ibu berlatih miring, duduk, hingga berjalan didampingi perawat.",
        ],
      ],
    },
    whenToConsultTitle: "Panduan Kunjungan Persalinan dan Tanda Bahaya Kehamilan",
    routineIndications: [
      "Diskusikan pilihan persalinan normal maupun SC ERACS bersama dokter Sp.OG sejak usia kehamilan 32 hingga 36 minggu.",
      "Ibu dengan riwayat operasi sesar sebelumnya, kehamilan kembar, posisi janin sungsang atau melintang, maupun plasenta letak rendah memerlukan perencanaan tindakan lebih awal.",
      "Ibu dengan penyakit penyerta seperti tekanan darah tinggi, diabetes gestasional, anemia, atau gangguan tiroid dapat menjalani evaluasi bersama dokter Sp.OG, Sp.PD, dan Sp.An-KIC.",
    ],
    urgentRedFlags: [
      "Perdarahan dari jalan lahir, baik berupa bercak segar maupun aliran yang membasahi pembalut.",
      "Ketuban pecah atau merembes jernih sebelum waktunya maupun disertai perubahan warna kehijauan.",
      "Gerak janin terasa berkurang nyata dibandingkan pola biasanya, atau kontraksi teratur muncul sebelum usia hamil 37 minggu.",
      "Nyeri kepala hebat, pandangan kabur, nyeri ulu hati, atau tekanan darah melonjak di atas 140/90 mmHg. Segera menuju IGD 24 Jam RSIA Melinda DHAI Kediri (0354-691016).",
    ],
    preparationTitle: "Persiapan Praktis Menjelang Hari Persalinan",
    preparationSteps: [
      "Siapkan dokumen identitas lengkap: KTP, Kartu Keluarga, Buku KIA, hasil pemeriksaan laboratorium serta USG terakhir, dan kartu BPJS Kesehatan atau Asuransi AdMedika.",
      "Konfirmasikan ketersediaan kelas kamar rawat inap dan rincian administrasi kepada tim Admission melalui WhatsApp +62 811-3650-101.",
      "Catat seluruh obat rutin dan riwayat alergi obat untuk disampaikan saat konsultasi pra-anestesi bersama dokter Sp.An-KIC.",
      "Siapkan tas persalinan ibu dan bayi sejak usia kehamilan 36 minggu agar keluarga tetap tenang saat tanda persalinan muncul sewaktu-waktu.",
    ],
    faqs: [
      {
        id: "eracs-1",
        category: "Protokol ERACS",
        question: "Apakah semua ibu hamil dapat menjalani operasi sesar dengan metode ERACS?",
        answer:
          "Sebagian besar ibu yang menjalani operasi sesar terencana dapat mengikuti protokol ERACS. Namun, keputusan akhirnya selalu ditentukan oleh dokter spesialis kandungan dan dokter spesialis anestesi setelah mengevaluasi kondisi medis ibu, riwayat penyakit penyerta seperti preeklampsia berat atau diabetes tidak terkontrol, serta kondisi janin.",
      },
      {
        id: "eracs-2",
        category: "Nyeri & Pemulihan",
        question: "Apakah metode ERACS berarti ibu sama sekali tidak merasakan nyeri setelah operasi?",
        answer:
          "Sensasi nyeri ringan atau rasa tertarik di area bekas sayatan tetap wajar dirasakan karena proses penyembuhan jaringan. Perbedaannya, protokol ERACS memadukan pembiusan spinal terukur dan obat pereda nyeri non-opioid terjadwal sehingga intensitas nyeri jauh lebih terkendali, mual berkurang, dan ibu dapat duduk serta menyusui lebih awal.",
      },
      {
        id: "eracs-3",
        category: "Persalinan Normal",
        question: "Apakah kamar bersalin RSIA Melinda DHAI Kediri melayani persalinan normal 24 jam?",
        answer:
          "Ya. Kamar Bersalin (VK), IGD Maternal, dan Kamar Operasi siaga 24 jam setiap hari dengan dukungan bidan jaga, dokter umum IGD, dokter spesialis kandungan, dokter anestesi, dan dokter anak. Persalinan normal tetap diutamakan selama tidak ditemukan indikasi medis yang mengharuskan tindakan sesar.",
      },
      {
        id: "eracs-4",
        category: "Penjaminan",
        question: "Apakah layanan persalinan dapat menggunakan BPJS Kesehatan atau asuransi swasta?",
        answer:
          "RSIA Melinda DHAI Kediri menerima pasien Umum, BPJS Kesehatan sesuai ketentuan rujukan dan indikasi medis JKN, serta peserta asuransi swasta dan jaringan AdMedika. Tim Admission (+62 811-3650-101) siap membantu pengecekan kepesertaan serta pilihan peningkatan kelas kamar.",
      },
    ],
    references: [
      {
        organization: "ERAS Society",
        title: "Guidelines for Antenatal, Intraoperative, and Postoperative Care in Cesarean Delivery (Updated Recommendations)",
        year: "2025/2026",
      },
      {
        organization: "Society for Obstetric Anesthesia and Perinatology (SOAP)",
        title: "Consensus Statement and Recommendations for Enhanced Recovery After Cesarean Delivery",
        year: "2024",
      },
      {
        organization: "Kementerian Kesehatan RI",
        title: "Peraturan Menteri Kesehatan No. 21 Tahun 2021 tentang Penyelenggaraan Pelayanan Kesehatan Masa Sebelum Hamil, Masa Hamil, Persalinan, dan Masa Sesudah Melahirkan",
        year: "2021",
      },
    ],
    educationalNotice:
      "Informasi pada halaman ini bersifat edukatif untuk membantu persiapan ibu dan keluarga, bukan pengganti pemeriksaan atau keputusan klinis dokter penanggung jawab. Untuk kondisi darurat kehamilan, hubungi IGD 24 Jam RSIA Melinda DHAI Kediri di 0354-691016.",
  },

  "obgyn-usg4d": {
    key: "obgyn-usg4d",
    eyebrow: "Standar Pelayanan Antenatal & Pencitraan Obstetri",
    title: "Kontrol Kehamilan Terstruktur, USG 2D/3D/4D, dan Kesehatan Reproduksi Wanita",
    answerFirstSummary:
      "Layanan OBGYN dan USG 4D di RSIA Melinda DHAI Kediri adalah pemeriksaan kehamilan terstruktur minimal 6 kali sesuai Permenkes Nomor 21 Tahun 2021 dan standar ISUOG, mencakup USG 2D, 3D, 4D, dan Doppler arteri umbilikalis, skrining kromosom M-NIPT sejak usia 10 minggu, serta Private Clinic hari Minggu bersama dokter spesialis Sp.OG.",
    reviewedBy: "dr. Dibya Arfianda, Sp.OG., M.Ked.Klin.",
    lastReviewedIso: "2026-12-03",
    overviewParagraphs: [
      "Poliklinik Kebidanan dan Kandungan (OBGYN) RSIA Melinda DHAI Kediri melayani pemeriksaan kehamilan sejak trimester pertama hingga persiapan persalinan, skrining kelainan anatomi dan pertumbuhan janin, konsultasi program hamil, kontrasepsi, serta tata laksana keluhan ginekologi. Layanan dijalankan oleh tiga dokter spesialis kandungan berpengalaman, yakni dr. Dibya Arfianda, Sp.OG., M.Ked.Klin., dr. Boyong Baskoro, Sp.OG, dan Dr. Sutoko Andrianto, Sp.OG (K), dengan jadwal layanan Senin sampai Minggu termasuk Private Clinic pada hari Minggu.",
      "Alur pemeriksaan kehamilan kami menyelaraskan kebijakan Kementerian Kesehatan RI dalam Permenkes No. 21 Tahun 2021, yang mewajibkan minimal 6 kali kunjungan antenatal (ANC) dengan minimal 2 kali pemeriksaan USG oleh dokter, bersama pedoman teknis International Society of Ultrasound in Obstetrics and Gynecology (ISUOG) untuk evaluasi anatomi janin yang sistematis.",
      "Dalam praktik pencitraan obstetri modern, USG 2D tetap berperan sebagai standar utama untuk menilai struktur organ dalam janin seperti empat ruang jantung, otak, ginjal, tulang belakang, plasenta, dan volume cairan ketuban. Teknologi USG 3D dan 4D (tampilan tiga dimensi bergerak secara real-time) melengkapi evaluasi tersebut guna memperjelas struktur permukaan seperti profil wajah, bibir, serta gerak ekstremitas janin sekaligus membantu orang tua memahami kondisi kehamilan secara lebih intuitif.",
    ],
    clinicalPillarsEyebrow: "Cakupan Evaluasi Klinis",
    clinicalPillarsTitle: "Empat Pilar Layanan OBGYN & Pencitraan USG",
    clinicalPillars: [
      {
        code: "01",
        phase: "Trimester Pertama (0 hingga 12 Minggu)",
        title: "Konfirmasi Kehamilan, Usia Gestasi & Skrining Dini",
        summary:
          "Pemeriksaan awal oleh dokter spesialis kandungan memastikan lokasi kantung kehamilan, denyut jantung janin, dan ketepatan hari perkiraan lahir sebagai dasar seluruh pemantauan berikutnya.",
        points: [
          "Penentuan usia kehamilan secara akurat melalui pengukuran Crown-Rump Length (CRL) dan konfirmasi kehamilan tunggal atau kembar.",
          "Deteksi dini risiko kehamilan di luar kandungan (ektopik) atau kelainan awal kantung kehamilan melalui USG abdominal maupun transvaginal.",
          "Edukasi suplementasi asam folat, zat besi, nutrisi trimester awal, serta penapisan faktor risiko komorbid ibu.",
          "Opsi tes darah skrining kromosom janin M-NIPT mulai usia kehamilan 10 minggu tanpa tindakan invasif pada kantung ketuban.",
        ],
      },
      {
        code: "02",
        phase: "Trimester Kedua (18 hingga 24 Minggu)",
        title: "Skrining Anatomi Janin Sesuai Acuan ISUOG",
        summary:
          "Rentang usia kehamilan 18 hingga 22 minggu lebih 6 hari merupakan jendela emas menurut pedoman ISUOG untuk memeriksa kelengkapan organ tubuh janin secara menyeluruh.",
        points: [
          "Pengukuran biometri janin standar: Biparietal Diameter (BPD), lingkar kepala (HC), lingkar perut (AC), dan panjang tulang paha (FL).",
          "Evaluasi anatomi 2D meliputi struktur kepala dan otak, wajah, tulang belakang, potongan empat ruang jantung, lambung, ginjal, kandung kemih, serta keempat ekstremitas.",
          "Penilaian posisi plasenta terhadap jalan lahir, insersi tali pusat, dan indeks cairan ketuban (ICA).",
          "Pengukuran panjang leher rahim (cervical length) melalui USG transvaginal bila terdapat riwayat atau risiko persalinan prematur.",
        ],
      },
      {
        code: "03",
        phase: "Trimester Ketiga (24 hingga 40 Minggu)",
        title: "USG 3D/4D, Doppler Aliran Darah & Persiapan Lahir",
        summary:
          "Memasuki trimester ketiga, fokus pemeriksaan bergeser pada kecukupan pertumbuhan janin, fungsi aliran darah plasenta, posisi janin, dan pematangan rencana persalinan.",
        points: [
          "Tampilan wajah dan gerakan janin melalui USG 3D/4D yang umumnya paling jernih pada usia kehamilan 24 hingga 32 minggu saat lemak bawah kulit janin sudah terbentuk dan ruang ketuban masih cukup lapang.",
          "Pemeriksaan Doppler untuk menilai aliran darah tali pusat dan kecukupan nutrisi janin terutama pada kehamilan berisiko tinggi atau kecurigaan pertumbuhan janin terhambat.",
          "Rekam detak jantung dan kontraksi rahim menggunakan kardiotokografi (CTG) sesuai indikasi klinis menjelang hari perkiraan lahir.",
          "Konfirmasi presentasi janin (kepala, sungsang, atau melintang) serta penyusunan rencana persalinan normal atau SC ERACS.",
        ],
      },
      {
        code: "04",
        phase: "Kesehatan Reproduksi & Ginekologi",
        title: "Program Hamil, Skrining Serviks & Konsultasi KB",
        summary:
          "Selain perawatan kehamilan, Poliklinik OBGYN mendampingi kesehatan reproduksi wanita di berbagai tahap usia dengan ruang periksa yang privat dan nyaman.",
        points: [
          "Evaluasi kesuburan awal dan pendampingan program hamil pasangan bersama layanan Maternal-Safe & Couple MCU.",
          "Deteksi dini kanker leher rahim melalui Pap smear, tes IVA, dan pemeriksaan HPV DNA.",
          "Diagnosis serta tata laksana gangguan siklus haid, kista ovarium, mioma uteri, infeksi saluran reproduksi, dan tindakan operasi ginekologi terencana.",
          "Konseling pemilihan metode kontrasepsi yang aman bagi ibu menyusui maupun pasangan (IUD, implan, suntik, atau kontrasepsi mantap).",
        ],
      },
    ],
    referenceTable: {
      eyebrow: "Jadwal Antenatal Terpadu",
      title: "Pola Kunjungan ANC Minimal 6 Kali & Fokus Pemeriksaan USG",
      caption:
        "Mengacu pada Permenkes RI No. 21 Tahun 2021 (ANC minimal 6 kali dengan minimal 2 kali USG oleh dokter) dan pedoman teknis ISUOG. Frekuensi kontrol dapat lebih rapat pada kehamilan berisiko tinggi.",
      headers: ["Trimester", "Minimal Kunjungan", "Fokus Pemeriksaan Klinis & USG"],
      rows: [
        [
          "Trimester 1 (0 hingga 12 minggu)",
          "Minimal 1 kali (wajib dokter + USG)",
          "Konfirmasi kehamilan intrauterin, denyut jantung janin, penentuan usia hamil, skrining faktor risiko ibu, serta opsi M-NIPT (>=10 minggu).",
        ],
        [
          "Trimester 2 (13 hingga 24 minggu)",
          "Minimal 2 kali kunjungan",
          "Skrining anatomi organ janin pada 18 hingga 22 minggu (acuan ISUOG), biometri pertumbuhan, letak plasenta, dan skrining gula darah bila berisiko.",
        ],
        [
          "Trimester 3 Awal (24 hingga 32 minggu)",
          "Bagian dari minimal 3 kali kunjungan",
          "Evaluasi kurva berat badan janin, volume cairan ketuban, Doppler aliran darah bila diperlukan, serta periode optimal visualisasi wajah USG 4D.",
        ],
        [
          "Trimester 3 Akhir (33 hingga 40 minggu)",
          "Wajib kontrol dokter + USG",
          "Posisi akhir janin, perkiraan berat lahir, evaluasi leher rahim atau CTG sesuai indikasi, dan finalisasi rencana persalinan normal atau SC ERACS.",
        ],
      ],
    },
    whenToConsultTitle: "Indikasi Kontrol Terjadwal dan Tanda Bahaya Segera",
    routineIndications: [
      "Hasil tes kehamilan positif: jadwalkan kontrol pertama sebelum usia kehamilan 12 minggu agar usia gestasi dan kondisi awal janin tercatat akurat.",
      "Kontrol kehamilan berkala minimal 6 kali sepanjang kehamilan, atau lebih sering sesuai saran dokter Sp.OG pada kehamilan kembar, riwayat sesar, maupun riwayat hipertensi dan diabetes.",
      "Keluhan ginekologi seperti nyeri haid berat, perdarahan di luar siklus menstruasi, keputihan berulang, benjolan perut bawah, atau jadwal skrining serviks rutin.",
    ],
    urgentRedFlags: [
      "Nyeri perut bawah tajam pada awal kehamilan yang disertai flek atau pusing hebat.",
      "Perdarahan segar dari jalan lahir pada trimester kedua atau ketiga.",
      "Gerak janin menurun drastis, ketuban merembes sebelum waktunya, atau bengkak wajah dan tangan mendadak disertai nyeri kepala hebat. Segera datang ke IGD 24 Jam (0354-691016).",
    ],
    preparationTitle: "Persiapan Sebelum Pemeriksaan OBGYN & USG 4D",
    preparationSteps: [
      "Tidak perlu berpuasa sebelum pemeriksaan USG kehamilan 2D, 3D, maupun 4D.",
      "Bawa selalu Buku KIA, hasil cetak USG sebelumnya, hasil laboratorium terakhir, serta daftar obat atau vitamin yang sedang dikonsumsi.",
      "Gunakan pakaian dua potong (atasan dan bawahan terpisah) yang nyaman agar area perut mudah diperiksa saat sesi USG.",
      "Konfirmasikan jadwal dokter Sp.OG atau reservasi Private Clinic hari Minggu melalui WhatsApp Admission (+62 811-3650-101) karena jadwal dapat berubah sesuai tindakan kamar bersalin.",
    ],
    faqs: [
      {
        id: "obgyn-1",
        category: "Keamanan USG",
        question: "Apakah pemeriksaan USG 3D/4D aman bagi janin?",
        answer:
          "Pemeriksaan USG obstetri menggunakan gelombang suara berfrekuensi tinggi, bukan sinar radiasi pengion seperti foto rontgen. Bila dikerjakan oleh dokter terlatih sesuai indikasi klinis dan durasi yang wajar mengikuti prinsip ALARA (As Low As Reasonably Achievable), USG 2D, 3D, maupun 4D aman bagi ibu dan janin.",
      },
      {
        id: "obgyn-2",
        category: "Waktu Ideal 4D",
        question: "Kapan usia kehamilan paling ideal untuk melihat wajah janin dengan USG 4D?",
        answer:
          "Rentang usia kehamilan 24 hingga 32 minggu umumnya memberikan visualisasi wajah terbaik karena proporsi wajah sudah terisi jaringan lemak sementara jumlah cairan ketuban di depan wajah masih cukup. Hasil tampilan tetap dipengaruhi posisi janin, letak plasenta, dan ketebalan dinding perut ibu.",
      },
      {
        id: "obgyn-3",
        category: "USG 2D vs 4D",
        question: "Apakah USG 4D menggantikan skrining anatomi 2D?",
        answer:
          "Tidak. Menurut pedoman ISUOG, USG 2D tetap menjadi standar utama untuk mengevaluasi organ dalam janin seperti ruang jantung, struktur otak, dan ginjal. USG 3D/4D berperan sebagai pemeriksaan pelengkap yang memperjelas detail permukaan seperti wajah, tulang belakang, dan jari-jemari.",
      },
      {
        id: "obgyn-4",
        category: "Jadwal Akhir Pekan",
        question: "Apakah Poliklinik Kandungan buka pada hari Minggu?",
        answer:
          "Ya. RSIA Melinda DHAI Kediri menyediakan layanan Private Clinic hari Minggu (09.00 hingga 16.00 WIB bersama dr. Dibya Arfianda, Sp.OG., M.Ked.Klin.) selain jadwal poliklinik reguler Senin sampai Sabtu. Silakan konfirmasi kuota kunjungan melalui WhatsApp Admission.",
      },
    ],
    references: [
      {
        organization: "International Society of Ultrasound in Obstetrics and Gynecology (ISUOG)",
        title: "ISUOG Practice Guidelines (Updated): Performance of the Routine Mid-Trimester Fetal Ultrasound Scan",
        year: "2022–2024",
      },
      {
        organization: "Kementerian Kesehatan RI",
        title: "Peraturan Menteri Kesehatan No. 21 Tahun 2021 tentang Standar Pelayanan Antenatal (ANC Minimal 6 Kali dan USG oleh Dokter)",
        year: "2021",
      },
      {
        organization: "World Health Organization (WHO)",
        title: "WHO Recommendations on Antenatal Care for a Positive Pregnancy Experience",
        year: "2016 (berlaku sebagai acuan global)",
      },
    ],
    educationalNotice:
      "Materi ini disediakan sebagai edukasi kehamilan dan kesehatan reproduksi, bukan pengganti diagnosis langsung dari dokter spesialis kandungan. Untuk perdarahan, nyeri hebat, atau penurunan gerak janin, segera hubungi IGD 24 Jam di 0354-691016.",
  },

  "nicu-anak": {
    key: "nicu-anak",
    eyebrow: "Perinatologi, NICU 24 Jam & Pediatri",
    title: "Perawatan Bayi Baru Lahir, Ruang NICU 24 Jam, Tumbuh Kembang, dan Imunisasi IDAI",
    answerFirstSummary:
      "Unit Kesehatan Anak dan NICU 24 Jam RSIA Melinda DHAI Kediri menyediakan 20 box bayi baru lahir dan 2 tempat tidur NICU intensif dengan CPAP, fototerapi bayi kuning sesuai kurva AAP, Perawatan Metode Kanguru (KMC) untuk bayi prematur, serta poliklinik tumbuh kembang dan imunisasi lengkap jadwal IDAI.",
    reviewedBy: "dr. Hidayati Utami Dewi, Sp.A",
    lastReviewedIso: "2026-12-03",
    overviewParagraphs: [
      "Unit Kesehatan Anak dan Perinatologi RSIA Melinda DHAI Kediri mendampingi kesehatan buah hati mulai dari detik pertama kelahiran hingga masa kanak-kanak bersama dr. Hidayati Utami Dewi, Sp.A dan tim perawat perinatologi 24 jam. Fasilitas kami mencakup 20 box bayi baru lahir untuk observasi stabil, 2 bed Neonatal Intensive Care Unit (NICU) 24 jam dengan dukungan Continuous Positive Airway Pressure (CPAP) serta pemantauan tanda vital berkelanjutan, hingga layanan terapi sinar (fototerapi) bagi bayi kuning.",
      "Setiap intervensi neonatal dan anak mengacu pada panduan klinis mutakhir. Penanganan bayi kuning (hiperbilirubinemia) merujuk pada pembaruan pedoman American Academy of Pediatrics (AAP) yang menilai kadar bilirubin berdasarkan usia jam lahir dan faktor risiko neurotoksisitas agar terapi sinar diberikan tepat sasaran tanpa tindakan berlebihan. Pada bayi prematur atau berat badan lahir rendah (BBLR) yang kondisinya sudah stabil, tim mendorong penerapan Kangaroo Mother Care (KMC) atau perawatan metode kanguru sesuai rekomendasi WHO untuk menjaga kestabilan suhu, pernapasan, dan kenaikan berat badan.",
      "Setelah pulang dari rumah sakit, orang tua dapat melanjutkan pemantauan berat badan, panjang badan, lingkar kepala, kesiapan MPASI, penanganan penyakit infeksi dan alergi anak, serta pemberian vaksinasi lengkap mengikuti Jadwal Imunisasi Anak Terbaru dari Ikatan Dokter Anak Indonesia (IDAI).",
    ],
    clinicalPillarsEyebrow: "Layanan Terintegrasi Neonatal & Pediatri",
    clinicalPillarsTitle: "Empat Pilar Perawatan Bayi dan Anak",
    clinicalPillars: [
      {
        code: "01",
        phase: "Perawatan Intensif Bayi (NICU 24 Jam)",
        title: "Stabilisasi Bayi Prematur, BBLR & Gangguan Napas",
        summary:
          "Dua bed NICU dan 20 box perawatan bayi baru lahir siaga 24 jam untuk menangani bayi yang memerlukan bantuan adaptasi segera setelah persalinan.",
        points: [
          "Dukungan bantuan napas non-invasif dengan CPAP serta pemantauan oksigenasi, frekuensi napas, dan detak jantung secara kontinu untuk melindungi perkembangan organ vital.",
          "Pengaturan suhu termonetral di inkubator serta pengelolaan cairan dan nutrisi enteral bertahap yang memprioritaskan ASI perah (ASIP) ibu.",
          "Penerapan perawatan metode kanguru (Kangaroo Mother Care / KMC) begitu kondisi klinis bayi stabil guna menstabilkan suhu tubuh, irama jantung, dan keberhasilan menyusui.",
          "Pencegahan infeksi ketat serta komunikasi berkala kepada orang tua mengenai perkembangan klinis harian bayi.",
        ],
      },
      {
        code: "02",
        phase: "Tata Laksana Bayi Kuning",
        title: "Fototerapi Sinar Biru Berbasis Nomogram Usia Jam",
        summary:
          "Ikterus neonatorum (bayi kuning) merupakan kondisi yang sering terjadi pada minggu pertama kehidupan dan memerlukan evaluasi kadar bilirubin yang akurat agar tidak membahayakan sistem saraf.",
        points: [
          "Penilaian risiko neurotoksisitas secara individual meliputi usia kehamilan saat lahir, kecepatan kenaikan bilirubin, status hidrasi, serta kecukupan asupan ASI.",
          "Pelaksanaan fototerapi sinar biru intensif dengan pelindung mata khusus bayi sesuai ambang batas pedoman AAP terbaru.",
          "Evaluasi ulang kadar bilirubin darah secara terjadwal untuk memastikan penurunan kadar aman sebelum bayi dipulangkan.",
          "Pendampingan frekuensi menyusui agar asupan cairan bayi tercukupi dan pembuangan bilirubin melalui feses berlangsung optimal.",
        ],
      },
      {
        code: "03",
        phase: "Imunisasi Anak (IDAI)",
        title: "Perlindungan Vaksinasi Dasar, Lanjutan & Kejar",
        summary:
          "Imunisasi tepat waktu melindungi bayi dan anak dari penyakit menular berat yang dapat dicegah dengan vaksin, dengan pencatatan rapi pada Buku KIA atau buku imunisasi anak.",
        points: [
          "Vaksinasi bayi baru lahir hingga usia 12 bulan: Hepatitis B (HB-0), BCG, Polio tetes (OPV) dan Polio suntik (IPV), DTP-HepB-Hib kombinasi, Pneumokokus (PCV), Rotavirus, Influenza, serta Campak-Rubella (MR).",
          "Vaksinasi usia batita hingga sekolah: booster DTP/Hib/Polio, PCV lanjutan, MMR, Varisela (cacar air), Hepatitis A, hingga konsultasi vaksinasi dengue dan HPV sesuai usia.",
          "Penyusunan jadwal imunisasi kejar (catch-up immunization) bagi anak yang jadwal vaksinnya sempat tertunda karena sakit atau kondisi tertentu.",
          "Pemantauan rantai dingin (cold chain) vaksin oleh instalasi farmasi rumah sakit serta edukasi penanganan demam ringan pascaimunisasi.",
        ],
      },
      {
        code: "04",
        phase: "Poliklinik Tumbuh Kembang & Anak Sakit",
        title: "Pemantauan Pertumbuhan, Gizi, Alergi & Infeksi Anak",
        summary:
          "Poli Spesialis Anak melayani kontrol kesehatan rutin anak sehat sekaligus pemeriksaan keluhan akut seperti demam, batuk pilek, diare, dan ruam alergi.",
        points: [
          "Pemantauan kurva pertumbuhan berat badan, panjang atau tinggi badan, serta lingkar kepala untuk deteksi dini gagal tumbuh (weight faltering) dan stunting.",
          "Skrining perkembangan motorik kasar, motorik halus, bahasa bicara, serta sosial kemandirian sesuai tahapan usia.",
          "Konsultasi pemberian Makanan Pendamping ASI (MPASI) padat gizi mulai usia 6 bulan dan penanganan keluhan alergi makanan atau saluran napas.",
          "Terapi inhalasi (nebulisasi), evaluasi demam akut, serta layanan tindik telinga bayi secara steril.",
        ],
      },
    ],
    referenceTable: {
      eyebrow: "Acuan Imunisasi IDAI",
      title: "Ringkasan Tahapan Imunisasi Utama Usia 0 hingga 24 Bulan",
      caption:
        "Disarikan dari Jadwal Imunisasi Anak Rekomendasi IDAI. Jadwal aktual dan merek vaksin ditentukan oleh dokter spesialis anak sesuai riwayat kesehatan masing-masing anak.",
      headers: ["Usia Anak", "Vaksin Utama yang Dianjurkan", "Tujuan Perlindungan"],
      rows: [
        [
          "Lahir (0 bulan)",
          "Hepatitis B (HB-0 <24 jam) dan Polio tetes (OPV-0)",
          "Perlindungan awal terhadap infeksi Hepatitis B transmisi vertikal dan virus Polio.",
        ],
        [
          "Usia <1 bulan",
          "BCG (1 dosis)",
          "Mencegah bentuk berat Tuberkulosis (TB meningitis dan TB milier) pada bayi.",
        ],
        [
          "2, 3, dan 4 bulan",
          "DTP-HepB-Hib, Polio (OPV/IPV), PCV (dosis 1 dan 2), Rotavirus",
          "Mencegah difteri, pertusis, tetanus, pneumonia bakteri, meningitis Hib, polio, dan diare berat rotavirus.",
        ],
        [
          "6 hingga 9 bulan",
          "PCV dosis 3, Rotavirus dosis 3 (sesuai jenis), Influenza (6 bulan), MR dan IPV-2 (9 bulan)",
          "Memperkuat kekebalan saluran napas, campak, rubella, dan perlindungan polio suntik minimal 2 dosis sebelum usia 1 tahun.",
        ],
        [
          "12 hingga 24 bulan",
          "PCV booster, Varisela, Hepatitis A, MMR, serta booster DTP-Hib-Polio (18 bulan)",
          "Menjaga kekebalan jangka panjang memasuki usia prasekolah terhadap cacar air, hepatitis A, gondongan, dan pertusis.",
        ],
      ],
    },
    whenToConsultTitle: "Kapan Membawa Anak ke Poli Anak atau Segera ke IGD 24 Jam",
    routineIndications: [
      "Kontrol bayi baru lahir 3 hingga 5 hari setelah pulang dari rumah sakit untuk evaluasi berat badan, warna kulit (kuning), tali pusat, dan kecukupan menyusui.",
      "Kontrol rutin bulanan pada tahun pertama kehidupan untuk imunisasi sesuai jadwal IDAI serta pemantauan kurva pertumbuhan dan perkembangan.",
      "Anak mengalami batuk pilek berkepanjangan, ruam kulit berulang, nafsu makan menurun, atau keterlambatan bicara dan gerak dibandingkan usianya.",
    ],
    urgentRedFlags: [
      "Bayi usia di bawah 3 bulan mengalami demam suhu 38 derajat Celsius atau lebih.",
      "Anak tampak sesak napas, napas sangat cepat, tarikan dinding dada ke dalam, cuping hidung kembang-kempis, atau bibir kebiruan.",
      "Kejang demam, anak sangat lemas sulit dibangunkan, menangis merintih lemah, atau muntah terus-menerus hingga tidak mau minum.",
      "Tanda dehidrasi berat (popok kering lebih dari 6 jam, mata cekung, menangis tanpa air mata) atau kuning meluas hingga telapak tangan dan kaki. Segera ke IGD 24 Jam (0354-691016).",
    ],
    preparationTitle: "Persiapan Kunjungan Poli Anak & Imunisasi",
    preparationSteps: [
      "Bawa selalu Buku KIA atau buku catatan imunisasi agar riwayat dosis vaksin dan grafik berat-tinggi badan dapat dicatat berkesinambungan.",
      "Catat suhu tubuh tertinggi, waktu mulai munculnya keluhan, frekuensi buang air kecil, serta obat yang sudah diberikan di rumah sebelum berangkat.",
      "Hubungi WhatsApp Admission (+62 811-3650-101) untuk memastikan ketersediaan stok jenis vaksin pilihan sebelum hari kunjungan imunisasi.",
      "Untuk kontrol bayi baru lahir, kenakan pakaian bayi yang mudah dibuka dan bawa perlengkapan ganti serta selimut hangat.",
    ],
    faqs: [
      {
        id: "anak-1",
        category: "NICU & Bayi Baru Lahir",
        question: "Kapan bayi baru lahir memerlukan perawatan di ruang NICU?",
        answer:
          "Bayi dirawat di NICU apabila memerlukan pengawasan intensif yang tidak cukup dilakukan di ruang rawat gabung, misalnya lahir prematur, berat badan lahir rendah, mengalami gangguan adaptasi napas, infeksi neonatal, atau kadar gula darah tidak stabil. Dokter spesialis anak selalu menjelaskan kondisi serta rencana perawatan kepada orang tua secara transparan.",
      },
      {
        id: "anak-2",
        category: "Bayi Kuning",
        question: "Apakah menjemur bayi di bawah sinar matahari cukup untuk mengatasi bayi kuning?",
        answer:
          "Menjemur bayi tidak dapat menggantikan fototerapi medis apabila kadar bilirubin sudah mencapai ambang batas terapi. Pedoman AAP menganjurkan evaluasi kadar bilirubin melalui pemeriksaan medis agar fototerapi sinar biru dapat diberikan tepat waktu dengan dosis aman dan melindungi bayi dari risiko kerusakan otak akibat bilirubin tinggi.",
      },
      {
        id: "anak-3",
        category: "Imunisasi",
        question: "Bagaimana jika jadwal imunisasi anak sempat terlewat beberapa minggu atau bulan?",
        answer:
          "Anak tidak perlu mengulang seri vaksin dari awal. Dokter spesialis anak akan menyusun jadwal imunisasi kejar (catch-up) sesuai panduan IDAI dengan mempertimbangkan usia saat ini dan jarak minimal antar dosis yang sudah pernah diterima.",
      },
      {
        id: "anak-4",
        category: "Poli Anak",
        question: "Kapan jadwal praktik dokter spesialis anak di RSIA Melinda DHAI Kediri?",
        answer:
          "dr. Hidayati Utami Dewi, Sp.A melayani poliklinik reguler setiap Rabu dan Jumat pukul 18.00 hingga 20.00 WIB, serta mendampingi perawatan bayi baru lahir dan ruang NICU. Untuk kondisi mendesak di luar jam poli, IGD 24 Jam (0354-691016) selalu siaga.",
      },
    ],
    references: [
      {
        organization: "Ikatan Dokter Anak Indonesia (IDAI)",
        title: "Jadwal Imunisasi Anak Usia 0 sampai 18 Tahun Rekomendasi IDAI",
        year: "2023/2024",
      },
      {
        organization: "American Academy of Pediatrics (AAP)",
        title: "Clinical Practice Guideline Revision: Management of Hyperbilirubinemia in the Newborn Infant 35 or More Weeks of Gestation",
        year: "2022",
      },
      {
        organization: "World Health Organization (WHO)",
        title: "WHO Recommendations for Care of the Preterm or Low-Birth-Weight Infant (Kangaroo Mother Care & Respiratory Support)",
        year: "2022/2023",
      },
    ],
    educationalNotice:
      "Panduan ini bertujuan memberikan edukasi kesehatan anak bagi orang tua dan tidak menggantikan evaluasi langsung oleh dokter spesialis anak. Untuk demam tinggi pada bayi muda, kejang, atau sesak napas, segera bawa ke IGD 24 Jam di 0354-691016.",
  },

  "penyakit-dalam": {
    key: "penyakit-dalam",
    eyebrow: "Penyakit Dalam Dewasa, MCU & Komorbid Maternal",
    title: "Layanan Spesialis Penyakit Dalam, PrimeCare MCU, dan Pendampingan Ibu Hamil Berisiko Medis",
    answerFirstSummary:
      "Poli Spesialis Penyakit Dalam RSIA Melinda DHAI Kediri melayani tata laksana diabetes, hipertensi, gangguan tiroid, dislipidemia, dan penyakit metabolik berdasarkan panduan ADA, ESC, dan PERKENI, sekaligus mendampingi ibu hamil dengan komorbid medis bersama dokter kandungan serta layanan PrimeCare Medical Check-Up dan EKG.",
    reviewedBy: "dr. Al Imroatus Sholihah, Sp.PD",
    lastReviewedIso: "2026-12-03",
    overviewParagraphs: [
      "Poliklinik Spesialis Penyakit Dalam RSIA Melinda DHAI Kediri hadir bersama dr. Al Imroatus Sholihah, Sp.PD untuk menjawab dua kebutuhan penting keluarga: menjaga kesehatan metabolik serta organ dalam pasien dewasa dan lansia, sekaligus mendampingi ibu hamil maupun calon ibu yang memiliki kondisi penyerta medis seperti hipertensi, diabetes, anemia, dan gangguan tiroid.",
      "Pendekatan klinis kami mengacu pada pedoman internasional dan nasional terkini. Tata laksana diabetes melitus mengikuti ADA Standards of Care in Diabetes (2025/2026) yang menekankan perlindungan organ jantung dan ginjal secara proaktif di samping pengendalian gula darah. Untuk tekanan darah tinggi, evaluasi risiko mengadopsi pembaruan ESC 2024 Hypertension Guidelines yang mendorong intervensi gaya hidup dan terapi lebih dini pada kelompok berisiko kardiovaskular tinggi dengan target tekanan sistolik terukur.",
      "Khusus pada kehamilan, kolaborasi erat antara dokter Sp.PD dan dokter Sp.OG RSIA Melinda DHAI Kediri merujuk pada Konsensus PERKENI mengenai hiperglikemia dalam kehamilan. Skrining pra-hamil (Melinda Maternal-Safe & Couple MCU), skrining diabetes gestasional pada usia kehamilan 24 hingga 28 minggu, serta penyesuaian obat yang aman bagi janin membantu menurunkan risiko komplikasi ibu maupun bayi.",
    ],
    clinicalPillarsEyebrow: "Ruang Lingkup Klinis Interna",
    clinicalPillarsTitle: "Empat Pilar Layanan Penyakit Dalam & PrimeCare MCU",
    clinicalPillars: [
      {
        code: "01",
        phase: "Preventif & Skrining Dewasa",
        title: "Melinda PrimeCare MCU & Deteksi Dini Metabolik",
        summary:
          "Pemeriksaan kesehatan menyeluruh membantu menemukan gangguan gula darah, kolesterol, fungsi hati, ginjal, dan jantung sejak fase tanpa gejala.",
        points: [
          "Evaluasi fisik komprehensif dan pembahasan hasil langsung bersama dokter spesialis penyakit dalam.",
          "Rekam jantung (EKG) dan foto rontgen dada untuk menilai kondisi kardiopulmoner dasar.",
          "Panel laboratorium 24 jam meliputi gula darah puasa, gula darah 2 jam setelah makan, HbA1c, profil lipid lengkap (LDL, HDL, trigliserida), asam urat, fungsi hati (SGOT/SGPT), fungsi ginjal, darah lengkap, dan tes urine.",
          "Penyusunan rencana perbaikan pola makan, aktivitas fisik, dan jadwal tindak lanjut terukur, didukung layanan antar obat Hay Melinda.",
        ],
      },
      {
        code: "02",
        phase: "Kolaborasi Maternal (Sp.PD x Sp.OG)",
        title: "Pendampingan Kehamilan dengan Penyakit Penyerta",
        summary:
          "Ibu dengan riwayat hipertensi, diabetes, anemia berat, asma, atau gangguan tiroid membutuhkan pemantauan medis terpadu sejak sebelum pembuahan hingga masa nifas.",
        points: [
          "Melinda Maternal-Safe & Couple MCU untuk mengevaluasi kesiapan kesehatan pasangan sebelum program hamil dan menyesuaikan obat rutin agar aman bagi perkembangan janin.",
          "Skrining dan tata laksana diabetes gestasional sesuai Konsensus PERKENI (tes toleransi glukosa oral pada 24 hingga 28 minggu), terapi nutrisi medis, hingga pengaturan insulin yang aman karena tidak menembus plasenta secara bermakna.",
          "Pengendalian tekanan darah pada ibu hamil dengan hipertensi kronis atau risiko preeklampsia bersama dokter Sp.OG.",
          "Evaluasi dan koreksi anemia kehamilan serta pemantauan fungsi tiroid ibu secara berkala.",
        ],
      },
      {
        code: "03",
        phase: "Penyakit Kronis Dewasa & Lansia",
        title: "Pengendalian Diabetes, Hipertensi, Kolesterol & Tiroid",
        summary:
          "Perawatan penyakit kronis difokuskan pada kestabilan jangka panjang untuk mencegah komplikasi jantung, stroke, ginjal, dan pembuluh darah.",
        points: [
          "Tata laksana diabetes tipe 2 modern berorientasi perlindungan jantung dan ginjal sesuai pembaruan ADA Standards of Care.",
          "Evaluasi hipertensi sesuai pedoman ESC 2024, termasuk pemantauan tekanan darah mandiri di rumah dan penapisan penyebab hipertensi sekunder bila terindikasi.",
          "Penanganan gangguan saluran cerna (GERD, gastritis kronis, gangguan hati), asam urat, dislipidemia, dan kelainan kelenjar tiroid.",
          "Pemantauan penyakit infeksi akut dewasa seperti demam berdarah dengue (DBD), demam tifoid, dan infeksi saluran pernapasan.",
        ],
      },
      {
        code: "04",
        phase: "Evaluasi Pra-Operasi",
        title: "Penilaian Kelayakan Medis Sebelum Tindakan Bedah",
        summary:
          "Sebelum operasi sesar maupun operasi kandungan terencana pada pasien dengan penyakit penyerta, evaluasi penyakit dalam membantu memastikan kondisi kardiopulmoner dan metabolik berada pada batas aman.",
        points: [
          "Penilaian toleransi jantung (EKG), kontrol tekanan darah, dan kestabilan gula darah prabedah.",
          "Koordinasi langsung dengan dokter Sp.OG dan dokter Sp.An-KIC untuk menyusun strategi perioperatif yang paling aman.",
          "Pengaturan jadwal penghentian sementara atau penyesuaian obat kronis sebelum masuk kamar operasi.",
          "Pemantauan medis lanjutan selama masa rawat inap pascaoperasi hingga kondisi stabil untuk pulang.",
        ],
      },
    ],
    referenceTable: {
      eyebrow: "Referensi Target & Skrining",
      title: "Acuan Evaluasi Metabolik Dewasa dan Kehamilan Terkini",
      caption:
        "Bersifat edukatif mengacu pada ADA Standards of Care (2025/2026), ESC 2024 Hypertension Guidelines, dan Konsensus PERKENI. Target klinis setiap pasien ditetapkan secara individual oleh dokter Sp.PD.",
      headers: ["Parameter Evaluasi", "Rujukan Pedoman", "Catatan Klinis Utama"],
      rows: [
        [
          "Tekanan Darah Dewasa (Terapi)",
          "ESC 2024 Hypertension Guidelines",
          "Diagnosis hipertensi >=140/90 mmHg; target sistolik 120 hingga 129 mmHg bila dapat ditoleransi baik, dengan inisiasi lebih dini pada risiko kardiovaskular tinggi (>=130/80 mmHg).",
        ],
        [
          "Diabetes Melitus Dewasa",
          "ADA Standards of Care 2025/2026",
          "Pemantauan HbA1c berkala disertai pemilihan terapi yang memberi perlindungan jantung dan ginjal bagi pasien dengan risiko kardiorenal.",
        ],
        [
          "Skrining Diabetes Gestasional",
          "Konsensus PERKENI & POGI",
          "Skrining pada usia kehamilan 24 hingga 28 minggu melalui Oral Glucose Tolerance Test (OGTT) bila skrining awal kehamilan negatif.",
        ],
        [
          "Target Gula Darah Puasa Kehamilan",
          "Konsensus PERKENI",
          "Dijaga ketat (umumnya <=95 mg/dL) melalui terapi nutrisi medis dan pemantauan gula darah, dengan insulin sebagai pilihan utama bila target belum tercapai.",
        ],
      ],
    },
    whenToConsultTitle: "Indikasi Konsultasi Poli Penyakit Dalam & Tanda Gawat Darurat",
    routineIndications: [
      "Orang dewasa usia 30 tahun ke atas atau memiliki riwayat keluarga diabetes, hipertensi, kolesterol tinggi, dan penyakit jantung dianjurkan menjalani PrimeCare MCU berkala.",
      "Calon ibu atau ibu hamil dengan riwayat gula darah tinggi, tekanan darah tinggi, anemia, asma, atau gangguan tiroid untuk pendampingan lintas disiplin bersama dokter Sp.OG.",
      "Keluhan menetap seperti nyeri ulu hati berulang (GERD), mudah lelah, berat badan berubah drastis tanpa sebab jelas, jantung berdebar, atau demam lebih dari 3 hari.",
    ],
    urgentRedFlags: [
      "Nyeri dada seperti ditekan benda berat yang menjalar ke lengan kiri, punggung, atau rahang disertai keringat dingin dan sesak napas.",
      "Kelemahan mendadak pada satu sisi wajah atau anggota gerak, bicara pelo, atau penurunan kesadaran.",
      "Tekanan darah melonjak sangat tinggi (>=180/120 mmHg) disertai nyeri kepala hebat, pandangan kabur, atau muntah. Segera menuju IGD 24 Jam (0354-691016).",
    ],
    preparationTitle: "Persiapan Sebelum Konsultasi & Medical Check-Up",
    preparationSteps: [
      "Untuk paket MCU yang mencakup pemeriksaan gula darah puasa dan profil kolesterol, berpuasalah 8 hingga 10 jam sebelum pengambilan darah pagi hari (minum air putih tetap diperbolehkan).",
      "Bawa daftar seluruh obat rutin yang sedang dikonsumsi beserta dosisnya, serta hasil pemeriksaan laboratorium atau EKG dari kunjungan sebelumnya.",
      "Jika sedang hamil, sertakan Buku KIA agar koordinasi catatan antara dokter Sp.PD dan dokter Sp.OG berjalan selaras.",
      "Jadwalkan konsultasi dengan dr. Al Imroatus Sholihah, Sp.PD melalui WhatsApp Admission (+62 811-3650-101) minimal H-1 karena layanan berjalan sesuai perjanjian (By Appointment).",
    ],
    faqs: [
      {
        id: "pd-1",
        category: "Akses Pasien",
        question: "Apakah Poli Penyakit Dalam RSIA Melinda hanya melayani ibu hamil?",
        answer:
          "Tidak. Meskipun RSIA Melinda berfokus pada kesehatan ibu dan anak, Poli Spesialis Penyakit Dalam dan Melinda PrimeCare MCU terbuka untuk seluruh pasien dewasa, suami, orang tua, maupun lansia yang membutuhkan pemeriksaan kesehatan menyeluruh atau kontrol penyakit kronis.",
      },
      {
        id: "pd-2",
        category: "Diabetes Kehamilan",
        question: "Mengapa ibu dengan diabetes gestasional sering disarankan menggunakan insulin jika diet belum cukup?",
        answer:
          "Berdasarkan Konsensus PERKENI dan pedoman internasional, insulin menjadi terapi utama pada hiperglikemia dalam kehamilan karena bekerja secara terukur menurunkan gula darah ibu dan tidak menembus plasenta dalam jumlah yang membahayakan janin, sehingga risiko bayi besar (makrosomia) dan hipoglikemia bayi baru lahir dapat ditekan.",
      },
      {
        id: "pd-3",
        category: "Pra-Kehamilan",
        question: "Apakah obat hipertensi atau diabetes rutin aman langsung dilanjutkan saat merencanakan kehamilan?",
        answer:
          "Beberapa golongan obat hipertensi dan kolesterol (seperti ACE inhibitor, ARB, atau statin) tidak dianjurkan selama kehamilan. Karena itu, ibu dengan penyakit kronis sangat dianjurkan berkonsultasi prakonsepsi bersama dokter Sp.PD agar obat dapat dialihkan ke pilihan yang aman sebelum pembuahan terjadi.",
      },
      {
        id: "pd-4",
        category: "Reservasi",
        question: "Bagaimana cara mendaftar PrimeCare MCU atau konsultasi dr. Al Imroatus Sholihah, Sp.PD?",
        answer:
          "Pasien dapat melakukan reservasi langsung melalui tombol Daftar Online atau menghubungi WhatsApp Admission (+62 811-3650-101) minimal satu hari sebelumnya untuk pengaturan jam puasa laboratorium dan jadwal konsultasi.",
      },
    ],
    references: [
      {
        organization: "American Diabetes Association (ADA)",
        title: "Standards of Care in Diabetes (Cardiorenal Risk Reduction & Glycemic Management)",
        year: "2025/2026",
      },
      {
        organization: "European Society of Cardiology (ESC)",
        title: "2024 ESC Guidelines for the Management of Elevated Blood Pressure and Hypertension",
        year: "2024",
      },
      {
        organization: "Perkumpulan Endokrinologi Indonesia (PERKENI)",
        title: "Pedoman Diagnosis dan Penatalaksanaan Hiperglikemia dalam Kehamilan",
        year: "2021 (acuan nasional terkini)",
      },
    ],
    educationalNotice:
      "Seluruh uraian medis di halaman ini bersifat informatif dan edukatif, bukan pengganti konsultasi, diagnosis, atau penyesuaian dosis obat oleh dokter spesialis penyakit dalam. Untuk nyeri dada akut atau kegawatan medis, segera menuju IGD 24 Jam di 0354-691016.",
  },

  "konseling-laktasi": {
    key: "konseling-laktasi",
    eyebrow: "Pendampingan Menyusui Berbasis Bukti & Gizi Maternal",
    title: "Klinik Konseling Laktasi Privat, Manajemen ASI Perah, dan Dapur Sehat Jawa",
    answerFirstSummary:
      "Klinik Konseling Laktasi RSIA Melinda DHAI Kediri adalah layanan pendampingan menyusui privat berbasis standar WHO, UNICEF, dan ABM Protocol Nomor 36 untuk evaluasi pelekatan, perbaikan posisi menyusui, tata laksana payudara bengkak dan mastitis, serta panduan penyimpanan ASI perah (ASIP) bagi ibu bekerja.",
    reviewedBy: "Andreanti Dewi Anggraeni, S.E., M.M. & Tim Klinis RSIA Melinda",
    lastReviewedIso: "2026-12-03",
    overviewParagraphs: [
      "Keberhasilan menyusui jarang terjadi secara kebetulan; proses ini membutuhkan informasi yang tepat sejak kehamilan, pelekatan yang benar sejak jam pertama setelah lahir, serta pendampingan empatik saat ibu menghadapi kendala di rumah. Klinik Konseling Laktasi RSIA Melinda DHAI Kediri mendampingi ibu dan pasangan secara privat bersama konselor laktasi Andreanti Dewi Anggraeni, S.E., M.M., bersinergi dengan bidan kamar bersalin, dokter spesialis anak, dan Instalasi Gizi rumah sakit.",
      "Seluruh edukasi dan tata laksana menyusui kami mengacu pada Sepuluh Langkah Menuju Keberhasilan Menyusui (Ten Steps to Successful Breastfeeding) dari WHO dan UNICEF serta rekomendasi ASI Eksklusif 6 bulan dari IDAI. Untuk penanganan keluhan payudara bengkak, saluran tersumbat, hingga spektrum mastitis, pendekatan kami menerapkan pembaruan Academy of Breastfeeding Medicine (ABM) Clinical Protocol #36 yang berfokus pada meredakan peradangan secara lembut, bukan pemijatan keras yang justru berisiko mencederai jaringan payudara.",
      "Pemulihan stamina ibu selama masa rawat inap turut diperkuat melalui Dapur Sehat Jawa, program Instalasi Gizi RSIA Melinda DHAI Kediri yang menyajikan hidangan bercita rasa tradisional Jawa yang telah dimodifikasi mengikuti kaidah gizi rumah sakit (terukur dalam garam, gula, lemak, serta kecukupan protein dan cairan bagi ibu menyusui).",
    ],
    clinicalPillarsEyebrow: "Pendampingan Laktasi & Nutrisi",
    clinicalPillarsTitle: "Empat Pilar Dukungan Menyusui dan Pemulihan Ibu",
    clinicalPillars: [
      {
        code: "01",
        phase: "Persiapan Antenatal (Trimester 3)",
        title: "Edukasi Menyusui Sebelum Hari Persalinan",
        summary:
          "Konseling sejak usia kehamilan 28 hingga 36 minggu membantu ibu dan ayah memahami fisiologi kolostrum serta mengenali tanda kecukupan ASI sejak hari pertama.",
        points: [
          "Pemahaman mekanisme produksi kolostrum hari ke-1 sampai ke-3 yang volumenya memang kecil tetapi padat zat kekebalan tubuh sesuai ukuran lambung bayi baru lahir.",
          "Persiapan Inisiasi Menyusu Dini (IMD) dalam 1 jam pertama setelah lahir dan manfaat rawat gabung 24 jam.",
          "Edukasi peran ayah dan keluarga inti dalam mendukung kenyamanan psikologis ibu menyusui.",
          "Pengenalan tanda lapar awal bayi dan prinsip menyusui responsif (on demand) tanpa jadwal kaku.",
        ],
      },
      {
        code: "02",
        phase: "Evaluasi Pelekatan & Kendala Dini",
        title: "Perbaikan Posisi, Pelekatan & Penanganan Nyeri Puting",
        summary:
          "Mayoritas keluhan puting lecet, bayi rewel saat menyusu, dan persepsi ASI kurang berakar pada posisi tubuh serta kedalaman pelekatan mulut bayi pada areola.",
        points: [
          "Observasi langsung sesi menyusui untuk memperbaiki posisi tubuh ibu-bayi (cradle, cross-cradle, football hold, maupun berbaring miring pascaoperasi sesar).",
          "Evaluasi hisapan efektif, bunyi menelan, produksi buang air kecil dan buang air besar bayi, serta kurva berat badan bersama dokter spesialis anak.",
          "Pendampingan kasus bayi bingung puting, transisi kembali ke payudara (relaktasi), dan manajemen menyusui bayi prematur atau kembar.",
          "Pencegahan penggunaan dot atau empeng pada fase awal menyusui sesuai standar WHO dan UNICEF.",
        ],
      },
      {
        code: "03",
        phase: "Manajemen Spektrum Mastitis (ABM #36)",
        title: "Penanganan Payudara Bengkak & Saluran Tersumbat yang Aman",
        summary:
          "Pembaruan ABM Clinical Protocol #36 menegaskan bahwa sumbatan saluran ASI dan mastitis diawali proses peradangan serta pembengkakan jaringan, sehingga pendekatannya harus lembut dan berbasis bukti.",
        points: [
          "Melanjutkan menyusui secara responsif (on demand) dengan pelekatan benar tanpa memaksakan pengosongan berlebihan dengan pompa elektrik.",
          "Kompres dingin (ice pack terbalut kain) setelah menyusui untuk meredakan bengkak dan nyeri jaringan, disertai obat antiinflamasi (OAINS) sesuai anjuran dokter bila diperlukan.",
          "Menghindari pijat payudara yang terlalu keras atau dalam karena dapat memperburuk pembengkakan dan merusak jaringan parenkim.",
          "Rujukan evaluasi dokter segera apabila muncul demam tinggi, menggigil, kemerahan meluas, atau gejala sistemik yang memerlukan pertimbangan antibiotik medis.",
        ],
      },
      {
        code: "04",
        phase: "Ibu Bekerja & Dapur Sehat Jawa",
        title: "Manajemen ASI Perah (ASIP) & Gizi Seimbang Ibu Menyusui",
        summary:
          "Ibu yang kembali bekerja tetap dapat memenuhi target ASI eksklusif 6 bulan hingga 2 tahun dengan manajemen perah, penyimpanan higienis, dan dukungan nutrisi seimbang.",
        points: [
          "Penyusunan jadwal memerah yang realistis tanpa memicu hiperlaktasi serta teknik perah tangan yang nyaman.",
          "Panduan penyimpanan, pelabelan tanggal, sistem First In First Out (FIFO), dan cara menghangatkan ASIP secara aman tanpa microwave.",
          "Dukungan menu rawat inap Dapur Sehat Jawa yang menggabungkan kehangatan rasa kuliner tradisional Jawa dengan standar diet klinis rumah sakit.",
          "Panduan kecukupan cairan dan komposisi makanan harian ibu menyusui di rumah yang praktis berbahan pangan lokal.",
        ],
      },
    ],
    referenceTable: {
      eyebrow: "Panduan ASIP Berbasis ABM & CDC",
      title: "Standar Suhu dan Batas Waktu Penyimpanan ASI Perah (Bayi Cukup Bulan Sehat)",
      caption:
        "Mengacu pada Academy of Breastfeeding Medicine (ABM) dan CDC Human Milk Storage Guidelines. Untuk bayi prematur atau dirawat di NICU, ikuti aturan penyimpanan ketat dari dokter anak dan perawat NICU.",
      headers: ["Lokasi Penyimpanan", "Kisaran Suhu", "Batas Waktu Aman", "Catatan Penanganan"],
      rows: [
        [
          "Suhu Ruangan",
          "<= 25 derajat C",
          "Hingga 4 jam",
          "Simpan dalam wadah bersih tertutup rapat dan jauhkan dari paparan panas langsung.",
        ],
        [
          "Cooler Bag + Ice Pack",
          "Sekitar 4 hingga 15 derajat C",
          "Hingga 24 jam",
          "Pastikan ice pack menempel pada wadah ASI dan minimalkan membuka tas selama perjalanan.",
        ],
        [
          "Kulkas (Chiller)",
          "<= 4 derajat C",
          "Hingga 4 hari",
          "Letakkan di bagian rak dalam (bukan pintu kulkas) agar suhu tetap stabil.",
        ],
        [
          "Freezer Kulkas 2 Pintu",
          "<= -18 derajat C",
          "3 hingga 6 bulan (optimal)",
          "Sisakan ruang 2 cm di bagian atas botol atau kantong karena volume ASI mengembang saat beku.",
        ],
        [
          "ASI Sudah Dicairkan / Diminum",
          "Suhu ruangan (sisa minum)",
          "Habiskan dalam 2 jam",
          "Cairkan di chiller semalaman atau rendam air hangat; dilarang memanaskan di microwave dan dilarang membekukan ulang.",
        ],
      ],
    },
    whenToConsultTitle: "Kapan Menjadwalkan Konseling Laktasi & Tanda Perlu Evaluasi Dokter",
    routineIndications: [
      "Ibu hamil trimester ketiga (28 hingga 36 minggu) yang ingin mempersiapkan keterampilan menyusui sebelum melahirkan.",
      "Ibu pascapersalinan yang mengalami nyeri puting menetap, puting lecet, kesulitan pelekatan, atau ragu apakah asupan ASI bayi sudah mencukupi.",
      "Ibu yang berencana kembali bekerja dalam 4 hingga 6 minggu ke depan dan membutuhkan strategi manajemen stok ASIP yang tenang.",
    ],
    urgentRedFlags: [
      "Payudara memerah panas disertai benjolan keras nyeri, demam tinggi (>=38,5 derajat C), atau menggigil yang tidak membaik dalam 24 jam.",
      "Bayi baru lahir tampak sangat mengantuk sulit dibangunkan untuk menyusu, popok basah kurang dari 6 kali per hari setelah hari ke-5, atau berat badan turun melebihi batas wajar.",
      "Muncul tanda dehidrasi atau bayi kuning yang meluas; segera periksakan ke dokter spesialis anak atau IGD 24 Jam (0354-691016).",
    ],
    preparationTitle: "Persiapan Sebelum Sesi Konseling Laktasi",
    preparationSteps: [
      "Jadwalkan sesi konseling privat sesuai perjanjian (By Appointment) bersama konselor laktasi melalui WhatsApp Admission (+62 811-3650-101).",
      "Datang bersama bayi menjelang jam menyusu berikutnya agar konselor dapat mengamati proses pelekatan dan pola hisapan secara langsung.",
      "Ajak suami atau pendamping utama di rumah agar dukungan posisi menyusui dan manajemen ASIP dapat diterapkan bersama.",
      "Bawa catatan frekuensi menyusu, jumlah popok basah harian bayi, Buku KIA, serta pompa ASI apabila ingin berkonsultasi mengenai ukuran corong yang pas.",
    ],
    faqs: [
      {
        id: "laktasi-1",
        category: "Hari Pertama",
        question: "Apakah wajar jika ASI belum keluar deras pada hari pertama setelah melahirkan?",
        answer:
          "Sangat wajar. Pada 24 hingga 72 jam pertama, payudara memproduksi kolostrum dalam jumlah tetes yang pekat dan kaya antibodi, sesuai dengan kapasitas lambung bayi baru lahir yang masih sangat kecil. Menyusui sering dengan pelekatan yang tepat adalah rangsangan terbaik agar volume ASI meningkat bertahap pada hari ke-3 hingga ke-5.",
      },
      {
        id: "laktasi-2",
        category: "Payudara Bengkak",
        question: "Bolehkah payudara yang bengkak atau tersumbat dipijat kuat agar benjolannya pecah?",
        answer:
          "Tidak dianjurkan. Berdasarkan ABM Clinical Protocol #36, pijatan yang terlalu keras justru merusak jaringan payudara dan memperparah pembengkakan saluran ASI. Langkah yang dianjurkan meliputi tetap menyusui secara responsif, kompres dingin setelah menyusui, istirahat cukup, serta konsultasi medis bila muncul demam.",
      },
      {
        id: "laktasi-3",
        category: "ASIP Ibu Bekerja",
        question: "Bagaimana cara menghangatkan ASI perah tanpa merusak kandungan gizinya?",
        answer:
          "Pindahkan ASIP beku ke rak chiller kulkas semalaman agar mencair perlahan, lalu rendam botol di dalam mangkuk berisi air hangat (bukan air mendidih) hingga mencapai suhu tubuh. Hindari penggunaan microwave karena panas yang tidak merata dapat merusak komponen imun ASI dan berisiko melukai mulut bayi.",
      },
      {
        id: "laktasi-4",
        category: "Dapur Sehat Jawa",
        question: "Apakah menu Dapur Sehat Jawa dapat disesuaikan jika ibu memiliki alergi atau diet khusus?",
        answer:
          "Ya. Instalasi Gizi RSIA Melinda DHAI Kediri menyesuaikan menu tradisional Jawa selama rawat inap berdasarkan kondisi medis, riwayat alergi makanan, dan anjuran diet dokter (seperti diet rendah garam atau pengaturan gula darah bagi ibu dengan diabetes gestasional).",
      },
    ],
    references: [
      {
        organization: "World Health Organization (WHO) & UNICEF",
        title: "Protecting, Promoting and Supporting Breastfeeding in Facilities Providing Maternity and Newborn Services (Ten Steps to Successful Breastfeeding)",
        year: "2018–2024",
      },
      {
        organization: "Academy of Breastfeeding Medicine (ABM)",
        title: "ABM Clinical Protocol #36: The Mastitis Spectrum, Revised 2022",
        year: "2022",
      },
      {
        organization: "Centers for Disease Control and Prevention (CDC) & ABM",
        title: "Proper Storage and Preparation of Breast Milk (Human Milk Storage Guidelines)",
        year: "2024",
      },
      {
        organization: "Ikatan Dokter Anak Indonesia (IDAI)",
        title: "Rekomendasi Praktik Pemberian Makan Berbasis Bukti pada Bayi dan Batita di Indonesia (ASI Eksklusif 6 Bulan & MPASI)",
        year: "2023/2024",
      },
    ],
    educationalNotice:
      "Informasi laktasi dan nutrisi pada halaman ini bersifat edukatif untuk mendampingi keluarga. Keluhan mastitis dengan demam tinggi atau tanda kurang asupan pada bayi tetap memerlukan pemeriksaan langsung oleh dokter di RSIA Melinda DHAI Kediri atau IGD 24 Jam (0354-691016).",
  },

  "hay-melinda-antar-obat": {
    key: "hay-melinda-antar-obat",
    eyebrow: "Layanan Farmasi Klinik & Pengantaran Obat",
    title: "Standar Keamanan Resep dan Pengantaran Obat Hay Melinda",
    answerFirstSummary:
      "Hay Melinda adalah layanan pengantaran obat resep Instalasi Farmasi RSIA Melinda DHAI Kediri langsung ke alamat pasien di Kota dan Kabupaten Kediri. Setiap resep melewati pengkajian administratif, farmasetis, dan klinis oleh apoteker sesuai Permenkes No. 72/2016, dikemas tersegel rapi dengan etiket lengkap serta Pelayanan Informasi Obat (PIO) via WhatsApp resmi.",
    reviewedBy: "dr. Ferdi Iskandar, S.H., M.Kn & Tim Farmasi Klinik RSIA Melinda",
    lastReviewedIso: "2026-12-06",
    overviewParagraphs: [
      "Setelah selesai berkonsultasi di poliklinik, ibu hamil, ibu pascapersalinan, maupun anak yang sedang kurang sehat sering kali membutuhkan waktu istirahat segera tanpa harus menunggu antrean racikan obat di apotek. Melalui Hay Melinda, Instalasi Farmasi RSIA Melinda DHAI Kediri menyiapkan resep dokter dan mengantarkannya langsung ke alamat pasien di area jangkauan Kota serta Kabupaten Kediri.",
      "Seluruh rangkaian pelayanan resep tetap mengikuti Permenkes No. 72 Tahun 2016 tentang Standar Pelayanan Kefarmasian di Rumah Sakit. Sebelum paket disegel, apoteker melakukan pengkajian resep administratif, farmasetis, dan klinis guna memeriksa kesesuaian dosis, aturan pakai, duplikasi terapi, serta potensi interaksi atau alergi obat.",
      "Setiap obat dikemas rapi dalam wadah tersegel bersama etiket lengkap dan informasi batas waktu pemakaian setelah kemasan dibuka (beyond-use date). Pasien maupun keluarga tetap memperoleh layanan Pelayanan Informasi Obat (PIO) secara langsung dari apoteker melalui WhatsApp resmi rumah sakit kapan pun muncul pertanyaan mengenai jadwal minum obat atau cara penyimpanannya.",
    ],
    clinicalPillarsEyebrow: "Alur Farmasi Terstandar",
    clinicalPillarsTitle: "Empat Tahap Pelayanan Antar Obat Hay Melinda",
    clinicalPillars: [
      {
        code: "01",
        phase: "Pendaftaran di Kasir & Farmasi",
        title: "Pengajuan Layanan Tanpa Antre Lama",
        summary:
          "Begitu pemeriksaan dokter selesai, pasien dapat langsung meminta pengiriman Hay Melinda di loket kasir atau farmasi lalu segera pulang beristirahat.",
        points: [
          "Petugas mencatat alamat lengkap, patokan lokasi, nama penerima, dan nomor WhatsApp aktif yang mudah dihubungi kurir.",
          "Apoteker mengonfirmasi kesesuaian resep, status penjaminan (Umum, BPJS Kesehatan, atau Asuransi), serta informasi tarif pengantaran sesuai jarak area.",
          "Pasien dengan resep obat darurat yang harus segera diminum di tempat tetap diprioritaskan pada penyerahan langsung di ruang tunggu.",
          "Tersedia pilihan pengantaran untuk obat rawat jalan, obat pulang rawat inap pascapersalinan, maupun obat kontrol rutin.",
        ],
      },
      {
        code: "02",
        phase: "Telaah Resep & Penyiapan",
        title: "Verifikasi Ganda oleh Apoteker RSIA Melinda",
        summary:
          "Ketepatan jenis obat dan dosis menjadi prioritas utama, terutama pada resep racikan puyer anak serta obat ibu hamil dan menyusui.",
        points: [
          "Pengkajian resep mencakup kecocokan nama pasien, usia, berat badan anak, indikasi klinis, dan riwayat alergi obat yang tercatat di rekam medis.",
          "Racikan puyer anak dan rekonstitusi sirup kering dilakukan di ruang peracikan bersih sesuai standar kefarmasian rumah sakit.",
          "Pengecekan ganda dilakukan oleh dua petugas berbeda sebelum obat dimasukkan ke dalam kantong pengiriman.",
          "Etiket dicetak jelas dengan nama pasien, dosis, frekuensi minum (sebelum atau sesudah makan), serta keterangan penyimpanan khusus.",
        ],
      },
      {
        code: "03",
        phase: "Pengemasan & Pengantaran",
        title: "Kemasan Tersegel dan Perlindungan Stabilitas Obat",
        summary:
          "Obat dikemas agar tetap utuh, kering, terlindung dari panas berlebih, dan terjaga kerahasiaan identitas pasien selama perjalanan.",
        points: [
          "Paket ditutup segel pengaman untuk memastikan kemasan tidak terbuka selama proses pengantaran oleh kurir.",
          "Botol sirup kaca dan sediaan cair dilapisi pelindung benturan agar tidak bocor atau pecah di jalan.",
          "Sediaan yang memerlukan pengendalian suhu khusus dikirim menggunakan kemasan terisolasi sesuai sifat stabilitas produk.",
          "Kurir menghubungi penerima sebelum tiba dan menyerahkan paket secara langsung kepada pasien atau anggota keluarga yang ditunjuk.",
        ],
      },
      {
        code: "04",
        phase: "Pelayanan Informasi Obat (PIO)",
        title: "Pendampingan Apoteker Melalui WhatsApp",
        summary:
          "Penyerahan obat di rumah tetap disertai penjelasan lengkap agar terapi berjalan efektif dan risiko kesalahan pemakaian dapat dicegah.",
        points: [
          "Pasien dapat menanyakan cara melarutkan sirup kering, jadwal minum antibiotik hingga tuntas, atau aturan jeda antarobat melalui WhatsApp farmasi.",
          "Apoteker menjelaskan cara penyimpanan yang benar di rumah, termasuk obat yang cukup disimpan di suhu ruang kering dan obat yang wajib masuk lemari pendingin.",
          "Tersedia edukasi khusus bagi ibu menyusui dan ibu hamil mengenai keamanan obat yang diresepkan dokter.",
          "Keluarga diingatkan untuk segera melapor jika muncul keluhan tidak biasa setelah mengonsumsi obat.",
        ],
      },
    ],
    referenceTable: {
      eyebrow: "Panduan Stabilitas & Penggunaan Obat",
      title: "Ringkasan Penanganan Sediaan Obat pada Layanan Hay Melinda",
      caption:
        "Mengacu pada Permenkes No. 72/2016 dan prinsip stabilitas sediaan farmasi. Ikuti selalu petunjuk etiket khusus yang tertera pada masing-masing kemasan obat.",
      headers: ["Jenis Sediaan", "Pengemasan & Pengantaran", "Panduan Simpan & Pakai di Rumah"],
      rows: [
        [
          "Tablet & Kapsul Oral",
          "Kemasan blister atau strip utuh di dalam kantong tersegel kedap lembap.",
          "Simpan di tempat kering bersuhu ruang (< 25 derajat Celsius), jauh dari sinar matahari langsung dan jangkauan anak.",
        ],
        [
          "Sirup Kering (Antibiotik Anak)",
          "Dikirim dalam botol bersegel beserta sendok atau spuit takar sesuai dosis dokter.",
          "Setelah dicampur air matang sesuai tanda batas, kocok sebelum diminum dan perhatikan batas pakai 7 hingga 14 hari sesuai etiket.",
        ],
        [
          "Puyer Racikan Anak",
          "Dikemas dalam kertas perkamen atau klip higienis sesuai jumlah dosis yang diresepkan.",
          "Simpan di wadah tertutup rapat dan kering; habiskan sesuai lama terapi dan jangan gunakan kembali untuk sakit berbeda.",
        ],
        [
          "Sediaan Suhu Dingin (Insulin / Supositoria)",
          "Menggunakan kantong berinsulasi suhu dingin dengan penanda khusus dari apoteker.",
          "Segera pindahkan ke rak pintu kulkas bersuhu 2 hingga 8 derajat Celsius (bukan freezer) begitu paket diterima.",
        ],
        [
          "Vitamin & Suplemen Ibu Hamil / Nifas",
          "Dipisahkan etiketnya dari obat keluhan akut agar jadwal konsumsi tidak tertukar.",
          "Beri jeda konsumsi zat besi dan kalsium sesuai arahan dokter atau apoteker agar penyerapan berlangsung optimal.",
        ],
      ],
    },
    whenToConsultTitle: "Panduan Pemesanan, Kewaspadaan Efek Obat, dan Penerimaan Paket",
    routineEyebrow: "Kapan Memilih Hay Melinda",
    routineHeading: "Situasi yang Tepat Memakai Layanan Antar Obat",
    routineIndications: [
      "Ibu hamil, ibu pascapersalinan, atau orang tua yang membawa bayi dan anak sakit agar dapat segera pulang beristirahat.",
      "Resep racikan puyer anak atau obat poli spesialis dengan jumlah item cukup banyak yang membutuhkan waktu penyiapan.",
      "Pengiriman obat pulang rawat inap ketika keluarga masih mengurus kepulangan ibu dan bayi dari kamar perawatan.",
      "Kontrol rutin penyakit dalam (diabetes, hipertensi, tiroid) yang memerlukan ketepatan verifikasi obat berulang.",
    ],
    urgentEyebrow: "Kewaspadaan Keamanan Obat",
    urgentHeading: "Tanda Reaksi Obat (Segera ke IGD 24 Jam)",
    urgentRedFlags: [
      "Muncul ruam merah meluas, gatal hebat, biduran, atau bengkak pada bibir, kelopak mata, dan wajah setelah minum obat.",
      "Sesak napas, suara mengi, tenggorokan terasa tercekik, atau pusing berat seperti hendak pingsan.",
      "Muntah terus-menerus, diare berat disertai lemas, atau demam anak tidak turun meski sudah mendapat penurun panas sesuai dosis.",
      "Dugaan salah minum dosis berlebih pada anak atau tertelan obat bukan peruntukannya: bawa kemasan obat ke IGD 24 Jam.",
    ],
    preparationEyebrow: "Langkah Pemesanan",
    preparationTitle: "Cara Menggunakan Layanan Hay Melinda",
    preparationSteps: [
      "Sampaikan kepada petugas kasir atau loket Instalasi Farmasi bahwa obat resep akan dikirim melalui Hay Melinda.",
      "Verifikasi alamat pengiriman, patokan rumah, nama penerima, dan nomor WhatsApp aktif bersama petugas.",
      "Konfirmasi riwayat alergi obat serta kondisi kehamilan atau menyusui agar tercatat pada telaah apoteker.",
      "Periksa keutuhan segel, nama pasien pada etiket, dan kelengkapan jumlah obat saat paket diterima di rumah.",
      "Hubungi WhatsApp resmi RSIA Melinda apabila membutuhkan penjelasan tambahan cara pakai obat dari apoteker.",
    ],
    faqs: [
      {
        id: "hm-1",
        category: "Area & Biaya",
        question: "Wilayah mana saja yang dijangkau layanan antar obat Hay Melinda?",
        answer:
          "Hay Melinda melayani pengantaran untuk wilayah Kota Kediri dan area jangkauan Kabupaten Kediri. Karena jarak dan waktu tempuh tiap kecamatan berbeda, petugas farmasi atau Admission akan mengonfirmasi ketersediaan kurir, perkiraan waktu tiba, serta rincian biaya pengantaran sebelum pesanan diproses.",
      },
      {
        id: "hm-2",
        category: "Keamanan Resep",
        question: "Apakah semua jenis obat resep dapat diantar melalui Hay Melinda?",
        answer:
          "Sebagian besar obat rawat jalan, racikan anak, dan obat pulang rawat inap dapat diantar melalui Hay Melinda. Namun, untuk obat golongan tertentu yang menurut regulasi memerlukan penyerahan langsung atau pemantauan ketat di rumah sakit, apoteker akan memberi tahu pasien sejak awal di loket farmasi.",
      },
      {
        id: "hm-3",
        category: "Edukasi Obat",
        question: "Bagaimana jika saya masih bingung cara minum atau takaran obat setelah sampai di rumah?",
        answer:
          "Setiap obat sudah dilengkapi etiket aturan pakai tertulis yang jelas. Jika masih ada keraguan mengenai takaran mililiter sirup, jeda antarobat, atau cara penyimpanan, keluarga dapat langsung mengirim foto etiket ke WhatsApp resmi RSIA Melinda untuk mendapatkan penjelasan Pelayanan Informasi Obat (PIO) dari apoteker.",
      },
      {
        id: "hm-4",
        category: "Penerimaan Paket",
        question: "Apakah paket Hay Melinda boleh diterima oleh anggota keluarga lain di rumah?",
        answer:
          "Boleh, selama nama penerima cadangan dan nomor telepon aktif sudah diinformasikan saat pendaftaran layanan di farmasi. Saat paket tiba, penerima diminta mencocokkan nama pasien di kemasan dan memastikan segel dalam keadaan utuh.",
      },
      {
        id: "hm-5",
        category: "Penjaminan",
        question: "Apakah pasien BPJS Kesehatan dan asuransi AdMedika bisa memakai Hay Melinda?",
        answer:
          "Pasien umum, peserta BPJS Kesehatan, maupun pemegang asuransi rekanan dapat menanyakan penggunaan layanan antar obat ini di loket farmasi setelah verifikasi resep selesai. Ketentuan biaya pengiriman mengikuti kebijakan layanan pengantaran yang berlaku dan akan disampaikan secara transparan oleh petugas.",
      },
    ],
    referencesEyebrow: "Acuan Standar Pelayanan Kefarmasian",
    references: [
      {
        organization: "Kementerian Kesehatan RI",
        title: "Peraturan Menteri Kesehatan No. 72 Tahun 2016 tentang Standar Pelayanan Kefarmasian di Rumah Sakit",
        year: "2016",
      },
      {
        organization: "Badan Pengawas Obat dan Makanan (BPOM RI)",
        title: "Pedoman Teknis Pengelolaan, Penyimpanan, dan Distribusi Obat yang Baik bagi Fasilitas Pelayanan Kefarmasian",
        year: "2020/2024",
      },
      {
        organization: "Kementerian Kesehatan RI",
        title: "Pedoman Pelayanan Informasi Obat (PIO) dan Konseling Kefarmasian di Rumah Sakit",
        year: "2019",
      },
    ],
    educationalNotice:
      "Informasi layanan Hay Melinda pada halaman ini bersifat edukatif dan tidak menggantikan instruksi dokter maupun konsultasi langsung dengan apoteker. Apabila muncul reaksi alergi obat atau keluhan gawat darurat, segera hubungi IGD 24 Jam RSIA Melinda DHAI Kediri di 0354-691016.",
  },

  "baby-newborn-photography": {
    key: "baby-newborn-photography",
    eyebrow: "Dokumentasi Neonatal Aman di Lingkungan Rumah Sakit",
    title: "Standar Kebersihan, Kenyamanan, dan Keamanan Foto Bayi Baru Lahir",
    answerFirstSummary:
      "Layanan Foto Bayi Baru Lahir di RSIA Melinda DHAI Kediri mendokumentasikan bayi usia ideal 5 hingga 14 hari langsung di ruang hangat rumah sakit tanpa perlu membawa bayi keluar menuju studio umum. Seluruh kain bedong dan properti dicuci steril sesuai prinsip PPI, pencahayaan lembut tanpa kilatan tajam, dan sesi mengikuti ritme menyusui bayi.",
    reviewedBy: "dr. Hidayati Utami Dewi, Sp.A & Tim Perinatologi RSIA Melinda",
    lastReviewedIso: "2026-12-06",
    overviewParagraphs: [
      "Hari-hari pertama setelah kelahiran berlalu sangat cepat, sementara orang tua baru sering kali masih ragu membawa bayi berusia kurang dari dua minggu keluar rumah menuju studio foto umum. Layanan Foto Bayi Baru Lahir di RSIA Melinda DHAI Kediri dirancang agar keluarga dapat mengabadikan momen tersebut langsung di dalam lingkungan rumah sakit yang terkendali kebersihannya.",
      "Rentang usia 5 hingga 14 hari menjadi waktu paling ideal untuk pemotretan neonatal. Pada fase ini, bayi baru lahir cenderung lebih sering tidur pulas, refleks kejut masih lembut, dan tubuh bayi mudah diposisikan secara alami tanpa merasa terganggu. Sesi bahkan dapat dikoordinasikan saat ibu masih menjalani perawatan pascapersalinan ataupun dijadwalkan kembali bersama kunjungan kontrol bayi pertama.",
      "Keselamatan dan kenyamanan bayi selalu ditempatkan di atas estetika foto. Seluruh kain bedong, selimut, dan properti dicuci memakai detergen khusus kulit bayi yang lembut lalu disterilkan sebelum dipakai, suhu ruangan dijaga hangat agar bayi tidak kedinginan, dan setiap jeda menyusui atau mengganti popok diberi waktu selonggar mungkin mengikuti ritme bayi.",
    ],
    clinicalPillarsEyebrow: "Standar Ramah Bayi",
    clinicalPillarsTitle: "Empat Pilar Keamanan Foto Bayi Baru Lahir di RSIA Melinda",
    clinicalPillars: [
      {
        code: "01",
        phase: "Pencegahan Infeksi (PPI)",
        title: "Higiene Properti dan Ruang Terkendali",
        summary:
          "Bayi baru lahir memiliki daya tahan tubuh yang masih berkembang sehingga kebersihan lingkungan, kain, dan tangan petugas menjadi syarat mutlak.",
        points: [
          "Seluruh kain bedong, alas foto, topi rajut, dan properti dicuci dengan detergen lembut bebas pewangi keras lalu disterilkan di antara setiap sesi.",
          "Petugas melakukan kebersihan tangan standar rumah sakit sebelum menyentuh perlengkapan maupun membantu menata posisi bayi.",
          "Ruang sesi dibatasi hanya untuk orang tua, bayi, dan tim fotografer agar paparan keramaian tetap minimal.",
          "Peralatan pencahayaan memakai cahaya lembut tanpa kilatan tajam langsung ke mata bayi.",
        ],
      },
      {
        code: "02",
        phase: "Termoregulasi & Pose Fisiologis",
        title: "Ruangan Hangat dan Posisi Alami Tanpa Paksaan",
        summary:
          "Bayi baru lahir mudah kehilangan panas tubuh apabila terlalu lama berada di ruangan dingin, sehingga kestabilan suhu dan kenyamanan sendi selalu dijaga.",
        points: [
          "Suhu ruang pemotretan diatur hangat dan bebas embusan angin pendingin langsung ke tubuh bayi.",
          "Pose bayi mengikuti lekuk fisiologis alami (seperti posisi tidur telentang, dibedong hangat, atau dalam pelukan orang tua) tanpa menopang kepala atau leher secara berisiko.",
          "Tidak menggunakan pose ekstrem yang memaksa sendi atau menghalangi jalan napas bayi.",
          "Orang tua dapat mendampingi tepat di sisi bayi sepanjang sesi berlangsung.",
        ],
      },
      {
        code: "03",
        phase: "Ritme Bayi & Jeda Menyusui",
        title: "Alur Santai Mengikuti Waktu Tidur Bayi",
        summary:
          "Sesi tidak diburu waktu kaku; jadwal disusun menyesuaikan pola menyusu, tidur, dan kenyamanan bayi baru lahir.",
        points: [
          "Tersedia jeda menyusui, menyendawakan bayi, dan mengganti popok kapan pun bayi mulai gelisah atau lapar.",
          "Durasi rata-rata 60 hingga 90 menit sudah memperhitungkan waktu penenangan bayi secara perlahan.",
          "Untuk ibu pascaoperasi SC ERACS, posisi duduk saat sesi Family Bonding diatur agar tetap nyaman bagi luka operasi.",
          "Apabila pada hari sesi bayi sedang rewel berat atau kurang fit, penjadwalan ulang dapat dibahas bersama tim Admission.",
        ],
      },
      {
        code: "04",
        phase: "Tiga Pilihan Konsep & Hasil Digital",
        title: "Classic Pure, Themed Sets, dan Family Bonding",
        summary:
          "Keluarga bebas memilih gaya dokumentasi yang paling sesuai selera dengan hasil penyuntingan warna natural yang tak lekang waktu.",
        points: [
          "Classic Pure: latar bersih minimalis berwarna netral yang menonjolkan ekspresi alami wajah, jari, dan detail mungil bayi.",
          "Themed Sets: pilihan properti lembut bernuansa hangat yang telah melalui proses pencucian dan sterilisasi khusus bayi.",
          "Family Bonding: potret kebersamaan bayi dalam dekapan ibu, ayah, maupun kakak di lingkungan yang tenang.",
          "Seluruh file digital pilihan melalui proses penyuntingan warna kulit lembut alami dan diserahkan dalam resolusi siap cetak.",
        ],
      },
    ],
    referenceTable: {
      eyebrow: "Pilihan Konsep & Panduan Sesi",
      title: "Ringkasan Tema Pemotretan dan Kesiapan Bayi Baru Lahir",
      caption:
        "Jadwal dan ketersediaan slot sesi dikonfirmasi melalui WhatsApp Admission RSIA Melinda DHAI Kediri. Pelaksanaan sesi tetap mengutamakan kondisi klinis bayi yang stabil.",
      headers: ["Aspek / Konsep", "Rentang & Kondisi Ideal", "Fokus Pelaksanaan"],
      rows: [
        [
          "Classic Pure",
          "Usia 5 hingga 14 hari, bayi stabil dan kenyang.",
          "Kain bedong polos bernuansa putih, krem, atau sage lembut dengan fokus detail ekspresi alami bayi.",
        ],
        [
          "Themed Sets",
          "Usia 5 hingga 14 hari saat fase tidur pulas.",
          "Penataan keranjang empuk atau properti tematik steril dengan posisi bayi aman dan ditopang penuh.",
        ],
        [
          "Family Bonding",
          "Saat rawat inap stabil atau kontrol minggu 1 hingga 2.",
          "Potret penuh kehangatan bersama ibu, ayah, dan saudara kandung dengan busana senada yang nyaman.",
        ],
        [
          "Sesi Selama Rawat Inap",
          "Bayi sehat rawat gabung (bukan dalam observasi NICU).",
          "Dikoordinasikan sebelum kepulangan ibu dan bayi setelah dokter anak memastikan kondisi bayi stabil.",
        ],
        [
          "Standar Higiene & Suhu",
          "Wajib diterapkan pada setiap sesi.",
          "Linen dicuci detergen khusus bayi, sterilisasi properti antar-sesi, ruang hangat, dan cahaya non-silau.",
        ],
      ],
    },
    whenToConsultTitle: "Panduan Penjadwalan, Kondisi Penundaan Sesi, dan Persiapan Keluarga",
    routineEyebrow: "Waktu Terbaik Reservasi",
    routineHeading: "Kapan Menjadwalkan Foto Bayi Baru Lahir",
    routineIndications: [
      "Sejak usia kehamilan trimester ketiga agar tim Admission dapat mencatat perkiraan tanggal persalinan (HPL).",
      "Saat ibu sedang menjalani rawat inap persalinan di RSIA Melinda dan ingin mengatur sesi sebelum pulang ke rumah.",
      "Bersamaan dengan jadwal kontrol bayi pertama (usia 5 hingga 14 hari) di Poliklinik Anak agar keluarga tidak perlu bolak-balik.",
      "Ketika keluarga menginginkan sesi foto bayi di ruang yang bersih, hangat, dan berada di lingkungan rumah sakit.",
    ],
    urgentEyebrow: "Batas Keamanan Klinis Bayi",
    urgentHeading: "Kondisi yang Menunda Sesi / Perlu Periksa Dokter",
    urgentRedFlags: [
      "Bayi tampak kuning meluas hingga dada, perut, atau telapak kaki (perlu evaluasi kadar bilirubin oleh dokter anak terlebih dahulu).",
      "Suhu tubuh bayi tidak stabil (demam >= 38 derajat Celsius atau kaki dan tangan teraba sangat dingin < 36,5 derajat Celsius).",
      "Napas bayi tampak cepat, ada tarikan dinding dada, merintih, atau warna bibir tampak kebiruan: segera bawa ke IGD 24 Jam.",
      "Bayi sangat lemas, sulit dibangunkan untuk menyusu, atau tali pusat tampak merah bengkak dan berbau.",
    ],
    preparationEyebrow: "Persiapan Orang Tua",
    preparationTitle: "Checklist Sebelum Sesi Foto Bayi",
    preparationSteps: [
      "Konfirmasi jadwal sesi dan pilihan konsep (Classic Pure, Themed Sets, atau Family Bonding) melalui WhatsApp Admission.",
      "Susui bayi secara cukup sekitar 20 hingga 30 menit sebelum sesi dimulai agar bayi kenyang dan mudah tertidur tenang.",
      "Kenakan baju berkancing depan yang mudah dilepas pada bayi agar bayi tidak terbangun saat berganti kain bedong.",
      "Bawa popok cadangan, tisu basah lembut atau kapas air hangat, serta selimut kesayangan bila dibutuhkan.",
      "Untuk sesi Family Bonding, pilih pakaian ibu dan ayah bernuansa netral lembut (putih, krem, abu muda, atau pastel).",
    ],
    faqs: [
      {
        id: "bnp-1",
        category: "Waktu Sesi",
        question: "Mengapa usia 5 hingga 14 hari paling disarankan untuk foto bayi baru lahir?",
        answer:
          "Pada usia 5 hingga 14 hari, bayi baru lahir masih banyak menghabiskan waktu untuk tidur nyenyak dan masih terbiasa dengan posisi meringkuk lembut seperti di dalam rahim. Setelah usia tiga minggu, bayi biasanya lebih sering terjaga dan lebih sensitif ketika dipindahkan posisinya, meskipun sesi foto santai tetap bisa dilakukan.",
      },
      {
        id: "bnp-2",
        category: "Keamanan & Kebersihan",
        question: "Apakah kain bedong dan properti foto aman untuk kulit sensitif bayi baru lahir?",
        answer:
          "Ya. Seluruh kain, selimut, dan properti yang bersentuhan dengan bayi dicuci memakai detergen khusus bayi tanpa pewangi tajam lalu disterilkan setiap selesai sesi. Petugas juga menerapkan kebersihan tangan sesuai protokol rumah sakit.",
      },
      {
        id: "bnp-3",
        category: "Penjadwalan Rawat Inap",
        question: "Apakah sesi foto bisa dilakukan sebelum ibu dan bayi pulang dari ruang rawat inap?",
        answer:
          "Bisa dikoordinasikan bersama tim Admission dan perawat ruangan selama dokter spesialis anak menyatakan kondisi bayi sehat, stabil, serta tidak sedang memerlukan fototerapi atau observasi ruang NICU.",
      },
      {
        id: "bnp-4",
        category: "Pencahayaan",
        question: "Apakah lampu pemotretan aman untuk mata bayi baru lahir?",
        answer:
          "Pencahayaan yang digunakan adalah cahaya lembut terdifusi yang diarahkan secara tidak langsung sehingga tidak menyilaukan mata bayi. Sesi juga dapat memanfaatkan cahaya alami ruangan yang hangat.",
      },
      {
        id: "bnp-5",
        category: "Jadwal Ulang",
        question: "Bagaimana jika tanggal persalinan maju atau mundur dari perkiraan reservasi awal?",
        answer:
          "Tim Admission RSIA Melinda memahami bahwa hari persalinan tidak selalu tepat pada tanggal HPL. Reservasi yang dibuat sejak trimester ketiga bersifat fleksibel dan tanggal sesi akan disesuaikan kembali begitu bayi lahir dalam kondisi stabil.",
      },
    ],
    referencesEyebrow: "Acuan Keselamatan & Kebersihan Neonatal",
    references: [
      {
        organization: "Kementerian Kesehatan RI",
        title: "Peraturan Menteri Kesehatan No. 27 Tahun 2017 tentang Pedoman Pencegahan dan Pengendalian Infeksi (PPI) di Fasilitas Pelayanan Kesehatan",
        year: "2017",
      },
      {
        organization: "American Academy of Pediatrics (AAP)",
        title: "Safe Sleep and Safe Handling Practices for Newborn Infants",
        year: "2022/2024",
      },
      {
        organization: "World Health Organization (WHO)",
        title: "Thermal Protection of the Newborn: A Practical Guide",
        year: "2023",
      },
    ],
    educationalNotice:
      "Informasi layanan Foto Bayi Baru Lahir pada halaman ini bersifat edukatif mengenai persiapan dan keamanan sesi. Jika bayi menunjukkan tanda demam, kuning meluas, sesak napas, atau malas menyusu, tunda sesi dan segera periksakan ke dokter anak atau IGD 24 Jam RSIA Melinda DHAI Kediri (0354-691016).",
  },

  "dapur-sehat-jawa": {
    key: "dapur-sehat-jawa",
    eyebrow: "Program Gizi Klinik & Kuliner Pemulihan Rawat Inap",
    title: "Dapur Sehat Jawa: Gizi Berbasis Pangan Lokal Sesuai Diet Rumah Sakit",
    answerFirstSummary:
      "Dapur Sehat Jawa adalah program gizi rawat inap Instalasi Gizi RSIA Melinda DHAI Kediri yang memadukan cita rasa masakan tradisional Jawa dengan standar PGRS (Permenkes No. 78/2013) dan AKG (Permenkes No. 28/2019). Menu dirancang untuk memenuhi tambahan sekitar 330 kkal dan 20 gram protein ibu menyusui serta menyesuaikan diet klinis pascaoperasi SC ERACS, diabetes gestasional, dan hipertensi.",
    reviewedBy: "dr. Ferdi Iskandar, S.H., M.Kn & Tim Instalasi Gizi RSIA Melinda",
    lastReviewedIso: "2026-12-06",
    overviewParagraphs: [
      "Makanan rumah sakit kerap dianggap hambar sehingga pasien, terutama ibu setelah melahirkan dan anak yang sedang dirawat, kehilangan nafsu makan justru ketika tubuh membutuhkan asupan energi dan protein tinggi untuk pulih. Dapur Sehat Jawa hadir dari Instalasi Gizi RSIA Melinda DHAI Kediri untuk menjembatani cita rasa masakan tradisional Jawa yang akrab di lidah dengan ketepatan diet klinis modern.",
      "Seluruh siklus menu disusun dan diawasi oleh ahli gizi rumah sakit mengacu pada Permenkes No. 78 Tahun 2013 tentang Pedoman Pelayanan Gizi Rumah Sakit (PGRS) serta Angka Kecukupan Gizi (AKG) Permenkes No. 28 Tahun 2019. Bumbu rempah alami Nusantara dimanfaatkan secara cermat untuk menjaga aroma dan kelezatan tanpa mengandalkan garam, gula, lemak jenuh, atau penyedap sintetis berlebih.",
      "Khusus bagi ibu nifas dan menyusui, menu dirancang untuk membantu mencukupi tambahan sekitar 330 kkal energi, 20 gram protein, serta cairan harian yang diperlukan dalam enam bulan pertama laktasi. Bagi pasien dengan kondisi medis tertentu seperti hipertensi kehamilan, diabetes gestasional, atau pascaoperasi SC ERACS, susunan porsi dan tekstur disesuaikan langsung berdasarkan resep diet dokter dan hasil pengkajian ahli gizi.",
    ],
    clinicalPillarsEyebrow: "Standar Instalasi Gizi RSIA Melinda",
    clinicalPillarsTitle: "Empat Pilar Pelayanan Gizi Dapur Sehat Jawa",
    clinicalPillars: [
      {
        code: "01",
        phase: "Pengkajian & Resep Diet Klinis",
        title: "Menu Personal Sesuai Kondisi Medis Pasien",
        summary:
          "Setiap pasien rawat inap menjalani skrining status gizi dan verifikasi riwayat alergi agar hidangan yang disajikan benar-benar aman sekaligus tepat sasaran.",
        points: [
          "Penyesuaian diet khusus untuk ibu pascapersalinan normal, pascaoperasi SC ERACS (makan bertahap lunak ke biasa), diabetes gestasional, hipertensi/preeklampsia, dan anemia.",
          "Pencatatan ketat riwayat alergi bahan makanan (seperti telur, ikan laut, kacang, atau produk susu) sebelum menu diproduksi.",
          "Pengaturan tekstur khusus bagi pasien anak atau pasien dengan keluhan pencernaan dan mual muntah.",
          "Koordinasi langsung antara dokter penanggung jawab pelayanan (DPJP), perawat ruangan, dan ahli gizi klinik.",
        ],
      },
      {
        code: "02",
        phase: "Modifikasi Kuliner Jawa Sehat",
        title: "Kaya Rempah Alami, Terukur Garam, Gula & Lemak",
        summary:
          "Masakan tradisional Jawa yang hangat diolah ulang menggunakan teknik kukus, rebus, panggang, dan tumis ringan sehingga tetap lezat namun ramah bagi pemulihan.",
        points: [
          "Pemanfaatan rempah segar seperti kunyit, jahe, serai, daun salam, dan kencur untuk meningkatkan selera makan secara alami.",
          "Pembatasan natrium, gula tambahan, dan minyak jenuh mengikuti standar diet rumah sakit tanpa menghilangkan karakter rasa lokal.",
          "Kombinasi sumber protein hewani dan nabati berkualitas (ikan, ayam tanpa kulit, telur, tempe, tahu) guna mempercepat penyembuhan luka jahitan dan jaringan.",
          "Penyajian sayuran lokal kaya serat, folat, dan zat besi serta buah segar untuk mencegah sembelit pascapersalinan.",
        ],
      },
      {
        code: "03",
        phase: "Keamanan Pangan & Suhu Saji",
        title: "Higiene Dapur Rumah Sakit dari Bahan hingga Nampan",
        summary:
          "Pengolahan dan distribusi makanan mengikuti prosedur sanitasi ketat PGRS untuk mencegah kontaminasi silang selama perawatan.",
        points: [
          "Pemilihan bahan pangan segar harian dengan pemisahan penyimpanan bahan mentah dan matang secara teratur.",
          "Penjamah makanan menerapkan standar kebersihan diri, alat masak terpisah, serta pemeriksaan mutu rasa dan porsi sebelum distribusi.",
          "Hidangan disajikan hangat dalam wadah tertutup bersih dengan label identitas pasien dan jenis diet yang jelas.",
          "Pengantaran tepat waktu mengikuti jadwal makan utama dan selingan bergizi untuk menjaga kestabilan energi dan gula darah.",
        ],
      },
      {
        code: "04",
        phase: "Edukasi Pangan Lokal Keluarga",
        title: "Bekal Pola Makan Sehat Setelah Pulang ke Rumah",
        summary:
          "Pengalaman menikmati menu sehat selama rawat inap menjadi contoh nyata bagi keluarga untuk meneruskan pola makan bergizi di rumah.",
        points: [
          "Meluruskan mitos pantangan makanan pascamelahirkan (seperti larangan makan ikan atau telur) yang justru menghambat penyembuhan luka dan produksi ASI.",
          "Memberikan contoh porsi seimbang berbasis bahan pangan yang mudah ditemui di pasar lokal Kediri.",
          "Edukasi pemenuhan cairan harian ibu menyusui (+800 ml per hari pada 6 bulan pertama) serta pilihan camilan sehat.",
          "Tersedia konsultasi gizi lanjutan bagi ibu dengan diabetes gestasional, anemia, atau masalah berat badan anak.",
        ],
      },
    ],
    referenceTable: {
      eyebrow: "Acuan Diet Rawat Inap",
      title: "Penyesuaian Gizi Dapur Sehat Jawa Berdasarkan Kondisi Pasien",
      caption:
        "Mengacu pada Permenkes No. 78/2013 (PGRS) dan Permenkes No. 28/2019 (AKG Indonesia). Komposisi akhir tiap pasien ditetapkan oleh DPJP dan ahli gizi RSIA Melinda.",
      headers: ["Kelompok Pasien", "Fokus Kebutuhan Gizi", "Contoh Modifikasi Menu Lokal"],
      rows: [
        [
          "Ibu Nifas & Menyusui (0 hingga 6 Bulan)",
          "Tambahan +330 kkal energi, +20 g protein, +800 ml cairan, zat besi & kalsium.",
          "Nasi hangat, garang asem ayam tanpa kulit, sayur bening bayam/katuk, tempe bacem rendah gula, buah segar.",
        ],
        [
          "Ibu Pasca-SC ERACS (Pemulihan Dini)",
          "Asupan bertahap lunak ke padat tinggi protein untuk regenerasi jaringan luka.",
          "Bubur atau nasi tim lembut, sup kaldu rempah hangat, pepes ikan/telur kukus, dan camilan tinggi protein mudah cerna.",
        ],
        [
          "Hipertensi Kehamilan & Preeklampsia",
          "Diet rendah natrium terukur, tinggi kalium alami, dan rendah lemak jenuh.",
          "Lauk kukus/panggang bumbu kuning rempah segar tanpa garam berlebih, sayur kuah bening, dan buah potong.",
        ],
        [
          "Diabetes Gestasional & DM Dewasa",
          "Indeks glikemik terkendali, serat tinggi, jadwal makan teratur tanpa gula sederhana.",
          "Karbohidrat kompleks terukur, olahan tahu/tempe dan ikan bumbu woku ringan, sayuran hijau, camilan buah rendah gula.",
        ],
        [
          "Anak Rawat Inap",
          "Cukup energi, protein, dan cairan dalam tekstur lembut yang menggugah selera.",
          "Sup ayam kuah bening wortel, bola daging atau ikan kukus lembut, nasi tim/lunak, dan puding buah rendah gula.",
        ],
      ],
    },
    whenToConsultTitle: "Panduan Koordinasi Gizi Rawat Inap dan Kewaspadaan Medis",
    routineEyebrow: "Layanan Selama Rawat Inap",
    routineHeading: "Hal yang Perlu Disampaikan ke Ahli Gizi & Perawat",
    routineIndications: [
      "Riwayat alergi makanan tertentu (seafood, telur, kacang, susu sapi) atau pantangan diet berbasis keyakinan keluarga.",
      "Kondisi komorbid yang memengaruhi diet, seperti diabetes melitus, diabetes gestasional, hipertensi, gangguan ginjal, atau asam lambung.",
      "Keluhan mual, nafsu makan menurun, atau kesulitan menelan agar tekstur dan porsi makanan dapat disesuaikan.",
      "Kebutuhan edukasi menu laktasi pascapersalinan atau pola makan MPASI sebelum keluarga pulang dari rumah sakit.",
    ],
    urgentEyebrow: "Kewaspadaan Reaksi & Kondisi Gizi",
    urgentHeading: "Tanda yang Wajib Dilaporkan ke Perawat / IGD 24 Jam",
    urgentRedFlags: [
      "Reaksi alergi makanan akut: gatal hebat, bentol kemerahan, bengkak bibir/wajah, atau napas terasa sesak.",
      "Muntah berulang sehingga ibu atau anak sama sekali tidak dapat menerima makanan maupun cairan oral.",
      "Tanda hipoglikemia pada pasien diabetes (keringat dingin, gemetar, pusing hebat, atau tampak bingung).",
      "Pada pasien rawat jalan/pasca-pulang dengan dehidrasi berat (lemas, jarang berkemih, mulut sangat kering): segera ke IGD 24 Jam.",
    ],
    preparationEyebrow: "Koordinasi Rawat Inap",
    preparationTitle: "Cara Memanfaatkan Program Dapur Sehat Jawa",
    preparationSteps: [
      "Program Dapur Sehat Jawa tersedia otomatis bagi pasien rawat inap RSIA Melinda DHAI Kediri sesuai kelas kamar dan resep diet dokter.",
      "Sampaikan informasi alergi makanan, pantangan, atau riwayat diabetes dan hipertensi sejak awal proses admisi rawat inap.",
      "Sebaiknya tidak membawa makanan dari luar yang bertentangan dengan diet klinis pasien tanpa persetujuan perawat atau ahli gizi.",
      "Manfaatkan kunjungan edukasi ahli gizi di kamar perawatan untuk menanyakan ide pengolahan menu sehat di rumah.",
    ],
    faqs: [
      {
        id: "dsj-1",
        category: "Ketersediaan",
        question: "Apakah Dapur Sehat Jawa tersedia untuk semua kelas kamar rawat inap?",
        answer:
          "Ya, seluruh pasien rawat inap RSIA Melinda DHAI Kediri mendapatkan layanan makan dari Instalasi Gizi yang menerapkan prinsip Dapur Sehat Jawa sesuai dengan resep diet medis dan ketentuan kelas perawatan masing-masing.",
      },
      {
        id: "dsj-2",
        category: "Mitos Nifas",
        question: "Apakah ibu pascaoperasi sesar atau persalinan normal boleh makan telur dan ikan?",
        answer:
          "Selama ibu tidak memiliki alergi terhadap telur atau ikan, keduanya justru sangat dianjurkan. Protein hewani mengandung asam amino esensial yang membantu mempercepat penutupan luka operasi maupun luka jalan lahir serta mendukung pemulihan stamina ibu.",
      },
      {
        id: "dsj-3",
        category: "Diet Khusus",
        question: "Bagaimana jika pasien memiliki diabetes gestasional, darah tinggi, atau alergi makanan?",
        answer:
          "Ahli gizi RSIA Melinda akan menyesuaikan jenis bahan, takaran bumbu, serta perhitungan kalori dan karbohidrat pada menu pasien berdasarkan resep diet dokter dan catatan alergi di rekam medis.",
      },
      {
        id: "dsj-4",
        category: "Rasa & Bumbu",
        question: "Apakah masakan tetap terasa enak meski garam, gula, dan lemaknya dikurangi?",
        answer:
          "Pengolahan menu Dapur Sehat Jawa mengandalkan kekayaan rempah alami Nusantara seperti bawang, kunyit, jahe, serai, dan daun aromatik agar hidangan tetap harum, hangat, dan menggugah selera walaupun kadar garam serta lemak jenuhnya terkendali.",
      },
      {
        id: "dsj-5",
        category: "Laktasi",
        question: "Apakah menu Dapur Sehat Jawa membantu memenuhi kebutuhan gizi ibu menyusui?",
        answer:
          "Benar. Susunan menu ibu nifas dan menyusui memperhatikan tambahan energi, protein, mikronutrien, serta asupan cairan sesuai AKG Permenkes No. 28/2019, sekaligus memadukan bahan pangan lokal seperti sayuran hijau, lauk berprotein, dan kuah hangat.",
      },
    ],
    referencesEyebrow: "Acuan Standar Pelayanan Gizi Rumah Sakit",
    references: [
      {
        organization: "Kementerian Kesehatan RI",
        title: "Peraturan Menteri Kesehatan No. 78 Tahun 2013 tentang Pedoman Pelayanan Gizi Rumah Sakit (PGRS)",
        year: "2013",
      },
      {
        organization: "Kementerian Kesehatan RI",
        title: "Peraturan Menteri Kesehatan No. 28 Tahun 2019 tentang Angka Kecukupan Gizi yang Dianjurkan untuk Masyarakat Indonesia",
        year: "2019",
      },
      {
        organization: "World Health Organization (WHO)",
        title: "Postnatal Care Maternal Nutrition Recommendations & Healthy Diet Standards",
        year: "2022/2024",
      },
    ],
    educationalNotice:
      "Informasi program Dapur Sehat Jawa pada halaman ini bersifat edukatif mengenai pelayanan gizi rawat inap RSIA Melinda DHAI Kediri. Penetapan diet medis individual tetap dilakukan oleh dokter dan ahli gizi; untuk kondisi darurat medis hubungi IGD 24 Jam (0354-691016).",
  },

  "vaksinasi-anak-hamil": {
    key: "vaksinasi-anak-hamil",
    eyebrow: "Imunisasi Berbasis Jadwal IDAI & Perlindungan Maternal",
    title: "Panduan Lengkap Imunisasi Anak (0 hingga 18 Tahun) dan Vaksin Ibu Hamil",
    answerFirstSummary:
      "RSIA Melinda DHAI Kediri menyediakan imunisasi dasar, lanjutan, dan kejar (catch-up) untuk anak usia 0 hingga 18 tahun sesuai Jadwal Imunisasi IDAI bersama dr. Hidayati Utami Dewi, Sp.A, serta vaksinasi Tdap (usia kehamilan 27 hingga 36 minggu) dan Influenza inaktif bagi ibu hamil bersama Sp.OG dengan rantai dingin vaksin terpantau 2 hingga 8 derajat Celsius.",
    reviewedBy: "dr. Hidayati Utami Dewi, Sp.A & dr. Dibya Arfianda, Sp.OG., M.Ked.Klin.",
    lastReviewedIso: "2026-12-06",
    overviewParagraphs: [
      "Imunisasi merupakan salah satu investasi kesehatan paling efektif untuk melindungi bayi, anak, dan ibu hamil dari penyakit infeksi berat yang berisiko menimbulkan rawat inap maupun komplikasi jangka panjang. Di RSIA Melinda DHAI Kediri, layanan vaksinasi dilaksanakan langsung oleh dokter spesialis anak (dr. Hidayati Utami Dewi, Sp.A) untuk anak serta dokter spesialis kandungan (Sp.OG) untuk ibu hamil.",
      "Pelayanan imunisasi anak mengacu pada Jadwal Imunisasi Anak usia 0 hingga 18 tahun rekomendasi Ikatan Dokter Anak Indonesia (IDAI), mencakup vaksin dasar sejak lahir (HB0, BCG, Polio, DPT kombinasi, PCV, Rotavirus, dan MR/MMR) hingga vaksin lanjutan dan remaja (Influenza, Varicella, Hepatitis A, Japanese Encephalitis, Tifoid, dan HPV). Bagi anak yang sempat tertinggal jadwal, dokter menyusun rencana imunisasi kejar (catch-up) tanpa perlu mengulang dosis dari awal.",
      "Bagi ibu hamil, vaksinasi Tdap pada usia kehamilan 27 hingga 36 minggu di setiap kehamilan serta vaksin Influenza inaktif memberikan perlindungan ganda bagi ibu dan bayi. Antibodi yang terbentuk di tubuh ibu ditransfer melalui plasenta sehingga melindungi bayi baru lahir dari pertusis (batuk rejan) dan komplikasi influenza pada bulan-bulan awal sebelum bayi cukup usia menerima vaksin sendiri.",
    ],
    clinicalPillarsEyebrow: "Standar Keamanan Vaksinasi",
    clinicalPillarsTitle: "Empat Pilar Layanan Imunisasi RSIA Melinda DHAI",
    clinicalPillars: [
      {
        code: "01",
        phase: "Penapisan Medis Pra-Vaksinasi",
        title: "Pemeriksaan Dokter dan Verifikasi Buku KIA",
        summary:
          "Setiap anak maupun ibu hamil diperiksa kondisinya terlebih dahulu agar jenis vaksin, interval antar-dosis, dan kelayakan medis dipastikan akurat.",
        points: [
          "Pengukuran suhu tubuh, berat badan, pertumbuhan anak, serta evaluasi keluhan akut sebelum penyuntikan dilakukan.",
          "Peninjauan riwayat vaksinasi di Buku KIA atau catatan imunisasi digital untuk menentukan jadwal tepat maupun rencana catch-up.",
          "Skrining riwayat alergi berat (anafilaksis) terhadap komponen vaksin atau dosis sebelumnya.",
          "Batuk pilek ringan tanpa demam tinggi umumnya bukan penghalang imunisasi, namun keputusan akhir tetap ditetapkan dokter yang memeriksa.",
        ],
      },
      {
        code: "02",
        phase: "Rantai Dingin 2 hingga 8 Derajat Celsius",
        title: "Jaminan Mutu & Potensi Vaksin Terpantau",
        summary:
          "Efektivitas vaksin sangat bergantung pada kestabilan suhu penyimpanan sejak diterima hingga sesaat sebelum diberikan.",
        points: [
          "Vaksin disimpan dalam lemari pendingin medis khusus bersuhu terkendali 2 hingga 8 derajat Celsius dengan pencatatan suhu harian rutin.",
          "Verifikasi nomor batch, tanggal kedaluwarsa, serta indikator kualitas vaksin dilakukan sebelum persiapan injeksi.",
          "Pemakaian alat suntik steril sekali pakai sesuai standar keselamatan pasien rumah sakit.",
          "Konfirmasi stok vaksin tertentu (seperti Hexaxim, PCV, Rotavirus, JE, HPV, dan Tdap) dapat dilakukan lebih awal melalui WhatsApp Admission.",
        ],
      },
      {
        code: "03",
        phase: "Imunisasi Anak & Vaksin Maternal",
        title: "Cakupan Lengkap dari Bayi Baru Lahir hingga Ibu Hamil",
        summary:
          "Satu pusat layanan terpadu memudahkan keluarga menjaga kekebalan bayi, kakak, hingga ibu hamil dalam koordinasi dokter spesialis.",
        points: [
          "Vaksin dasar bayi: HB0 (< 24 jam lahir), BCG, Polio tetes/suntik (OPV/IPV), DPT kombinasi (Pentabio atau Hexaxim minim demam), PCV, Rotavirus, dan MR.",
          "Vaksin penguat dan lanjutan: booster DPT/Polio, MMR, Influenza tahunan, Varicella (cacar air), Hepatitis A, Japanese Encephalitis (JE), Tifoid, dan HPV mulai usia 9 tahun.",
          "Vaksin Tdap untuk ibu hamil pada minggu ke-27 hingga 36 di setiap kehamilan guna melindungi bayi baru lahir dari pertusis berat.",
          "Vaksin Influenza inaktif bagi ibu hamil (dapat diberikan di trimester mana pun sesuai penilaian Sp.OG) untuk menekan risiko pneumonia saat hamil.",
        ],
      },
      {
        code: "04",
        phase: "Observasi & Edukasi Pasca-Vaksinasi",
        title: "Pemantauan KIPI dan Pencatatan Resmi",
        summary:
          "Setelah pemberian vaksin, pasien diobservasi singkat dan keluarga dibekali panduan jelas merawat reaksi ringan yang wajar terjadi.",
        points: [
          "Observasi 15 hingga 30 menit di area tunggu rumah sakit untuk memastikan tidak ada reaksi alergi segera.",
          "Pencatatan lengkap jenis vaksin, merek, nomor batch, tanggal pemberian, dan jadwal kunjungan berikutnya di Buku KIA.",
          "Edukasi penanganan reaksi lokal ringan seperti bengkak atau nyeri di bekas suntikan dengan kompres dingin serta penurun panas sesuai dosis berat badan bila diperlukan.",
          "Panduan jelas membedakan reaksi ringan sementara dengan tanda Kejadian Ikutan Pasca-Imunisasi (KIPI) berat yang perlu evaluasi segera.",
        ],
      },
    ],
    referenceTable: {
      eyebrow: "Ringkasan Jadwal IDAI & Maternal",
      title: "Ikhtisar Jadwal Imunisasi Anak (IDAI) dan Vaksin Ibu Hamil",
      caption:
        "Disarikan dari Jadwal Imunisasi Anak IDAI terbaru serta rekomendasi vaksinasi kehamilan POGI/PAPDI. Jadwal tiap individu tetap dikonfirmasi oleh dokter Sp.A atau Sp.OG.",
      headers: ["Kelompok Usia", "Jenis Vaksin Utama", "Manfaat Perlindungan"],
      rows: [
        [
          "0 hingga 1 Bulan",
          "HB0 (< 24 jam), Polio 0 (OPV), BCG",
          "Mencegah infeksi Hepatitis B sejak lahir, polio, dan tuberkulosis berat pada bayi.",
        ],
        [
          "2, 3, dan 4 Bulan",
          "DPT Combo (Pentabio/Hexaxim), Polio/IPV, PCV 1 & 2, Rotavirus 1 & 2",
          "Melindungi dari difteri, pertusis, tetanus, Hib, pneumonia pneumokokus, dan diare berat rotavirus.",
        ],
        [
          "6 hingga 9 Bulan",
          "PCV 3 / Rotavirus 3 (RV5), Influenza (mulai 6 bulan), MR 1 (9 bulan), JE",
          "Melengkapi kekebalan paru dan saluran cerna, mencegah flu berat, campak-rubella, serta radang otak JE.",
        ],
        [
          "12 hingga 18 Bulan",
          "PCV Booster, Varicella, Hepatitis A, Booster DPT & Polio, MMR",
          "Memperpanjang daya tahan antibodi anak balita serta melindungi dari cacar air, hepatitis A, dan gondongan.",
        ],
        [
          "5 hingga 18 Tahun",
          "Booster DPT/Polio/MMR, Tifoid, HPV (mulai usia 9 tahun), Tdap remaja",
          "Menjaga kekebalan usia sekolah serta pencegahan primer kanker serviks melalui vaksin HPV 2 dosis.",
        ],
        [
          "Ibu Hamil (Trimester 2 hingga 3)",
          "Tdap (ideal minggu ke-27 hingga 36 tiap kehamilan) & Influenza inaktif",
          "Mentransfer antibodi pertusis ke janin untuk melindungi bayi baru lahir dan menurunkan risiko flu berat pada ibu.",
        ],
      ],
    },
    whenToConsultTitle: "Panduan Kunjungan Imunisasi, Tanda KIPI Berat, dan Persiapan",
    routineEyebrow: "Jadwal Kunjungan",
    routineHeading: "Kapan Perlu Menjadwalkan Vaksinasi",
    routineIndications: [
      "Sesuai tonggak usia bayi dan anak pada Buku KIA mulai dari usia lahir, 2, 3, 4, 6, 9, 12, 18 bulan hingga usia sekolah.",
      "Anak yang sempat melewatkan satu atau lebih dosis vaksin dan membutuhkan penjadwalan imunisasi kejar (catch-up) bersama dokter Sp.A.",
      "Ibu hamil yang memasuki trimester ketiga (usia kehamilan 27 hingga 36 minggu) untuk mendapatkan vaksin Tdap.",
      "Keluarga yang ingin melengkapi vaksin tahunan Influenza, vaksin HPV remaja, atau perlindungan tambahan sebelum masuk sekolah.",
    ],
    urgentEyebrow: "Kewaspadaan KIPI",
    urgentHeading: "Tanda Bahaya Pasca-Vaksin (Segera ke IGD 24 Jam)",
    urgentRedFlags: [
      "Tanda reaksi alergi berat setelah vaksinasi: bengkak bibir atau wajah, ruam biduran seluruh tubuh, suara serak, atau sesak napas.",
      "Anak mengalami kejang, tampak sangat lemas tidak responsif, atau menangis melengking terus-menerus lebih dari 3 jam.",
      "Demam sangat tinggi (>= 39 derajat Celsius) yang tidak membaik setelah pemberian obat penurun panas sesuai anjuran dokter.",
      "Bekas suntikan tampak makin meluas, bernanah, atau nyeri hebat beberapa hari kemudian: segera periksakan ke dokter atau IGD 24 Jam.",
    ],
    preparationEyebrow: "Sebelum Berangkat",
    preparationTitle: "Persiapan Sebelum Kunjungan Vaksinasi",
    preparationSteps: [
      "Hubungi WhatsApp Admission (+62 811-3650-101) 1 hingga 2 hari sebelumnya untuk memastikan ketersediaan stok jenis vaksin yang diinginkan.",
      "Bawa selalu Buku KIA atau catatan imunisasi lengkap dari kunjungan sebelumnya agar dokter dapat menghitung interval dosis.",
      "Pastikan anak sudah makan atau menyusu cukup dan beristirahat baik sebelum berangkat ke poliklinik.",
      "Kenakan pakaian yang nyaman dan mudah dibuka pada area paha (untuk bayi) atau lengan atas (untuk anak lebih besar dan ibu hamil).",
      "Siapkan waktu tambahan 15 hingga 30 menit pascapenyuntikan untuk observasi keamanan di rumah sakit.",
    ],
    faqs: [
      {
        id: "vak-1",
        category: "Jadwal Tertinggal",
        question: "Jika jadwal imunisasi anak terlewat beberapa bulan, apakah harus diulang dari awal?",
        answer:
          "Tidak perlu diulang dari dosis pertama. Sesuai prinsip imunisasi IDAI, kekebalan yang sudah terbentuk dari dosis sebelumnya tetap diperhitungkan, sehingga dokter spesialis anak akan melanjutkan dosis yang tertinggal melalui jadwal imunisasi kejar (catch-up).",
      },
      {
        id: "vak-2",
        category: "Kondisi Anak",
        question: "Apakah anak yang sedang batuk pilek ringan tetap boleh diimunisasi?",
        answer:
          "Pada banyak kasus, batuk pilek ringan tanpa demam tinggi dan anak tetap aktif tidak menghalangi pemberian vaksin. Namun, apabila anak demam tinggi, tampak sangat lemas, atau sedang sakit berat, dokter Sp.A akan menilai apakah imunisasi sebaiknya ditunda beberapa hari hingga pulih.",
      },
      {
        id: "vak-3",
        category: "Vaksin Kombinasi",
        question: "Apa perbedaan vaksin DPT Pentabio dan Hexaxim (vaksin kombo)?",
        answer:
          "Keduanya melindungi anak dari penyakit yang sama dengan tambahan komponen polio inaktif pada vaksin heksavalen (Hexaxim) serta komponen pertusis aseluler yang umumnya menimbulkan reaksi demam lebih ringan. Dokter Sp.A akan membantu menjelaskan pilihan sesuai kebutuhan dan ketersediaan stok.",
      },
      {
        id: "vak-4",
        category: "Vaksin Ibu Hamil",
        question: "Mengapa vaksin Tdap dianjurkan diberikan ulang pada setiap kehamilan?",
        answer:
          "Pemberian Tdap pada usia kehamilan 27 hingga 36 minggu memicu lonjakan antibodi anti-pertusis pada ibu tepat saat transfer antibodi lewat plasenta berada di puncaknya. Kadar antibodi ini menurun seiring waktu, sehingga pemberian pada tiap kehamilan memastikan setiap bayi baru lahir menerima perlindungan maksimal.",
      },
      {
        id: "vak-5",
        category: "Reaksi Ringan",
        question: "Apa yang perlu dilakukan jika anak demam ringan atau area suntikan kemerahan di rumah?",
        answer:
          "Demam ringan atau bengkak lokal selama 1 hingga 2 hari adalah reaksi wajar tanda sistem imun sedang membentuk antibodi. Berikan ASI atau cairan lebih sering, kompres dingin area suntikan yang nyeri, kenakan pakaian tipis, dan berikan penurun panas sesuai dosis berat badan yang diresepkan dokter bila anak tampak tidak nyaman.",
      },
    ],
    referencesEyebrow: "Referensi Pedoman Imunisasi",
    references: [
      {
        organization: "Ikatan Dokter Anak Indonesia (IDAI)",
        title: "Jadwal Imunisasi Anak Usia 0 hingga 18 Tahun Rekomendasi IDAI",
        year: "2023/2024",
      },
      {
        organization: "Kementerian Kesehatan RI",
        title: "Pedoman Penyelenggaraan Imunisasi Nasional dan Pengelolaan Rantai Dingin Vaksin",
        year: "2023/2024",
      },
      {
        organization: "ACOG / PAPDI / POGI",
        title: "Maternal Immunization Guidance: Tdap (27–36 Weeks) & Inactivated Influenza Vaccine in Pregnancy",
        year: "2024/2025",
      },
    ],
    educationalNotice:
      "Informasi jadwal dan jenis vaksin pada halaman ini bersifat edukatif. Penentuan kelayakan, jenis vaksin, dan dosis individual tetap dilakukan oleh dokter spesialis anak atau dokter kandungan RSIA Melinda DHAI Kediri; untuk reaksi alergi berat atau kondisi darurat segera hubungi IGD 24 Jam (0354-691016).",
  },

  "lab-radiologi-24jam": {
    key: "lab-radiologi-24jam",
    eyebrow: "Penunjang Diagnostik Siaga 24 Jam & Proteksi Radiasi",
    title: "Standar Mutu Laboratorium Patologi Klinik, EKG, dan Radiologi 24 Jam",
    answerFirstSummary:
      "Instalasi Laboratorium Patologi Klinik, EKG, dan Radiologi Diagnostik RSIA Melinda DHAI Kediri siaga 24 jam penuh untuk pasien rawat jalan, rawat inap, VK, NICU, dan IGD. Laboratorium mengikuti CPLKB (Permenkes No. 43/2013), sementara radiologi konvensional dan Babygram menerapkan asas proteksi radiasi ALARA sesuai Peraturan BAPETEN No. 4/2020.",
    reviewedBy: "dr. Ferdi Iskandar, S.H., M.Kn & Tim Penunjang Medis RSIA Melinda",
    lastReviewedIso: "2026-12-06",
    overviewParagraphs: [
      "Keputusan klinis yang cepat dan tepat pada pelayanan ibu hamil, bayi baru lahir, anak, maupun penyakit dalam sangat bergantung pada keandalan pemeriksaan penunjang. Instalasi Laboratorium Patologi Klinik, Rekam Jantung (EKG), dan Radiologi Diagnostik RSIA Melinda DHAI Kediri beroperasi 24 jam penuh untuk melayani pasien rawat jalan, rawat inap, kamar bersalin, NICU, hingga kasus gawat darurat IGD.",
      "Penyelenggaraan laboratorium mengacu pada Permenkes No. 43 Tahun 2013 tentang Cara Penyelenggaraan Laboratorium Klinik yang Baik (CPLKB), mulai dari ketepatan tahap pra-analitik (persiapan puasa, identitas spesimen, penanganan sampel), kalibrasi instrumen, hingga pemantapan mutu internal dan eksternal. Ruang lingkup pemeriksaan mencakup panel hematologi, skrining anemia dan infeksi kehamilan, kimia metabolik, bilirubin neonatus, hingga urinalisis.",
      "Pada layanan radiologi konvensional termasuk foto khusus bayi baru lahir (Babygram), setiap tindakan menerapkan prinsip keselamatan radiasi Peraturan BAPETEN No. 4 Tahun 2020 dan asas ALARA (As Low As Reasonably Achievable). Protokol dosis anak digunakan khusus untuk bayi, dan setiap pasien perempuan usia subur wajib menjalani penapisan status kehamilan serta perlindungan pelindung timbal (lead apron) apabila rontgen memang terindikasi secara medis.",
    ],
    clinicalPillarsEyebrow: "Standar Diagnostik Terpadu",
    clinicalPillarsTitle: "Empat Pilar Layanan Penunjang 24 Jam RSIA Melinda",
    clinicalPillars: [
      {
        code: "01",
        phase: "Laboratorium Patologi Klinik 24 Jam",
        title: "Panel Ibu Hamil, Neonatus, Anak & Metabolik Dewasa",
        summary:
          "Pemeriksaan darah, urine, dan feses tersedia sepanjang hari baik untuk kontrol terencana maupun evaluasi kondisi akut di IGD.",
        points: [
          "Panel antenatal ibu hamil: darah lengkap, hemoglobin/feritin (anemia), golongan darah dan Rhesus, gula darah, serta skrining infeksi sesuai anjuran dokter.",
          "Panel metabolik dan penyakit dalam: gula darah puasa, gula 2 jam setelah makan (2JPP), TTGO kehamilan, HbA1c, profil lipid, fungsi hati, fungsi ginjal, dan elektrolit.",
          "Panel pediatrik dan neonatus: pemeriksaan darah infeksi anak, bilirubin total dan direk untuk bayi kuning, serta evaluasi elektrolit pada dehidrasi.",
          "Urinalisis lengkap (termasuk deteksi proteinuria preeklampsia dan infeksi saluran kemih) serta pemeriksaan feses rutin.",
        ],
      },
      {
        code: "02",
        phase: "Radiologi Konvensional & Babygram",
        title: "Pencitraan Diagnostik Berprinsip Dosis Rendah ALARA",
        summary:
          "Foto sinar-X dilakukan berdasarkan indikasi medis dokter dengan pengaturan eksposi khusus sesuai usia dan ukuran tubuh pasien.",
        points: [
          "Foto rontgen toraks (dada) untuk evaluasi infeksi paru, praoperasi, dan skrining PrimeCare Medical Check-Up.",
          "Foto abdomen dan ekstremitas atas rujukan dokter untuk membantu menegakkan diagnosis klinis.",
          "Pemeriksaan khusus Babygram (toraks-abdomen bayi baru lahir) dengan protokol pediatrik dosis terukur untuk mendukung tim anak dan NICU.",
          "Penapisan wajib status kehamilan bagi pasien wanita usia subur serta penggunaan pelindung timbal (lead apron) sesuai Peraturan BAPETEN No. 4/2020.",
        ],
      },
      {
        code: "03",
        phase: "Rekam Jantung (Elektrokardiografi / EKG)",
        title: "Evaluasi Cepat Irama & Aktivitas Listrik Jantung",
        summary:
          "Pemeriksaan non-invasif tanpa radiasi dan tanpa rasa sakit yang merekam aktivitas kelistrikan jantung dalam hitungan menit.",
        points: [
          "Mendukung evaluasi keluhan berdebar, nyeri dada, sesak napas, atau tekanan darah tinggi bersama dokter spesialis penyakit dalam (Sp.PD).",
          "Bagian penting dari evaluasi praoperasi (termasuk konsultasi pra-anestesi Sp.An-KIC) pada pasien dengan indikasi medis tertentu.",
          "Termasuk dalam rangkaian paket PrimeCare MCU dewasa bersama pemeriksaan darah dan foto dada.",
          "Dapat dilakukan tanpa puasa dan tidak menimbulkan paparan radiasi bagi ibu hamil maupun lansia.",
        ],
      },
      {
        code: "04",
        phase: "Pengendalian Mutu & Integrasi Dokter",
        title: "Hasil Terverifikasi untuk Keputusan Klinis Tepat",
        summary:
          "Nilai laboratorium dan citra radiologi selalu ditafsirkan bersama riwayat medis pasien oleh dokter yang memeriksa.",
        points: [
          "Verifikasi identitas ganda pasien pada setiap tabung sampel dan permintaan pemeriksaan untuk mencegah kekeliruan hasil.",
          "Pelaporan segera nilai kritis laboratorium (seperti hemoglobin sangat rendah, hipoglikemia berat, atau bilirubin tinggi) kepada dokter jaga dan DPJP.",
          "Alur prioritas untuk sampel IGD, Kamar Bersalin, Kamar Operasi, dan ruang NICU 24 jam.",
          "Hasil pemeriksaan dapat langsung dibawa untuk konsultasi lanjutan di poliklinik RSIA Melinda agar tindak lanjut medis terarah.",
        ],
      },
    ],
    referenceTable: {
      eyebrow: "Panduan Pra-Analitik & Keselamatan",
      title: "Ringkasan Persiapan Pemeriksaan Laboratorium, EKG, dan Radiologi",
      caption:
        "Mengacu pada Permenkes No. 43/2013 (CPLKB) dan Peraturan BAPETEN No. 4/2020. Ikuti instruksi khusus dari dokter pengirim apabila ada penyesuaian obat atau puasa.",
      headers: ["Jenis Pemeriksaan", "Ketentuan Puasa / Persiapan", "Catatan Penting"],
      rows: [
        [
          "Darah Lengkap & Skrining Anemia Hamil",
          "Tidak perlu puasa.",
          "Bisa dilakukan kapan saja; minum air putih secukupnya agar pembuluh darah mudah diakses.",
        ],
        [
          "Gula Darah Puasa (GDP) & Profil Lipid",
          "Puasa 10 hingga 12 jam sebelum ambil darah.",
          "Boleh minum air putih biasa; hindari kopi, teh manis, susu, rokok, dan olahraga berat selama puasa.",
        ],
        [
          "Gula 2 Jam PP, TTGO & HbA1c",
          "HbA1c tanpa puasa; 2JPP dan TTGO mengikuti jam makan atau beban glukosa.",
          "Konfirmasi aturan obat diabetes harian bersama dokter sebelum tes gula darah dilakukan.",
        ],
        [
          "Urinalisis & Feses Rutin",
          "Tidak perlu puasa; gunakan wadah steril dari laboratorium.",
          "Untuk urine porsi tengah (midstream), bersihkan area luar terlebih dahulu dan hindari pengambilan saat haid kecuali atas indikasi dokter.",
        ],
        [
          "Rekam Jantung (EKG)",
          "Tidak perlu puasa.",
          "Hindari mengoleskan losion atau minyak di area dada dan pergelangan sebelum pemeriksaan; lepaskan perhiasan logam.",
        ],
        [
          "Foto Rontgen & Babygram",
          "Umumnya tidak perlu puasa (kecuali persiapan khusus abdomen atas arahan dokter).",
          "Wajib beri tahu radiografer bila sedang atau mungkin hamil; ikuti instruksi proteksi radiasi dan pelepasan benda logam.",
        ],
      ],
    },
    whenToConsultTitle: "Panduan Kunjungan Penunjang, Tanda Darurat, dan Persiapan",
    routineEyebrow: "Pemeriksaan Terencana",
    routineHeading: "Kapan Perlu Melakukan Pemeriksaan Lab, EKG & Radiologi",
    routineIndications: [
      "Kontrol kehamilan rutin (cek Hb, golongan darah, gula darah, protein urine) sesuai jadwal kunjungan antenatal.",
      "Pemantauan berkala penyakit metabolik (diabetes, kolesterol, fungsi ginjal, fungsi hati, dan EKG) bersama dr. Al Imroatus Sholihah, Sp.PD.",
      "Pemeriksaan praoperasi sebelum persalinan SC ERACS atau tindakan ginekologi atas pengantar dokter Sp.OG dan Sp.An-KIC.",
      "Evaluasi anak demam berkepanjangan, dugaan infeksi, atau bayi baru lahir yang tampak kuning atas rekomendasi dokter Sp.A.",
    ],
    urgentEyebrow: "Kewaspadaan Gawat Darurat",
    urgentHeading: "Tanda Bahaya (Langsung ke IGD 24 Jam Tanpa Menunggu)",
    urgentRedFlags: [
      "Nyeri dada terasa menekan, menjalar ke lengan atau rahang, disertai keringat dingin atau sesak napas mendadak.",
      "Ibu hamil dengan tekanan darah >= 140/90 mmHg disertai sakit kepala hebat, pandangan kabur, nyeri ulu hati, atau perdarahan.",
      "Anak demam tinggi disertai kejang, ruam perdarahan kulit, muntah terus-menerus, napas cepat, atau tampak sangat lemas.",
      "Bayi baru lahir tampak kuning sebelum usia 24 jam, kuning sampai telapak tangan/kaki, atau tampak lesu tidak mau menyusu.",
    ],
    preparationEyebrow: "Checklist Pasien",
    preparationTitle: "Persiapan Sebelum Datang ke Lab & Radiologi",
    preparationSteps: [
      "Bawa surat pengantar dokter (bila ada), KTP/identitas pasien, Buku KIA untuk ibu hamil/anak, serta kartu BPJS atau asuransi.",
      "Pastikan apakah pemeriksaan membutuhkan puasa 10 hingga 12 jam (gula darah puasa dan kolesterol) atau tidak perlu puasa; air putih tetap diperbolehkan.",
      "Jangan menghentikan obat rutin (seperti obat hipertensi) tanpa arahan dokter; catat nama obat yang diminum hari itu untuk disampaikan ke petugas lab.",
      "Informasikan segera kepada petugas radiologi apabila pasien sedang hamil atau ada kemungkinan hamil sebelum tindakan sinar-X.",
      "Kenakan pakaian berlengan mudah digulung dan minim kancing atau aksesoris logam di area dada.",
    ],
    faqs: [
      {
        id: "lab-1",
        category: "Persiapan Puasa",
        question: "Saat puasa 10 hingga 12 jam untuk cek gula darah dan kolesterol, apakah boleh minum air putih?",
        answer:
          "Ya, minum air putih biasa justru dianjurkan agar tubuh tidak dehidrasi dan pembuluh darah vena lebih mudah diambil sampelnya. Yang tidak diperbolehkan selama jam puasa adalah makanan, minuman manis, kopi, teh, susu, maupun permen.",
      },
      {
        id: "lab-2",
        category: "Keselamatan Ibu Hamil",
        question: "Apakah ibu hamil aman menjalani pemeriksaan rontgen dan EKG?",
        answer:
          "Rekam jantung (EKG) sama sekali tidak menggunakan radiasi sehingga aman dilakukan pada ibu hamil. Sementara itu, foto rontgen memakai sinar-X sehingga pada ibu hamil hanya dilakukan bila manfaat medisnya benar-benar mendesak atas pertimbangan dokter, dengan perlindungan pelindung timbal (lead apron) pada area perut sesuai Peraturan BAPETEN No. 4/2020.",
      },
      {
        id: "lab-3",
        category: "Layanan 24 Jam",
        question: "Apakah laboratorium dan radiologi RSIA Melinda melayani pemeriksaan di malam hari atau hari libur?",
        answer:
          "Ya, Instalasi Laboratorium Patologi Klinik dan Radiologi RSIA Melinda DHAI Kediri siaga 24 jam setiap hari termasuk akhir pekan dan hari libur nasional, terutama untuk mendukung pasien IGD, Kamar Bersalin, rawat inap, dan NICU.",
      },
      {
        id: "lab-4",
        category: "Pemeriksaan Tanpa Pengantar",
        question: "Bisakah saya datang untuk cek laboratorium rutin atau PrimeCare MCU tanpa membawa surat pengantar luar?",
        answer:
          "Bisa. Pasien dapat mendaftar pemeriksaan skrining rutin atau paket PrimeCare MCU di pendaftaran RSIA Melinda. Untuk interpretasi hasil yang akurat dan tindak lanjut medis yang tepat, kami sangat menganjurkan hasil laboratorium dikonsultasikan langsung dengan dokter.",
      },
      {
        id: "lab-5",
        category: "Radiologi Bayi",
        question: "Apa itu pemeriksaan Babygram dan apakah aman untuk bayi baru lahir?",
        answer:
          "Babygram adalah foto rontgen khusus yang menampilkan area dada dan perut bayi baru lahir dalam satu bidikan sesuai indikasi dokter anak atau tim NICU. Pemeriksaan ini memakai pengaturan dosis radiasi pediatrik yang sangat rendah berdasarkan asas ALARA sehingga tetap aman bila memang diperlukan secara klinis.",
      },
    ],
    referencesEyebrow: "Referensi Standar Laboratorium & Radiologi",
    references: [
      {
        organization: "Kementerian Kesehatan RI",
        title: "Peraturan Menteri Kesehatan No. 43 Tahun 2013 tentang Cara Penyelenggaraan Laboratorium Klinik yang Baik",
        year: "2013",
      },
      {
        organization: "Badan Pengawas Tenaga Nuklir (BAPETEN)",
        title: "Peraturan BAPETEN No. 4 Tahun 2020 tentang Keselamatan Radiasi pada Penggunaan Pesawat Sinar-X dalam Radiologi Diagnostik dan Intervensional",
        year: "2020",
      },
      {
        organization: "American Heart Association / ACC",
        title: "Recommendations for the Standardization and Interpretation of the Electrocardiogram (ECG)",
        year: "2023/2024",
      },
    ],
    educationalNotice:
      "Informasi persiapan dan jenis pemeriksaan laboratorium, EKG, dan radiologi pada halaman ini bersifat edukatif. Pembacaan hasil serta penegakan diagnosis tetap menjadi wewenang dokter; untuk keluhan gawat darurat segera hubungi IGD 24 Jam RSIA Melinda DHAI Kediri (0354-691016).",
  },

  "skrining-m-nipt-hpv": {
    key: "skrining-m-nipt-hpv",
    eyebrow: "Skrining Preventif Presisi Ibu & Perempuan",
    title: "Penjelasan Lengkap, Guna, dan Misi Tes Skrining M-NIPT & HPV DNA",
    answerFirstSummary:
      "Tes M-NIPT di RSIA Melinda DHAI Kediri adalah skrining non-invasif memakai sampel darah vena ibu mulai usia kehamilan 10 minggu untuk menilai risiko kelainan kromosom janin seperti Trisomi 21, 18, dan 13 secara aman. Bersamaan dengan layanan tes HPV DNA molekuler untuk deteksi dini virus penyebab kanker leher rahim, keduanya dirancang untuk pencegahan dan perencanaan perawatan sejak tahap paling awal bersama dokter Sp.OG.",
    reviewedBy: "dr. Dibya Arfianda, Sp.OG., M.Ked.Klin. & dr. Ferdi Iskandar, S.H., M.Kn",
    lastReviewedIso: "2026-12-06",
    overviewParagraphs: [
      "M-NIPT (Melinda Non-Invasive Prenatal Testing) merupakan metode skrining prenatal modern yang menganalisis fragmen kecil DNA plasenta janin bebas sel (cell-free fetal DNA) yang beredar secara alami di aliran darah ibu selama kehamilan. Karena sampel diambil cukup dari darah vena lengan ibu tanpa menyentuh kantung ketuban, pemeriksaan ini tidak menimbulkan risiko keguguran maupun trauma pada janin dan sudah dapat dijalankan sejak usia kehamilan mencapai 10 minggu.",
      "Guna utama M-NIPT adalah membantu orang tua dan dokter spesialis kandungan menilai tingkat risiko kelainan kromosom tersering pada janin, yakni Trisomi 21 (Sindrom Down), Trisomi 18 (Sindrom Edwards), Trisomi 13 (Sindrom Patau), serta pilihan evaluasi kromosom seks sesuai kebutuhan klinis. Dengan informasi risiko sejak trimester awal, dokter dapat menyusun rencana pemantauan kehamilan, pemeriksaan USG anatomi lebih terarah, serta kesiapan tim perinatologi dan keluarga jauh sebelum hari persalinan tiba.",
      "Pada sisi kesehatan reproduksi perempuan, RSIA Melinda DHAI Kediri juga menyediakan tes HPV DNA molekuler untuk mendeteksi materi genetik Human Papillomavirus subtipe risiko tinggi, terutama HPV 16, HPV 18, dan subtipe onkogenik lain yang menjadi penyebab utama kanker leher rahim. Berbeda dari pemeriksaan yang menunggu perubahan sel terlihat di mikroskop, tes HPV DNA mampu mengenali keberadaan virus penyebab lebih dini sehingga pencegahan dan evaluasi lanjutan dapat dilakukan sebelum lesi berkembang menjadi kanker invasif.",
      "Misi RSIA Melinda DHAI Kediri menghadirkan paket skrining M-NIPT dan HPV DNA di Kediri Raya adalah memperluas akses kedokteran preventif berbasis bukti bagi ibu hamil dan perempuan tanpa harus bepergian ke kota besar. Kami ingin setiap keputusan medis keluarga berangkat dari edukasi yang jujur, termasuk menegaskan secara jelas bahwa hasil skrining memerlukan pembacaan langsung oleh dokter Sp.OG dan tidak menggantikan prosedur diagnostik konfirmatif apabila ditemukan risiko tinggi.",
    ],
    clinicalPillarsEyebrow: "Tujuan, Manfaat & Alur Klinis",
    clinicalPillarsTitle: "Empat Pilar Layanan Skrining M-NIPT & HPV DNA",
    clinicalPillars: [
      {
        code: "01",
        phase: "M-NIPT · Skrining Kromosom Janin",
        title: "Aman Bagi Janin, Mulai Usia Kehamilan 10 Minggu",
        summary:
          "Pengambilan darah vena ibu diukur setelah dokter memastikan usia kehamilan, jumlah janin, dan detak jantung melalui pemeriksaan USG awal.",
        points: [
          "Non-invasif: hanya membutuhkan sampel darah lengan ibu tanpa prosedur tusukan ke rahim.",
          "Menilai risiko kelainan kromosom utama (Trisomi 21, Trisomi 18, dan Trisomi 13) dengan sensitivitas skrining tinggi.",
          "Membantu ibu usia kehamilan 35 tahun ke atas, riwayat kelainan kromosom sebelumnya, maupun pasangan yang menginginkan ketenangan informasi sejak trimester pertama.",
          "Tetap dipadukan dengan USG skrining anatomi terstruktur agar gambaran pertumbuhan organ janin lengkap.",
        ],
      },
      {
        code: "02",
        phase: "HPV DNA · Deteksi Dini Serviks",
        title: "Menemukan Risiko Kanker Leher Rahim Sebelum Bergejala",
        summary:
          "Kanker leher rahim berkembang perlahan selama bertahun-tahun tanpa keluhan awal, sehingga deteksi molekuler HPV risiko tinggi menjadi langkah perlindungan paling efektif.",
        points: [
          "Mengidentifikasi infeksi persisten virus HPV risiko tinggi (HPV 16, 18, dan tipe risiko tinggi lainnya) secara langsung pada tingkat DNA.",
          "Mendukung target Rencana Aksi Nasional Eliminasi Kanker Leher Rahim Kemenkes RI dan rekomendasi WHO untuk perempuan usia 30 hingga 69 tahun.",
          "Pengambilan spesimen usap serviks berlangsung singkat di ruang poli yang menjaga privasi dan kenyamanan pasien.",
          "Memungkinkan dokter menentukan jarak skrining ulang yang tepat atau evaluasi lanjutan bila ditemukan hasil positif.",
        ],
      },
      {
        code: "03",
        phase: "Konseling Pra-Tes & Persiapan",
        title: "Memahami Batas Skrining Sebelum Mengambil Keputusan",
        summary:
          "Setiap pasien memperoleh penjelasan transparan mengenai manfaat, keterbatasan, estimasi waktu keluar hasil, serta langkah antisipasi hasil pemeriksaan.",
        points: [
          "Dokter menjelaskan perbedaan mendasar antara tes skrining (penilaian risiko) dan tes diagnostik pasti.",
          "Penyesuaian pilihan panel M-NIPT atau kombinasi HPV DNA dengan Pap smear (co-testing) sesuai usia dan riwayat medis.",
          "Verifikasi faktor yang memengaruhi akurasi sampel, seperti usia gestasi minimal 10 minggu, kehamilan kembar, atau waktu siklus haid untuk HPV DNA.",
          "Estimasi biaya dan alur pengiriman laboratorium disampaikan secara terbuka di awal bersama petugas Admission.",
        ],
      },
      {
        code: "04",
        phase: "Interpretasi & Tindak Lanjut",
        title: "Pendampingan Medis Utuh Setelah Hasil Keluar",
        summary:
          "Hasil laboratorium tidak diserahkan begitu saja sebagai angka mentah, melainkan dibahas bersama dokter spesialis kandungan agar pasien memperoleh langkah klinis yang tenang dan terarah.",
        points: [
          "Hasil M-NIPT risiko rendah dilanjutkan dengan jadwal pemeriksaan antenatal rutin dan USG anatomi trimester kedua.",
          "Hasil M-NIPT risiko tinggi diarahkan pada konseling genetik, evaluasi USG fetomaternal mendalam, serta pembahasan opsi pemeriksaan diagnostik konfirmatif.",
          "Hasil HPV DNA negatif memberi acuan jadwal skrining berkala bersama dokter, sedangkan hasil positif ditindaklanjuti sesuai protokol klinis tanpa kepanikan.",
          "Kerahasiaan data genetik dan rekam medis pasien dijaga sesuai UU PDP dan Permenkes Rekam Medis Elektronik.",
        ],
      },
    ],
    referenceTable: {
      eyebrow: "Perbandingan Skrining Preventif",
      title: "Ringkasan Perbedaan Tujuan, Waktu & Alur M-NIPT dan HPV DNA",
      caption:
        "Mengacu pada pedoman ACOG, WHO Screening Cervical Pre-cancer Lesions, dan Kemenkes RI. Pemilihan pemeriksaan ditetapkan bersama dokter Sp.OG sesuai indikasi masing-masing pasien.",
      headers: ["Aspek Pemeriksaan", "Tes Skrining M-NIPT", "Tes Skrining HPV DNA"],
      rows: [
        [
          "Sasaran Utama",
          "Ibu hamil mulai usia kehamilan 10 minggu (tunggal maupun kembar sesuai kriteria klinis).",
          "Perempuan usia 30 hingga 69 tahun atau wanita yang sudah aktif secara seksual sesuai anjuran dokter.",
        ],
        [
          "Tujuan & Guna",
          "Menilai risiko kelainan kromosom janin (Trisomi 21, 18, 13) secara dini tanpa tindakan invasif.",
          "Mendeteksi keberadaan DNA virus HPV risiko tinggi penyebab utama kanker leher rahim sebelum gejala muncul.",
        ],
        [
          "Jenis Sampel",
          "Sampel darah vena lengan ibu (±10 ml) tanpa perlu puasa sebelumnya.",
          "Sampel usap cairan/sel permukaan serviks yang diambil singkat oleh dokter di ruang periksa.",
        ],
        [
          "Sifat Hasil",
          "Skrining penilaian risiko (risiko rendah atau risiko tinggi), bersifat non-diagnostik.",
          "Deteksi kualitatif/genotyping keberadaan DNA HPV risiko tinggi (positif atau negatif per subtipe).",
        ],
        [
          "Tindak Lanjut Klinis",
          "Konsultasi hasil bersama Sp.OG; bila risiko tinggi, dibahas evaluasi USG detail dan uji konfirmasi.",
          "Konsultasi Sp.OG untuk jadwal kontrol berkala (bila negatif) atau pemeriksaan lanjutan serviks (bila positif).",
        ],
      ],
    },
    whenToConsultTitle: "Sasaran Skrining, Kewaspadaan Gejala & Persiapan Kunjungan",
    routineEyebrow: "Siapa yang Dianjurkan",
    routineHeading: "Indikasi & Sasaran Skrining M-NIPT serta HPV DNA",
    routineIndications: [
      "Ibu hamil usia kehamilan 10 minggu ke atas yang menginginkan skrining kelainan kromosom janin secara aman dan non-invasif.",
      "Ibu hamil berusia 35 tahun ke atas, memiliki riwayat kehamilan dengan kelainan kromosom, atau hasil skrining awal yang perlu evaluasi tambahan.",
      "Perempuan usia 30 tahun ke atas atau yang sudah aktif secara seksual sebagai deteksi dini kanker leher rahim secara berkala.",
      "Perempuan dengan riwayat hasil Pap smear atau tes IVA meragukan yang memerlukan konfirmasi status infeksi HPV risiko tinggi.",
    ],
    urgentEyebrow: "Jangan Menunggu Skrining Rutin",
    urgentHeading: "Keluhan yang Harus Segera Diperiksakan ke Dokter / IGD",
    urgentRedFlags: [
      "Perdarahan jalan lahir saat hamil, nyeri perut hebat, atau keluarnya cairan ketuban sebelum waktunya: segera ke IGD 24 Jam.",
      "Perdarahan vagina di luar siklus haid, perdarahan setelah berhubungan seksual, atau perdarahan setelah menopause.",
      "Keputihan berbau menyengat berkepanjangan disertai darah atau nyeri panggul menetap.",
      "Pada ibu hamil, penurunan gerak janin mendadak, pusing berat, pandangan kabur, atau tekanan darah tinggi: jangan menunda evaluasi medis.",
    ],
    preparationEyebrow: "Langkah Persiapan",
    preparationTitle: "Persiapan Sebelum Menjalani Tes M-NIPT atau HPV DNA",
    preparationSteps: [
      "Jadwalkan konsultasi Poli Kandungan melalui WhatsApp Admission (+62 811-3650-101) agar dokter dapat memastikan kelayakan usia kehamilan atau waktu siklus haid.",
      "Untuk M-NIPT, ibu tidak perlu berpuasa; pastikan cukup makan, minum air putih, dan membawa Buku KIA serta hasil USG terakhir.",
      "Untuk tes HPV DNA, jadwalkan di luar masa menstruasi dan hindari hubungan seksual, cairan pembersih vagina, atau obat ovula selama 48 jam sebelumnya.",
      "Catat riwayat kehamilan, riwayat vaksinasi HPV, serta hasil Pap smear sebelumnya untuk memudahkan konseling bersama dokter Sp.OG.",
    ],
    faqs: [
      {
        id: "nipt-1",
        category: "Keamanan M-NIPT",
        question: "Apakah tes M-NIPT aman bagi janin dan apakah ibu harus berpuasa?",
        answer:
          "Tes M-NIPT sangat aman bagi janin karena hanya mengambil sampel darah dari pembuluh vena lengan ibu seperti pemeriksaan laboratorium biasa, tanpa menyentuh rahim atau cairan ketuban. Ibu juga tidak perlu berpuasa sebelum pengambilan darah.",
      },
      {
        id: "nipt-2",
        category: "Skrining vs Diagnosis",
        question: "Jika hasil M-NIPT menunjukkan risiko tinggi, apakah pasti janin mengalami kelainan kromosom?",
        answer:
          "M-NIPT merupakan tes skrining dengan ketepatan tinggi, namun tetap bersifat non-diagnostik. Apabila hasil menunjukkan risiko tinggi, dokter spesialis kandungan akan menjelaskan maknanya secara menyeluruh dan mendiskusikan langkah evaluasi lanjutan serta pemeriksaan diagnostik konfirmatif yang sesuai.",
      },
      {
        id: "nipt-3",
        category: "Perbedaan Tes Serviks",
        question: "Apa perbedaan tes HPV DNA dengan Pap smear biasa?",
        answer:
          "Pap smear melihat apakah sel permukaan leher rahim sudah mengalami perubahan bentuk abnormal di bawah mikroskop, sedangkan tes HPV DNA langsung mendeteksi keberadaan materi genetik virus HPV risiko tinggi pemicu kanker serviks. Keduanya saling melengkapi dan dokter akan menyarankan pilihan terbaik sesuai usia serta riwayat pasien.",
      },
      {
        id: "nipt-4",
        category: "Vaksin HPV",
        question: "Apakah perempuan yang sudah divaksin HPV masih perlu menjalani tes skrining HPV DNA?",
        answer:
          "Ya, skrining tetap dianjurkan sesuai jadwal dokter. Vaksin HPV melindungi dari sebagian besar subtipe virus penyebab kanker serviks tersering, namun pemeriksaan skrining berkala memastikan perlindungan kesehatan leher rahim tetap terpantau menyeluruh.",
      },
      {
        id: "nipt-5",
        category: "Waktu Pemeriksaan",
        question: "Kapan usia kehamilan paling tepat untuk mulai melakukan M-NIPT?",
        answer:
          "M-NIPT dapat mulai dikerjakan sejak usia kehamilan genap 10 minggu berdasarkan hasil konfirmasi USG. Di bawah usia 10 minggu, kadar fragmen DNA janin dalam darah ibu biasanya belum cukup tinggi untuk dianalisis secara akurat.",
      },
    ],
    referencesEyebrow: "Referensi Pedoman Skrining & Onkologi Preventif",
    references: [
      {
        organization: "American College of Obstetricians and Gynecologists (ACOG)",
        title: "Practice Bulletin No. 226: Screening for Fetal Chromosomal Abnormalities",
        year: "2020/2024",
      },
      {
        organization: "World Health Organization (WHO)",
        title: "WHO Guideline for Screening and Treatment of Cervical Pre-cancer Lesions for Cervical Cancer Prevention",
        year: "2021/2024",
      },
      {
        organization: "Kementerian Kesehatan RI",
        title: "Rencana Aksi Nasional (RAN) Eliminasi Kanker Leher Rahim di Indonesia 2023–2030",
        year: "2023",
      },
    ],
    educationalNotice:
      "Informasi mengenai skrining M-NIPT dan tes HPV DNA pada halaman ini bersifat edukatif dan non-diagnostik. Pemilihan panel tes, pembacaan hasil, dan rencana tindak lanjut klinis ditetapkan langsung oleh dokter spesialis kandungan; untuk keluhan darurat hubungi IGD 24 Jam RSIA Melinda DHAI Kediri (0354-691016).",
  },

  "melinda-voyage": {
    key: "melinda-voyage",
    eyebrow: "Program CSR Kesehatan Ibu & Anak Kediri Raya",
    title: "Melinda Voyage: Misi CSR Pemeriksaan USG Bergerak untuk Menurunkan AKI & AKB",
    answerFirstSummary:
      "Melinda Voyage adalah program Corporate Social Responsibility (CSR) RSIA Melinda DHAI Kediri yang terjun langsung ke masyarakat Kediri Raya membawa pemeriksaan USG kehamilan portabel bersama dokter spesialis kandungan secara gratis bagi peserta mitra. Program ini menjadi wujud nyata pemerataan akses USG bagi ibu hamil yang kesulitan menjangkau layanan rumah sakit guna mendukung deteksi dini risiko tinggi dan percepatan penurunan Angka Kematian Ibu (AKI) serta Angka Kematian Bayi/Anak (AKB).",
    reviewedBy: "dr. Ferdi Iskandar, S.H., M.Kn & dr. Dibya Arfianda, Sp.OG., M.Ked.Klin.",
    lastReviewedIso: "2026-12-06",
    overviewParagraphs: [
      "Melinda Voyage lahir dari kenyataan di lapangan bahwa masih banyak ibu hamil di wilayah penyangga, pedesaan, dan komunitas padat sekitar Kediri Raya yang kesulitan mengakses pemeriksaan USG kehamilan secara teratur. Kendala jarak menuju rumah sakit rujukan, keterbatasan transportasi, beban biaya, hingga padatnya antrean layanan primer sering membuat seorang ibu melewati trimester demi trimester tanpa pernah mendapatkan evaluasi USG yang memadai.",
      "Sebagai program Corporate Social Responsibility (CSR) unggulan RSIA Melinda DHAI Kediri, Melinda Voyage mengambil langkah jemput bola dengan terjun langsung ke puskesmas, posyandu, balai desa, dan titik komunitas masyarakat. Tim medis yang dipimpin dokter spesialis kandungan bersama bidan membawa perangkat USG portabel untuk memeriksa kondisi kehamilan ibu secara langsung, gratis bagi peserta yang terdaftar melalui mitra komunitas atau faskes setempat.",
      "Korelasi program ini terhadap upaya penurunan Angka Kematian Ibu (AKI) dan Angka Kematian Bayi dan Anak (AKB) sangat erat dan langsung menyentuh akar persoalan. Banyak kasus kegawatdaruratan obstetri dan kematian maternal maupun neonatal berawal dari keterlambatan mengenali faktor risiko tinggi, seperti plasenta previa, kelainan letak janin (sungsang atau melintang), kehamilan kembar, pertumbuhan janin terhambat (IUGR), air ketuban terlalu sedikit, serta preeklampsia. Ketika temuan tersebut terdeteksi jauh hari melalui kunjungan USG bergerak di tengah masyarakat, ibu dan keluarga tidak lagi datang dalam keadaan darurat di menit terakhir.",
      "Misi Melinda Voyage melampaui pemeriksaan sesaat di lokasi kegiatan. Setiap hasil USG dicatat rapi pada Buku KIA, dijelaskan dengan bahasa yang mudah dipahami ibu dan suami, lalu disinergikan bersama bidan desa serta puskesmas setempat. Apabila ditemukan indikasi kehamilan risiko tinggi, tim langsung membantu menyambungkan ibu ke alur rujukan terencana maupun jalur Rujukan Cepat dan IGD 24 Jam RSIA Melinda DHAI Kediri agar keselamatan ibu dan bayi terjaga hingga proses persalinan tuntas.",
    ],
    clinicalPillarsEyebrow: "Misi CSR, Guna & Dampak Lapangan",
    clinicalPillarsTitle: "Empat Pilar Aksi Nyata Melinda Voyage di Masyarakat",
    clinicalPillars: [
      {
        code: "01",
        phase: "Aksi Nyata CSR Maternal",
        title: "Menjemput Bola ke Wilayah dengan Akses USG Terbatas",
        summary:
          "RSIA Melinda DHAI Kediri menurunkan langsung tim dokter spesialis kandungan, bidan, dan perangkat USG portabel ke lokasi yang dekat dengan tempat tinggal ibu hamil.",
        points: [
          "Menghilangkan hambatan jarak tempuh, ongkos transportasi, dan keterbatasan akses fasilitas USG di wilayah pedesaan maupun pinggiran Kediri Raya.",
          "Memberikan layanan pemeriksaan USG secara gratis bagi ibu hamil peserta kegiatan mitra puskesmas, desa, dan komunitas.",
          "Menjaga standar privasi, kebersihan probe, dan kenyamanan pemeriksaan lapangan layaknya ruang periksa poliklinik.",
          "Menjadikan kegiatan sosial rumah sakit terarah pada kebutuhan klinis prioritas kesehatan ibu dan anak.",
        ],
      },
      {
        code: "02",
        phase: "Korelasi Penurunan AKI & AKB",
        title: "Deteksi Dini Kehamilan Risiko Tinggi untuk Memutus Three Delays",
        summary:
          "Sebagian besar kematian ibu dan bayi dapat dicegah bila tanda bahaya dan penyulit anatomis dikenali lebih awal sebelum proses persalinan dimulai.",
        points: [
          "Mendeteksi dini kelainan letak plasenta (seperti plasenta previa) yang berisiko memicu perdarahan hebat saat persalinan.",
          "Mengenali malpresentasi janin (sungsang atau melintang), kehamilan ganda, serta ketidaksesuaian ukuran janin terhadap usia kehamilan.",
          "Menilai denyut jantung janin dan kecukupan volume air ketuban untuk mencegah gawat janin yang tidak terdeteksi.",
          "Memadukan evaluasi USG dengan pemeriksaan tekanan darah guna menangkap risiko hipertensi kehamilan dan preeklampsia lebih awal.",
        ],
      },
      {
        code: "03",
        phase: "Edukasi Ibu, Keluarga & Buku KIA",
        title: "Memberdayakan Ibu Hamil agar Paham Tanda Bahaya",
        summary:
          "Pemeriksaan USG lapangan dimanfaatkan sebagai ruang dialog hangat agar ibu hamil, suami, dan keluarga memahami kondisi janin serta rencana persalinan aman.",
        points: [
          "Seluruh temuan biometri dasar, taksiran usia kehamilan, dan catatan risiko ditulis jelas pada Buku KIA.",
          "Edukasi tanda bahaya trimester kedua dan ketiga yang mengharuskan ibu segera mencari pertolongan medis.",
          "Penyuluhan pemenuhan gizi kehamilan, pencegahan anemia, dan persiapan persalinan di fasilitas kesehatan.",
          "Mendorong keterlibatan suami dan keluarga dalam menyiapkan dana, transportasi, dan pilihan fasilitas rujukan.",
        ],
      },
      {
        code: "04",
        phase: "Jembatan Rujukan FKTP",
        title: "Kolaborasi Erat dengan Bidan Desa, Puskesmas & IGD 24 Jam",
        summary:
          "Setiap temuan kehamilan berisiko tinggi langsung diteruskan ke jaringan layanan agar ibu tidak kehilangan arah setelah kegiatan CSR selesai.",
        points: [
          "Diskusi kasus bersama bidan koordinator dan dokter puskesmas setempat untuk menyelaraskan rencana pemantauan antenatal.",
          "Penyusunan rekomendasi rujukan terencana menggunakan penjaminan BPJS Kesehatan (JKN) sesuai ketentuan berjenjang.",
          "Akses langsung ke sistem Rujukan Cepat 1 halaman RSIA Melinda apabila diperlukan kesiapan Kamar Bersalin, OK ERACS, atau NICU.",
          "Menjadi sarana alih pengetahuan praktis di lapangan yang melengkapi program Pelatihan USG Dasar bagi tenaga kesehatan mitra.",
        ],
      },
    ],
    referenceTable: {
      eyebrow: "Ruang Lingkup & Dampak CSR",
      title: "Peta Peran Melinda Voyage dalam Menunjang Keselamatan Ibu dan Anak",
      caption:
        "Selaras dengan pedoman pelayanan antenatal terpadu Kemenkes RI dan kerangka percepatan penurunan AKI serta AKB di tingkat daerah.",
      headers: ["Fokus Intervensi Lapangan", "Permasalahan yang Dijawab", "Dampak Terhadap Penurunan AKI & AKB"],
      rows: [
        [
          "Pemeriksaan USG Portabel di Komunitas",
          "Ibu hamil di area jauh dari RS sulit mengakses USG minimal 2 kali sesuai standar ANC Kemenkes.",
          "Memastikan skrining usia kehamilan, plasenta, dan janin tetap menjangkau lapisan masyarakat yang paling rentan.",
        ],
        [
          "Penapisan Plasenta & Letak Janin",
          "Plasenta previa dan letak lintang/sungsang baru ketahuan saat ibu sudah mengalami kontraksi persalinan.",
          "Persalinan risiko tinggi dapat direncanakan di rumah sakit berfasilitas OK dan transfusi sehingga mencegah perdarahan darurat.",
        ],
        [
          "Skrining Preeklampsia & Tekanan Darah",
          "Hipertensi dalam kehamilan sering tidak bergejala hingga berkembang menjadi kejang eklampsia.",
          "Ibu berisiko tinggi segera mendapat pemantauan ketat dokter dan rujukan tepat waktu sebelum komplikasi fatal terjadi.",
        ],
        [
          "Pencatatan Terpadu di Buku KIA",
          "Informasi medis antar faskes kerap terputus saat ibu berpindah dari bidan desa ke rumah sakit.",
          "Riwayat USG terdokumentasi rapi sehingga tim rujukan dapat bertindak cepat dan akurat saat persalinan tiba.",
        ],
        [
          "Jejaring Rujukan Cepat & BPJS",
          "Keluarga bingung langkah berikutnya ketika ditemukan kelainan pada hasil pemeriksaan kehamilan.",
          "Memutus keterlambatan mengambil keputusan dan keterlambatan tiba di fasilitas rujukan (Three Delays).",
        ],
      ],
    },
    whenToConsultTitle: "Sasaran Kunjungan CSR, Kewaspadaan Darurat & Pengajuan Mitra",
    routineEyebrow: "Sasaran & Mitra Program",
    routineHeading: "Siapa yang Dapat Mengajukan Kunjungan Melinda Voyage",
    routineIndications: [
      "Puskesmas dan jaringan Pustu di Kota maupun Kabupaten Kediri yang ingin memperluas cakupan USG ibu hamil di wilayah binaannya.",
      "Bidan desa, bidan koordinator, dan posyandu yang memiliki ibu hamil belum pernah menjalani USG atau memiliki keterbatasan akses transportasi.",
      "Pemerintah desa, PKK, lembaga sosial, serta komunitas keluarga yang mengadakan bakti sosial kesehatan ibu dan anak.",
      "Ibu hamil trimester pertama, kedua, maupun ketiga di lokasi mitra kegiatan yang membutuhkan evaluasi perkembangan janin dan edukasi persalinan aman.",
    ],
    urgentEyebrow: "Prioritas Keselamatan",
    urgentHeading: "Tanda Bahaya yang Tidak Boleh Menunggu Jadwal Kunjungan",
    urgentRedFlags: [
      "Perdarahan dari jalan lahir pada usia kehamilan berapa pun: segera menuju IGD 24 Jam RSIA Melinda (0354-691016).",
      "Gerakan janin terasa berkurang drastis atau berhenti pada kehamilan trimester akhir.",
      "Sakit kepala hebat, pandangan kabur, nyeri ulu hati, bengkak mendadak pada wajah/tangan, atau kejang.",
      "Air ketuban pecah atau merembes sebelum waktunya, demam tinggi, maupun kontraksi teratur sebelum 37 minggu.",
    ],
    preparationEyebrow: "Alur Kemitraan CSR",
    preparationTitle: "Cara Mengajukan Jadwal Kunjungan Melinda Voyage",
    preparationSteps: [
      "Hubungi Humas atau WhatsApp Admission RSIA Melinda DHAI Kediri (+62 811-3650-101) untuk menyampaikan usulan lokasi, estimasi jumlah ibu hamil, dan rencana tanggal kegiatan.",
      "Koordinasikan ruang pemeriksaan tertutup yang layak, sumber listrik pendukung, dan daftar peserta bersama bidan koordinator atau kader setempat.",
      "Ingatkan setiap ibu hamil peserta untuk membawa Buku KIA, KTP, kartu JKN/BPJS Kesehatan, serta mengenakan pakaian dua potong agar pemeriksaan nyaman.",
      "Setelah kegiatan selesai, tim RSIA Melinda menyerahkan rekap temuan risiko tinggi kepada bidan/puskesmas mitra guna pemantauan rujukan lanjutan.",
    ],
    faqs: [
      {
        id: "voyage-1",
        category: "Program CSR & Biaya",
        question: "Apakah pemeriksaan USG melalui Melinda Voyage benar-benar gratis bagi ibu hamil peserta mitra?",
        answer:
          "Ya. Melinda Voyage merupakan bagian dari program tanggung jawab sosial (CSR) RSIA Melinda DHAI Kediri sehingga pemeriksaan USG lapangan bagi ibu hamil yang terdaftar melalui kegiatan puskesmas, desa, atau komunitas mitra diberikan secara gratis.",
      },
      {
        id: "voyage-2",
        category: "Dampak AKI & AKB",
        question: "Bagaimana pemeriksaan USG bergerak membantu menurunkan Angka Kematian Ibu dan Anak?",
        answer:
          "Sebagian besar komplikasi berat persalinan seperti perdarahan akibat plasenta previa, kelainan letak janin, gangguan pertumbuhan janin, atau preeklampsia dapat diantisipasi bila terdeteksi lebih awal. Dengan menghadirkan USG langsung ke masyarakat yang sulit mengakses rumah sakit, kasus risiko tinggi ditemukan lebih cepat dan dapat direncanakan persalinannya di fasilitas yang siap menangani kegawatdaruratan.",
      },
      {
        id: "voyage-3",
        category: "Pelaksana Medis",
        question: "Siapa yang melakukan pemeriksaan USG dalam kegiatan Melinda Voyage?",
        answer:
          "Pemeriksaan dilaksanakan langsung oleh dokter spesialis obstetri dan ginekologi (Sp.OG) bersama tim bidan RSIA Melinda DHAI Kediri yang berkolaborasi dengan bidan desa serta petugas puskesmas setempat.",
      },
      {
        id: "voyage-4",
        category: "Tindak Lanjut Risiko Tinggi",
        question: "Apa yang dilakukan jika hasil USG lapangan menemukan kondisi kehamilan risiko tinggi?",
        answer:
          "Dokter langsung menjelaskan kondisi tersebut kepada ibu dan bidan pendamping, mencatat rekomendasi klinis di Buku KIA, serta membantu koordinasi rujukan berjenjang (termasuk melalui jalur BPJS Kesehatan maupun Rujukan Cepat RSIA Melinda) agar ibu mendapatkan penanganan lanjutan secara tepat waktu.",
      },
      {
        id: "voyage-5",
        category: "Cara Mengundang",
        question: "Bagaimana cara puskesmas, desa, atau komunitas mengundang tim Melinda Voyage?",
        answer:
          "Perwakilan puskesmas, bidan koordinator, perangkat desa, atau pengurus komunitas di wilayah Kediri Raya dapat menghubungi WhatsApp resmi RSIA Melinda (+62 811-3650-101) untuk penyelarasan jadwal kunjungan, kesiapan lokasi, dan pendataan jumlah peserta ibu hamil.",
      },
    ],
    referencesEyebrow: "Referensi Kebijakan Kesehatan Ibu & Anak",
    references: [
      {
        organization: "Kementerian Kesehatan RI",
        title: "Pedoman Pelayanan Antenatal Terpadu Edisi Ketiga & Kebijakan Pemeriksaan ANC 6 Kali (Termasuk USG oleh Dokter)",
        year: "2020/2024",
      },
      {
        organization: "World Health Organization (WHO)",
        title: "WHO Recommendations on Antenatal Care for a Positive Pregnancy Experience (Early Ultrasound Before 24 Weeks)",
        year: "2016/2024",
      },
      {
        organization: "Perkumpulan Obstetri dan Ginekologi Indonesia (POGI)",
        title: "Kerangka Deteksi Dini Risiko Tinggi Obstetri dan Percepatan Penurunan Angka Kematian Ibu & Perinatal",
        year: "2023/2025",
      },
    ],
    educationalNotice:
      "Informasi mengenai program CSR Melinda Voyage pada halaman ini bersifat edukatif dan informatif untuk kemitraan kesehatan masyarakat. Untuk keluhan gawat darurat kehamilan yang membutuhkan penanganan seketika, segera hubungi IGD 24 Jam RSIA Melinda DHAI Kediri (0354-691016).",
  },

  "pelatihan-usg-dasar": {
    key: "pelatihan-usg-dasar",
    eyebrow: "Penguatan Kompetensi Tenaga Kesehatan Primer",
    title: "Penjelasan Lengkap, Guna, dan Misi Pelatihan USG Dasar bagi Dokter Umum & Bidan",
    answerFirstSummary:
      "Pelatihan USG Dasar bagi Dokter Umum dan Bidan di RSIA Melinda DHAI Kediri adalah program penguatan keterampilan ultrasonografi obstetri dasar terbatas dengan porsi 70% praktik langsung terbimbing dokter spesialis kandungan. Program ini mendukung pelaksanaan ANC 6 kali Kemenkes RI, mempercepat penapisan kehamilan risiko tinggi di FKTP, serta memperkuat jejaring rujukan aman demi menurunkan Angka Kematian Ibu dan Bayi.",
    reviewedBy: "dr. Dibya Arfianda, Sp.OG., M.Ked.Klin. & dr. Ferdi Iskandar, S.H., M.Kn",
    lastReviewedIso: "2026-12-06",
    overviewParagraphs: [
      "Pelayanan antenatal di fasilitas kesehatan tingkat pertama (FKTP) seperti puskesmas, klinik pratama, dan praktik mandiri bidan merupakan pintu masuk utama pendampingan ibu hamil di Indonesia. Kebijakan Kementerian Kesehatan RI tentang pemeriksaan kehamilan minimal enam kali (ANC 6K) menuntut kesiapan tenaga kesehatan primer untuk melaksanakan skrining ultrasonografi obstetri dasar terbatas secara terarah pada trimester pertama dan trimester ketiga.",
      "Pelatihan USG Dasar RSIA Melinda DHAI Kediri dirancang secara khusus agar dokter umum dan bidan memperoleh pemahaman klinis yang aplikatif sekaligus jam terbang praktik yang memadai. Dengan komposisi 70% praktik hands-on langsung pada simulator dan pasien model di dalam kelas kelompok kecil, peserta dibimbing langsung oleh dokter spesialis obstetri dan ginekologi (Sp.OG) mulai dari pengenalan tombol mesin USG, cara memegang probe yang tepat, hingga menghasilkan bidang potong anatomi standar yang dapat dipercaya.",
      "Guna utama pelatihan ini adalah meningkatkan ketepatan penapisan awal kehamilan di faskes primer, meliputi konfirmasi kehamilan intrauterin, penentuan usia gestasi yang akurat, verifikasi denyut jantung dan jumlah janin, pengenalan presentasi janin, penilaian awal posisi plasenta, serta estimasi kecukupan air ketuban. Keterampilan tersebut membantu tenaga kesehatan mengenali penyulit lebih dini sehingga tidak terjadi keterlambatan rujukan ketika ibu mendekati waktu persalinan.",
      "Misi RSIA Melinda DHAI Kediri menyelenggarakan program ini adalah memperkuat ekosistem kesehatan ibu dan anak di Kediri Raya secara menyeluruh dari hulu ke hilir. Rumah sakit rujukan hanya akan bekerja optimal bila garda terdepan di puskesmas dan klinik mitra memiliki kompetensi skrining yang kuat, memahami batas kewenangan USG dasar terbatas, serta terhubung dalam bahasa klinis dan alur rujukan yang selaras bersama tim dokter spesialis RSIA Melinda.",
    ],
    clinicalPillarsEyebrow: "Kurikulum, Guna & Misi Pelatihan",
    clinicalPillarsTitle: "Empat Pilar Pembelajaran Pelatihan USG Dasar RSIA Melinda",
    clinicalPillars: [
      {
        code: "01",
        phase: "Landasan Kebijakan & Misi",
        title: "Menjawab Kebutuhan ANC 6 Kali & Percepatan Penurunan AKI-AKB",
        summary:
          "Menyelaraskan kapasitas dokter umum dan bidan di FKTP dengan standar skrining maternal nasional agar setiap ibu hamil mendapatkan evaluasi dasar yang tepat waktu.",
        points: [
          "Mendukung implementasi skrining USG trimester pertama (K1) dan trimester ketiga (K5) sesuai kebijakan Kemenkes RI.",
          "Menjembatani kesenjangan keterampilan antara ketersediaan alat USG di faskes primer dan kecakapan operasional di lapangan.",
          "Memperkuat komunikasi klinis antara FKTP pengirim dan rumah sakit rujukan untuk keselamatan ibu serta bayi baru lahir.",
          "Menanamkan budaya keselamatan akustik (prinsip ALARA) dan etika komunikasi hasil skrining kepada pasien.",
        ],
      },
      {
        code: "02",
        phase: "Teori & Knobologi Terapan",
        title: "Penguasaan Fisika Dasar, Probe & Optimasi Citra",
        summary:
          "Materi teori disusun ringkas dan fokus pada praktik harian agar peserta mampu menghasilkan gambar USG yang tajam dan mudah dibaca pada berbagai kondisi tubuh ibu.",
        points: [
          "Prinsip dasar gelombang ultrasonografi, kedalaman fokus (depth), penguatan sinyal (gain), dan pengaturan TGC.",
          "Orientasi bidang potong sagital, transversal, dan koronal serta teknik manipulasi probe (sliding, tilting, rotating, fanning).",
          "Pengenalan artefak umum pada citra USG agar tidak keliru menafsirkan bayangan normal sebagai kelainan.",
          "Standarisasi pencatatan hasil USG dasar pada rekam medis dan Buku KIA.",
        ],
      },
      {
        code: "03",
        phase: "70% Praktik Hands-On Terbimbing",
        title: "Kelas Kelompok Kecil Langsung Bersama Dokter Sp.OG",
        summary:
          "Sebagian besar durasi pelatihan dialokasikan untuk praktik langsung agar setiap peserta benar-benar terampil memegang probe dan melakukan pengukuran mandiri.",
        points: [
          "Latihan identifikasi kantung gestasi (GS), yolk sac, panjang kepala-bokong (CRL), dan detak jantung janin (DJJ) trimester awal.",
          "Praktik pengukuran biometri dasar janin (BPD, HC, AC, FL) untuk memperkirakan usia kehamilan dan taksiran berat janin.",
          "Latihan konfirmasi jumlah janin, presentasi kepala/sungsang/lintang, lokasi plasenta, dan penilaian kantong cairan ketuban (SDP/AFI).",
          "Umpan balik langsung (real-time coaching) dari dokter Sp.OG terhadap posisi tangan, sudut probe, dan akurasi kaliper pengukuran.",
        ],
      },
      {
        code: "04",
        phase: "Batas Kewenangan & Rujukan",
        title: "Tahu Kapan Memantau di FKTP dan Kapan Wajib Merujuk Sp.OG",
        summary:
          "Kompetensi terpenting USG dasar terbatas adalah mengenali tanda kecurigaan klinis tanpa melampaui batas kewenangan diagnostik.",
        points: [
          "Pemetaan jelas lingkup USG obstetri dasar terbatas bagi dokter umum dan asistensi/pemahaman skrining bagi bidan sesuai regulasi.",
          "Daftar temuan merah yang wajib segera dirujuk ke dokter Sp.OG: kecurigaan kehamilan ektopik, perdarahan trimester awal, plasenta menutupi jalan lahir, malpresentasi akhir kehamilan, atau oligohidramnion.",
          "Pembahasan studi kasus nyata dari praktik harian peserta di puskesmas, klinik, dan praktik mandiri.",
          "Integrasi peserta ke jejaring koordinasi Rujukan Cepat 1 halaman RSIA Melinda DHAI Kediri.",
        ],
      },
    ],
    referenceTable: {
      eyebrow: "Silabus & Target Kompetensi",
      title: "Modul Inti Pelatihan USG Dasar bagi Dokter Umum & Bidan",
      caption:
        "Disusun mengacu pada kerangka pelatihan USG obstetri dasar terbatas Kemenkes RI, POGI, dan panduan pendidikan dasar ISUOG.",
      headers: ["Modul Pelatihan", "Fokus Materi & Praktik", "Target Keterampilan Peserta"],
      rows: [
        [
          "Modul 1 · Dasar & Knobologi",
          "Prinsip fisika USG, keamanan akustik ALARA, fungsi tombol utama, dan teknik orientasi probe.",
          "Mampu mengoperasikan mesin USG secara mandiri dan mengoptimalkan kualitas citra dasar.",
        ],
        [
          "Modul 2 · Trimester Pertama",
          "Identifikasi kehamilan intrauterin, kantung gestasi, embrio, DJJ, dan pengukuran CRL.",
          "Mampu mengonfirmasi lokasi kehamilan, jumlah janin, viabilitas awal, dan usia gestasi akurat.",
        ],
        [
          "Modul 3 · Biometri & Presentasi",
          "Bidang potong standar BPD, HC, AC, FL serta penentuan presentasi kepala, sungsang, atau lintang.",
          "Mampu melakukan pengukuran biometri dasar dengan penempatan kaliper yang konsisten.",
        ],
        [
          "Modul 4 · Plasenta & Cairan Ketuban",
          "Identifikasi letak plasenta terhadap ostium uteri dan evaluasi volume cairan ketuban dasar.",
          "Mampu mendeteksi kecurigaan plasenta letak rendah, oligohidramnion, atau polihidramnion.",
        ],
        [
          "Modul 5 · Batas Wewenang & Rujukan",
          "Studi kasus tanda bahaya obstetri, pencatatan Buku KIA, dan komunikasi rujukan ke Sp.OG.",
          "Mampu menyusun rujukan tepat waktu yang informatif ke poliklinik maupun IGD 24 Jam.",
        ],
      ],
    },
    whenToConsultTitle: "Sasaran Peserta, Indikasi Rujukan Wajib & Alur Pendaftaran",
    routineEyebrow: "Sasaran & Manfaat Peserta",
    routineHeading: "Tenaga Kesehatan yang Tepat Mengikuti Pelatihan Ini",
    routineIndications: [
      "Dokter umum di puskesmas, klinik pratama, atau rumah sakit daerah yang melaksanakan pemeriksaan ANC dan skrining USG obstetri dasar terbatas.",
      "Bidan koordinator, bidan puskesmas, dan bidan praktik mandiri yang ingin memperdalam pemahaman pembacaan citra USG dasar, asistensi, dan ketepatan rujukan maternal.",
      "Fasilitas kesehatan tingkat pertama yang baru menerima atau menyiapkan perangkat USG dan membutuhkan pembekalan operasional terstruktur bagi tim klinisnya.",
      "Tenaga kesehatan primer di wilayah Kediri Raya yang ingin bergabung dalam jejaring kolaborasi rujukan ibu dan anak bersama RSIA Melinda DHAI Kediri.",
    ],
    urgentEyebrow: "Indikasi Rujukan Klinis",
    urgentHeading: "Temuan USG Lapangan yang Wajib Segera Dirujuk ke Sp.OG / IGD",
    urgentRedFlags: [
      "Kecurigaan kehamilan ektopik terganggu (nyeri perut hebat, perdarahan, tidak tampak kantung gestasi intrauterin disertai cairan bebas).",
      "Plasenta menutupi jalan lahir (plasenta previa) atau kecurigaan solusio plasenta, terutama bila disertai perdarahan.",
      "Tidak terdengarnya atau melambatnya denyut jantung janin, berkurangnya gerakan janin, maupun kecurigaan gawat janin.",
      "Kelainan letak janin (melintang/sungsang) menjelang persalinan, kehamilan kembar, cairan ketuban sangat sedikit, atau kecurigaan kelainan struktur janin.",
    ],
    preparationEyebrow: "Pendaftaran & Pelaksanaan",
    preparationTitle: "Alur Mengikuti Pelatihan USG Dasar RSIA Melinda",
    preparationSteps: [
      "Hubungi WhatsApp Admission RSIA Melinda DHAI Kediri (+62 811-3650-101) untuk menanyakan jadwal angkatan terdekat, kuota kelas, dan silabus pelatihan.",
      "Lakukan registrasi peserta perorangan maupun delegasi faskes (puskesmas atau klinik) sebelum kuota kelompok kecil terpenuhi.",
      "Pelajari bahan pengantar dasar anatomi obstetri dan siapkan contoh kasus lapangan dari faskes masing-masing untuk sesi diskusi bersama narasumber Sp.OG.",
      "Ikuti seluruh sesi teori, praktik hands-on 70%, serta evaluasi keterampilan untuk mendapatkan umpan balik kompetensi dari tim pembimbing.",
    ],
    faqs: [
      {
        id: "usg-train-1",
        category: "Peserta & Prasyarat",
        question: "Apakah peserta harus sudah pernah mengoperasikan mesin USG sebelumnya?",
        answer:
          "Tidak wajib. Pelatihan dimulai dari pengenalan dasar fungsi tombol (knobologi), cara memegang probe, dan orientasi bidang gambar, sehingga sangat cocok bagi dokter umum maupun bidan yang baru memulai maupun yang ingin menyegarkan keterampilan praktik.",
      },
      {
        id: "usg-train-2",
        category: "Porsi Praktik",
        question: "Mengapa pelatihan ini menekankan 70% praktik langsung dalam kelompok kecil?",
        answer:
          "Keterampilan USG sangat bergantung pada koordinasi tangan dan mata (hand-eye coordination) dalam mencari bidang potong anatomi yang benar. Dengan membatasi jumlah peserta dalam kelas kecil dan menyediakan 70% waktu hands-on bersama dokter Sp.OG, setiap peserta mendapat kesempatan memegang probe dan dikoreksi secara langsung.",
      },
      {
        id: "usg-train-3",
        category: "Kewenangan Klinis",
        question: "Bagaimana batasan kewenangan pemeriksaan USG bagi dokter umum dan bidan setelah pelatihan?",
        answer:
          "Pelatihan menekankan kepatuhan penuh terhadap regulasi kompetensi nasional. Dokter umum dibekali keterampilan skrining USG obstetri dasar terbatas di FKTP sesuai pedoman Kemenkes RI, sedangkan bidan dibekali pemahaman klinis, asistensi, dan ketajaman mengenali tanda risiko untuk rujukan. Diagnosis kelainan fetomaternal dan tata laksana kehamilan risiko tinggi tetap menjadi kewenangan dokter Sp.OG.",
      },
      {
        id: "usg-train-4",
        category: "Kolaborasi Instansi",
        question: "Apakah puskesmas atau klinik dapat mendaftarkan tim secara kolektif?",
        answer:
          "Ya. Puskesmas, klinik pratama, organisasi profesi lokal, maupun dinas terkait dapat mengajukan pendaftaran kolektif atau kerja sama kelas khusus melalui WhatsApp Admission RSIA Melinda DHAI Kediri (+62 811-3650-101).",
      },
      {
        id: "usg-train-5",
        category: "Jejaring Pasca-Pelatihan",
        question: "Apakah ada pendampingan alur rujukan setelah peserta menyelesaikan pelatihan?",
        answer:
          "Ya. Peserta dan faskes asal dapat langsung memanfaatkan jalur koordinasi Rujukan Cepat 1 halaman serta komunikasi siaga IGD 24 Jam RSIA Melinda DHAI Kediri apabila menemukan pasien ibu hamil berisiko tinggi yang memerlukan evaluasi dokter Sp.OG maupun kesiapan Kamar Bersalin dan NICU.",
      },
    ],
    referencesEyebrow: "Referensi Standar Pendidikan & Pelayanan Antenatal",
    references: [
      {
        organization: "Kementerian Kesehatan RI",
        title: "Pedoman Pelayanan Antenatal Terpadu & Kurikulum Pelatihan Pelayanan ANC dan Penggunaan USG Dasar Obstetri Terbatas bagi Dokter di FKTP",
        year: "2022/2024",
      },
      {
        organization: "International Society of Ultrasound in Obstetrics and Gynecology (ISUOG)",
        title: "ISUOG Education Committee Recommendations for Basic Training in Obstetric and Gynecological Ultrasound",
        year: "2023/2024",
      },
      {
        organization: "Perkumpulan Obstetri dan Ginekologi Indonesia (POGI)",
        title: "Standar Kompetensi Skrining Obstetri Dasar & Sistem Rujukan Maternal Perinatal Berjenjang",
        year: "2023/2025",
      },
    ],
    educationalNotice:
      "Informasi pelatihan USG dasar pada halaman ini bersifat edukatif mengenai program penguatan kapasitas tenaga kesehatan RSIA Melinda DHAI Kediri. Pelaksanaan pemeriksaan klinis di fasilitas kesehatan tetap mengikuti regulasi kewenangan profesi yang berlaku; untuk koordinasi rujukan darurat hubungi IGD 24 Jam RSIA Melinda DHAI Kediri (0354-691016).",
  },
};

export function getClinicalGuideByCoeSlug(slug: string): ClinicalUnitGuideData | undefined {
  switch (slug) {
    case "ibu-dan-anak":
      return UNIT_CLINICAL_GUIDES["persalinan-eracs"];
    case "obgyn-fetomaternal":
      return UNIT_CLINICAL_GUIDES["obgyn-usg4d"];
    case "anak-perinatologi":
      return UNIT_CLINICAL_GUIDES["nicu-anak"];
    case "penyakit-dalam":
      return UNIT_CLINICAL_GUIDES["penyakit-dalam"];
    case "laktasi-nutrisi":
      return UNIT_CLINICAL_GUIDES["konseling-laktasi"];
    case "diagnostik-nipt":
      return UNIT_CLINICAL_GUIDES["skrining-m-nipt-hpv"];
    default:
      return undefined;
  }
}

export function getClinicalGuideByMcuSlug(slug: string): ClinicalUnitGuideData | undefined {
  switch (slug) {
    case "mcu-primecare-penyakit-dalam":
    case "mcu-prakonsepsi-komorbid-maternal":
      return UNIT_CLINICAL_GUIDES["penyakit-dalam"];
    case "usg-4d-dan-fetomaternal":
      return UNIT_CLINICAL_GUIDES["obgyn-usg4d"];
    case "persalinan-nyaman-eracs-dan-normal":
      return UNIT_CLINICAL_GUIDES["persalinan-eracs"];
    case "hay-melinda-antar-obat":
      return UNIT_CLINICAL_GUIDES["hay-melinda-antar-obat"];
    case "baby-newborn-photography":
      return UNIT_CLINICAL_GUIDES["baby-newborn-photography"];
    case "dapur-sehat-jawa":
      return UNIT_CLINICAL_GUIDES["dapur-sehat-jawa"];
    case "vaksinasi-anak-idai-dan-ibu-hamil":
      return UNIT_CLINICAL_GUIDES["vaksinasi-anak-hamil"];
    case "laboratorium-pk-dan-radiologi-24-jam":
      return UNIT_CLINICAL_GUIDES["lab-radiologi-24jam"];
    case "skrining-genetik-m-nipt-hpv":
      return UNIT_CLINICAL_GUIDES["skrining-m-nipt-hpv"];
    case "melinda-voyage-outreach":
      return UNIT_CLINICAL_GUIDES["melinda-voyage"];
    case "pelatihan-usg-klinis":
      return UNIT_CLINICAL_GUIDES["pelatihan-usg-dasar"];
    default:
      return undefined;
  }
}
