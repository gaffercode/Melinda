// Single Source of Truth (SSOT) for comprehensive, evidence-based Indonesian clinical guides
// covering the 5 flagship clinical service pages of RSIA Melinda DHAI Kediri.
// All content is strictly educational and non-diagnostic per SAFRS R3 boundaries.

export type UnitGuideKey =
  | "persalinan-eracs"
  | "obgyn-usg4d"
  | "nicu-anak"
  | "penyakit-dalam"
  | "konseling-laktasi";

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
  overviewParagraphs: readonly string[];
  clinicalPillarsTitle: string;
  clinicalPillarsEyebrow: string;
  clinicalPillars: readonly UnitGuidePillar[];
  referenceTable: UnitGuideTable;
  whenToConsultTitle: string;
  routineIndications: readonly string[];
  urgentRedFlags: readonly string[];
  preparationTitle: string;
  preparationSteps: readonly string[];
  faqs: readonly UnitGuideFaq[];
  references: readonly UnitGuideReference[];
  educationalNotice: string;
}

export const UNIT_CLINICAL_GUIDES: Record<UnitGuideKey, ClinicalUnitGuideData> = {
  "persalinan-eracs": {
    key: "persalinan-eracs",
    eyebrow: "Standar Klinis Persalinan & Pemulihan Cepat",
    title: "Pendekatan Terpadu Persalinan Normal 24 Jam dan SC ERACS",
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
    default:
      return undefined;
  }
}

export function getClinicalGuideByMcuSlug(slug: string): ClinicalUnitGuideData | undefined {
  switch (slug) {
    case "usg-4d-dan-fetomaternal":
      return UNIT_CLINICAL_GUIDES["obgyn-usg4d"];
    case "persalinan-nyaman-eracs-dan-normal":
      return UNIT_CLINICAL_GUIDES["persalinan-eracs"];
    default:
      return undefined;
  }
}
