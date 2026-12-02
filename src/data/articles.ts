// Single Source of Truth (SSOT) for RSIA Melinda DHAI Kediri Medical Articles, Family Stories, Insurance Partners & FAQs.

export const ARTICLE_CATEGORIES = [
  "Kehamilan",
  "Kesehatan Anak",
  "Persalinan",
  "Medical Check-Up",
  "Penyakit Dalam",
] as const;

export type ArticleBlock =
  | { kind: "paragraph" | "quote"; text: string }
  | { kind: "heading"; level: 2 | 3 | 4; id: string; text: string }
  | { kind: "list"; ordered: boolean; items: string[] };

export interface HealthArticle {
  slug: string;
  title: string;
  seoTitle: string;
  category: (typeof ARTICLE_CATEGORIES)[number];
  author: string;
  reviewedBy: string;
  publishedAtIso: string;
  lastReviewedIso: string;
  readMinutes: number;
  heroImage: string;
  excerpt: string;
  answerFirstSummary: string;
  blocks: ArticleBlock[];
  editorialNote?: string;
  editorialSources?: { label: string; href: string }[];
}

export interface CareCommitment {
  slug: string;
  attribution: string;
  role: string;
  coeLabel: string;
  headline: string;
  summary: string;
}

export interface InsurancePartnerDetail {
  name: string;
  code: string;
  ri: boolean;
  rj: boolean;
  via: "AdMedika";
}

export const HEALTH_ARTICLES: readonly HealthArticle[] = [
  {
    slug: "red-flag-pada-kehamilan",
    title: "Menjelang Hari Bahagia: Tanda Bahaya Trimester Akhir yang Kerap Dianggap “Bawaan Hamil”",
    seoTitle: "Tanda Bahaya Trimester Akhir Kehamilan | RSIA Melinda",
    category: "Kehamilan",
    readMinutes: 5,
    heroImage: "/media/blog/melinda-kehamilan.webp",
    author: "dr. Dibya Arfianda, Sp.OG., M.Ked.Klin.",
    reviewedBy: "dr. Ferdi Iskandar, S.H., M.Kn",
    publishedAtIso: "2026-11-20",
    lastReviewedIso: "2026-12-03",
    excerpt: "Artikel ini membahas perubahan gerak janin, perdarahan, dan rembesan cairan menjelang persalinan, serta alasan keluhan tersebut perlu diperiksa.",
    answerFirstSummary: "Pada trimester akhir kehamilan di atas 28 minggu, lima tanda bahaya wajib diperiksa segera ke dokter kandungan atau IGD 24 jam: gerakan janin berkurang atau berubah pola, bengkak mendadak disertai pusing dan pandangan kabur, rembesan air ketuban, perdarahan merah segar, serta kontraksi teratur sebelum 37 minggu atau demam di atas 38 °C.",
    editorialNote: "Bila gerak janin berkurang, berhenti, atau berubah dari pola biasanya, segera hubungi layanan bersalin atau IGD. Jangan menunggu hitungan gerak tertentu.",
    editorialSources: [
      {
        label: "NHS · Gerak janin",
        href: "https://www.nhs.uk/pregnancy/keeping-well/your-babys-movements/"
      }
    ],
    blocks: [
      {
        kind: "paragraph",
        text: "Memasuki trimester ketiga kehamilan—terutama saat usia kandungan mulai melewati 28 minggu—hari-hari biasanya diwarnai oleh perasaan yang campur aduk. Di satu sisi, ada rasa antusias yang membuncah menanti pertemuan pertama dengan buah hati. Di sisi lain, fisik ibu mulai menanggung beban yang tak ringan: punggung mulai terasa ngilu, tidur serba salah posisi, napas terasa sedikit lebih pendek, dan kaki mudah lelah."
      },
      {
        kind: "paragraph",
        text: "Dalam fase melelahkan ini, wajar sekali jika banyak ibu hamil menganggap keluhan fisik apa pun sebagai hal yang lumrah. Ucapan seperti, “Ah, namanya juga lagi hamil besar, wajar kalau lemas dan pegal-pegal,” sering kali terlontar dari lingkungan sekitar."
      },
      {
        kind: "paragraph",
        text: "Namun, ada batas tipis antara ketidaknyamanan biasa akibat adaptasi tubuh dengan sinyal darurat yang sedang dikirimkan oleh janin atau plasenta. Tubuh seorang ibu memiliki caranya sendiri untuk memberi tahu ketika ada sesuatu yang tidak beres."
      },
      {
        kind: "paragraph",
        text: "Berikut adalah lima tanda bahaya di trimester akhir yang paling sering dianggap sepele, padahal membutuhkan pemeriksaan medis segera."
      },
      {
        kind: "heading",
        level: 2,
        id: "1-bayinya-sudah-sempit-di-dalam-wajar-diam-saja",
        text: "1. “Bayinya Sudah Sempit di Dalam, Wajar Diam Saja”"
      },
      {
        kind: "paragraph",
        text: "Ini adalah salah satu mitos paling umum yang masih sering kita jumpai. Banyak calon orang tua percaya bahwa semakin besar ukuran janin, ia akan semakin “malas” bergerak karena ruang rahim sudah penuh sesak."
      },
      {
        kind: "paragraph",
        text: "Secara medis, anggapan ini keliru."
      },
      {
        kind: "paragraph",
        text: "Memang benar, pola gerakan janin akan berubah. Jika di trimester kedua gerakannya terasa seperti jungkir balik atau menendang bebas, di trimester akhir gerakannya lebih terasa seperti menggeliat, meregang, atau menyikut dinding perut. Namun, frekuensi dan kekuatannya tidak boleh melemah drastis."
      },
      {
        kind: "list",
        ordered: false,
        items: [
          "Aturan praktisnya: Janin yang sehat umumnya bergerak aktif minimal 10 kali dalam kurun waktu 12 jam (atau minimal 4 kali gerakan tegas dalam 1 jam setelah ibu makan dan beristirahat miring ke kiri).",
          "Kapan harus waspada? Jika si kecil mendadak tidak merespons ketukan lembut, tidak aktif bergerak seperti biasanya, atau gerakannya turun secara mencolok dalam rentang beberapa jam, jangan tunggu jadwal periksa minggu depan. Penurunan gerak janin adalah mekanisme alami janin untuk menghemat energi saat asupan oksigen atau nutrisi melalui plasenta mulai terganggu (fetal distress)."
        ]
      },
      {
        kind: "heading",
        level: 2,
        id: "2-pusing-yang-tak-kunjung-reda-pandangan-silau-dan-cincin-yang-mendadak-sempit",
        text: "2. Pusing yang Tak Kunjung Reda, Pandangan Silau, dan Cincin yang Mendadak Sempit"
      },
      {
        kind: "paragraph",
        text: "Sedikit pembengkakan di pergelangan kaki di penghujung hari adalah hal wajar karena pembuluh darah balik di panggul tertekan oleh beban rahim. Pembengkakan ini biasanya mereda begitu kaki diangkat atau setelah istirahat semalaman."
      },
      {
        kind: "paragraph",
        text: "Namun, perhatikan jika bengkak tersebut muncul mendadak dan menjalar ke area yang tidak biasa:"
      },
      {
        kind: "list",
        ordered: false,
        items: [
          "Wajah dan kelopak mata terlihat sembap saat bangun tidur.",
          "Jari-jari tangan membengkak tegang hingga cincin pernikahan tidak bisa dilepaskan.",
          "Disertai sakit kepala berdenyut hebat yang tidak mempan dengan istirahat biasa.",
          "Pandangan berkunang-kunang, melihat kilatan cahaya (scotoma), atau nyeri tajam di ulu hati tepat di bawah tulang rusuk."
        ]
      },
      {
        kind: "paragraph",
        text: "Kombinasi gejala ini merupakan alarm merah dari Preeklamsia—kondisi komplikasi tekanan darah tinggi dalam kehamilan yang dapat memengaruhi kerja ginjal, hati, hingga memicu kejang bila tidak tertangani. Jika Anda atau pasangan merasakan tanda-tanda ini, segera kunjungi fasilitas kesehatan untuk memeriksa tekanan darah dan kadar protein urine."
      },
      {
        kind: "heading",
        level: 2,
        id: "3-merasa-sering-mengompol-tanpa-sadar",
        text: "3. Merasa Sering Mengompol Tanpa Sadar"
      },
      {
        kind: "paragraph",
        text: "Seiring bertambahnya berat janin, kepalanya akan turun dan menekan kandung kemih. Tidak heran bila ibu hamil kerap tidak sengaja mengompol sedikit (inkontinensia urine) saat batuk, bersin, atau tertawa geli."
      },
      {
        kind: "paragraph",
        text: "Masalahnya, banyak ibu hamil yang tidak menyadari bahwa cairan yang keluar dari jalan lahir bukanlah air seni, melainkan rembesan air ketuban."
      },
      {
        kind: "paragraph",
        text: "Bagaimana cara membedakannya secara sederhana di rumah?"
      },
      {
        kind: "list",
        ordered: true,
        items: [
          "Daya tahan otot: Air seni biasanya bisa ditahan dengan mengencangkan otot panggul bawah (otot kegel). Air ketuban sama sekali tidak bisa ditahan dan akan terus merembes perlahan membasahi pakaian dalam.",
          "Aroma dan warna: Air seni memiliki aroma khas pesing/amonia dan berwarna kekuningan. Sebaliknya, air ketuban bertekstur encer bening (atau kadang berbau manis-amis yang khas), tidak berlendir pekat seperti keputihan normal."
        ]
      },
      {
        kind: "paragraph",
        text: "Rembesan sekecil apa pun menandakan bahwa selaput ketuban telah mengalami robekan. Bila dibiarkan terbuka, kuman dari saluran vagina dapat naik dan menyebabkan infeksi serius pada janin di dalam rahim. Tenaga medis di klinik atau IGD dapat memastikannya dengan mudah menggunakan kertas lakmus khusus."
      },
      {
        kind: "heading",
        level: 2,
        id: "4-bercak-darah-segar-di-luar-waktu-yang-seharusnya",
        text: "4. Bercak Darah Segar di Luar Waktu yang Seharusnya"
      },
      {
        kind: "paragraph",
        text: "Menjelang proses persalinan pada usia kehamilan cukup bulan (di atas 37 minggu), keluar lendir bercampur sedikit semburat darah (bloody show) adalah pertanda leher rahim mulai melunak dan membuka."
      },
      {
        kind: "paragraph",
        text: "Namun, yang perlu diwaspadai adalah keluarnya darah merah segar, baik hanya berupa flek berulang maupun aliran seperti haid, terutama jika usia kandungan belum cukup bulan."
      },
      {
        kind: "paragraph",
        text: "Kondisi ini tidak boleh ditunda penanganannya karena berpotensi menandakan masalah pada plasenta (ari-ari):"
      },
      {
        kind: "list",
        ordered: false,
        items: [
          "Plasenta Previa: Ari-ari menanam di bagian bawah rahim hingga menutupi sebagian atau seluruh jalan lahir. Biasanya ditandai dengan perdarahan merah segar tanpa disertai rasa nyeri.",
          "Solusio Plasenta: Sebagian ari-ari terlepas dari dinding rahim sebelum waktunya. Kondisi ini sering kali disertai dengan perut yang terasa tegang, kaku seperti papan, dan sangat nyeri."
        ]
      },
      {
        kind: "paragraph",
        text: "Keduanya merupakan kegawatdaruratan obstetri yang membutuhkan pemeriksaan USG dan pemantauan detak jantung janin segera di rumah sakit."
      },
      {
        kind: "heading",
        level: 2,
        id: "5-perut-kencang-yang-memiliki-pola-dan-demam-menggigil",
        text: "5. Perut Kencang yang Memiliki Pola dan Demam Menggigil"
      },
      {
        kind: "paragraph",
        text: "Menjelang akhir kehamilan, rahim kerap berlatih dengan memunculkan kontraksi palsu (Braxton Hicks). Ciri kontraksi palsu adalah durasinya singkat, muncul sesekali tanpa ritme teratur, dan biasanya mereda saat ibu minum segelas air hangat atau mengubah posisi duduk menjadi berbaring."
      },
      {
        kind: "paragraph",
        text: "Namun, waspadalah jika perut terasa kencang mengeras dengan ciri-ciri berikut sebelum usia kehamilan 37 minggu:"
      },
      {
        kind: "list",
        ordered: false,
        items: [
          "Muncul berulang dan memiliki pola yang semakin teratur (misalnya setiap 10–15 menit sekali).",
          "Rasa mulas menjalar dari punggung belakang ke perut bagian bawah.",
          "Intensitasnya semakin lama semakin kuat dan tidak hilang meski sudah beristirahat."
        ]
      },
      {
        kind: "paragraph",
        text: "Ini adalah tanda persalinan prematur. Terlebih lagi, jika keluhan ini disertai demam dengan suhu tubuh melebihi 38°C atau sensasi menggigil, kemungkinan telah terjadi infeksi sistemik yang membutuhkan terapi antibiotik dan evaluasi dokter sesegera mungkin."
      },
      {
        kind: "heading",
        level: 2,
        id: "pesan-untuk-suami-dan-pendamping-percayai-naluri-seorang-ibu",
        text: "Pesan untuk Suami dan Pendamping: Percayai Naluri Seorang Ibu"
      },
      {
        kind: "paragraph",
        text: "Dalam perjalanan kehamilan, naluri seorang ibu (mother's instinct) adalah alat pemantau yang sangat berharga. Sering kali seorang ibu tidak bisa menjelaskan secara rinci istilah medisnya, namun ia merasakan bahwa “ada yang tidak beres dengan tubuh saya atau gerak si kecil hari ini.”"
      },
      {
        kind: "paragraph",
        text: "Untuk para suami dan keluarga pendamping:"
      },
      {
        kind: "list",
        ordered: true,
        items: [
          "Jangan pernah meremehkan keluhan istri. Hindari respons seperti “Paling cuma kecapekan, dibawa tidur saja dulu.”",
          "Ketahui rute darurat. Pastikan Anda tahu lokasi IGD rumah sakit atau Puskesmas mampu PONED terdekat yang melayani persalinan 24 jam.",
          "Selalu siapkan Buku KIA dan dokumen identitas/asuransi di tempat yang mudah dijangkau saat harus berangkat tiba-tiba."
        ]
      },
      {
        kind: "paragraph",
        text: "Tidak ada istilah “berlebihan” atau “panik tanpa alasan” jika itu menyangkut keselamatan ibu dan calon buah hati. Lebih baik memeriksakan diri dan dokter menyatakan kondisinya aman, daripada terlambat mengambil tindakan untuk hal yang seharusnya bisa dicegah sejak awal."
      }
    ]
  },
  {
    slug: "demam-pada-anak",
    title: "Demam pada Anak: Kapan Cukup Dirawat di Rumah dan Kapan Harus ke IGD?",
    seoTitle: "Demam pada Anak: Rawat di Rumah atau ke IGD? | RSIA Melinda",
    category: "Kesehatan Anak",
    readMinutes: 6,
    heroImage: "/media/blog/melinda-demam-anak.webp",
    author: "dr. Hidayati Utami Dewi, Sp.A",
    reviewedBy: "dr. Ferdi Iskandar, S.H., M.Kn",
    publishedAtIso: "2026-11-20",
    lastReviewedIso: "2026-12-03",
    excerpt: "Bacaan untuk orang tua tentang cara mengamati kondisi anak saat demam, asupan cairan, dan tanda yang perlu diperiksakan.",
    answerFirstSummary: "Anak usia di atas 3 bulan yang tetap aktif, responsif, mau minum, dan buang air kecil teratur umumnya dapat dipantau di rumah dengan hidrasi cukup dan pakaian tipis. Segera bawa ke IGD bila bayi di bawah 3 bulan bersuhu 38 °C atau lebih, anak sesak napas, kejang, lemas berat, dehidrasi, atau demam lebih dari 72 jam.",
    editorialNote: "Bayi di bawah 3 bulan dengan suhu 38 °C atau lebih perlu segera diperiksa. NICE tidak menganjurkan menyeka tubuh dengan air hangat sebagai pengobatan demam.",
    editorialSources: [
      {
        label: "NICE · Demam pada anak",
        href: "https://www.nice.org.uk/guidance/ng143/chapter/Recommendations"
      }
    ],
    blocks: [
      {
        kind: "paragraph",
        text: "Pukul dua dini hari, lampu kamar tidur temaram, dan kening si kecil terasa membakar saat disentuh telapak tangan Anda. Termometer digital berbunyi nyaring, menampilkan angka 38,8°C."
      },
      {
        kind: "paragraph",
        text: "Bagi orang tua mana pun, momen seperti ini hampir selalu memicu kepanikan instan. Berbagai kekhawatiran berkecamuk di kepala: Apakah otaknya bisa rusak? Apakah anak saya akan kejang? Haruskah kita bergegas ke Instalasi Gawat Darurat (IGD) sekarang juga, atau ini masih aman dirawat di rumah?"
      },
      {
        kind: "paragraph",
        text: "Kepanikan orang tua saat menghadapi anak demam—yang di dunia medis kerap dikenal sebagai istilah fever phobia—adalah hal yang sangat manusiawi dan wajar. Kita ingin memberikan yang terbaik dan tercepat demi keselamatan buah hati kita."
      },
      {
        kind: "paragraph",
        text: "Namun, memahami apa yang sebenarnya terjadi di balik suhu tubuh yang melonjak dapat mengubah kecemasan yang membingungkan menjadi ketenangan yang penuh kesiapan. Mari kita pelajari bersama rambu-rambu praktisnya: kapan demam anak cukup dipantau dengan perawatan penuh kasih di rumah, dan kapan Anda harus segera menyalakan mesin kendaraan menuju rumah sakit."
      },
      {
        kind: "heading",
        level: 2,
        id: "mengubah-sudut-pandang-demam-sebenarnya-bukan-musuh",
        text: "Mengubah Sudut Pandang: Demam Sebenarnya Bukan Musuh"
      },
      {
        kind: "paragraph",
        text: "Langkah pertama untuk meredakan kepanikan adalah memahami bahwa demam bukanlah sebuah penyakit, melainkan sebuah mekanisme pertahanan tubuh yang luar biasa cerdas."
      },
      {
        kind: "paragraph",
        text: "Ketika virus atau bakteri masuk ke dalam tubuh anak, sel-sel kekebalan tubuh melepaskan zat kimia pembawa pesan (disebut pirogen). Sinyal ini diterima oleh hipotalamus—pusat pengatur suhu tubuh di otak—yang kemudian menaikkan \"setelan termostat\" internal tubuh."
      },
      {
        kind: "paragraph",
        text: "Mengapa tubuh sengaja melakukan ini?"
      },
      {
        kind: "list",
        ordered: true,
        items: [
          "Sebagian besar mikroorganisme patogen menyukai suhu tubuh normal (36,5°C−37,2°C) untuk berkembang biak dengan cepat. Suhu tubuh yang lebih hangat membuat virus dan bakteri kesulitan memperbanyak diri.",
          "Suhu yang lebih tinggi mengaktifkan dan mempercepat pergerakan sel darah putih serta antibodi untuk memburu kuman."
        ]
      },
      {
        kind: "paragraph",
        text: "Dengan kata lain, ketika anak Anda demam, itu adalah bukti bahwa sistem kekebalan tubuhnya sedang aktif bertarung. Demam itu sendiri tidak merusak otak; tubuh manusia memiliki batas pengatur keamanan alami yang mencegah suhu demam biasa akibat infeksi melampaui batas bahaya, kecuali pada kondisi sengatan panas ekstrem lingkungan (heatstroke)."
      },
      {
        kind: "heading",
        level: 2,
        id: "aturan-emas-pediatri-lihat-kondisi-anaknya-bukan-hanya-angka-termometer",
        text: "Aturan Emas Pediatri: \"Lihat Kondisi Anaknya, Bukan Hanya Angka Termometer\""
      },
      {
        kind: "paragraph",
        text: "Salah satu kekeliruan yang paling sering terjadi adalah orang tua hanya berfokus pada angka di layar termometer. Suhu 39°C pada anak yang masih bisa tertawa, menunjuk mainan, dan meneguk air putih sering kali jauh lebih aman daripada suhu 38°C pada bayi yang terbaring lemas lunglai dan tidak mau menatap mata Anda."
      },
      {
        kind: "paragraph",
        text: "Kuncinya terletak pada tingkat aktivitas, interaksi, dan status hidrasi anak, terutama setelah suhu tubuhnya diturunkan dengan obat pereda demam."
      },
      {
        kind: "heading",
        level: 2,
        id: "kategori-1-kapan-cukup-dirawat-dan-dipantau-di-rumah",
        text: "Kategori 1: Kapan Cukup Dirawat dan Dipantau di Rumah?"
      },
      {
        kind: "paragraph",
        text: "Anak umumnya aman dirawat di rumah apabila memenuhi kriteria berikut:"
      },
      {
        kind: "list",
        ordered: false,
        items: [
          "Responsif: Saat demam turun (atau bahkan saat demam), anak masih mau tersenyum, melakukan kontak mata, tertarik pada mainan favoritnya, dan merespons panggilan Anda.",
          "Cairan Masuk dengan Baik: Anak masih mau minum air putih, ASI, susu formula, atau kuah sup hangat.",
          "Buang Air Kecil Normal: Popok basah minimal setiap 4–6 jam sekali, atau anak buang air kecil dengan air seni yang berwarna jernih hingga kuning muda (tidak pekat).",
          "Napas Nyaman: Tidak ada napas yang tersengal-sengal cepat saat demamnya sudah mereda.",
          "Usia Anak di Atas 3 Bulan: Serta tidak memiliki riwayat penyakit kronis bawaan yang kompleks."
        ]
      },
      {
        kind: "heading",
        level: 3,
        id: "tips-praktis-perawatan-demam-di-rumah",
        text: "Tips Praktis Perawatan Demam di Rumah:"
      },
      {
        kind: "list",
        ordered: true,
        items: [
          "Jaga Hidrasi, Bukan Hanya Porsi Makan: Jangan terlalu cemas jika anak menolak nasi atau makanan padat selama 1–2 hari pertama. Fokus utama adalah cairan. Berikan cairan sedikit demi sedikit tetapi sering (sesendok demi sesendok) agar anak tidak mual.",
          "Pakaian yang Nyaman dan Bernapas: Hindari membungkus anak dengan selimut tebal atau pakaian berlapis-lapis wol. Pakaian tebal justru memerangkap panas di dalam tubuh dan membuat suhu melonjak lebih tinggi. Kenakan pakaian tipis berbahan katun yang menyerap keringat.",
          "Kompres Air Hangat (Tepid Water Sponge): Gunakan air hangat suam-suam kuku, bukan air dingin atau es. Kompres air es akan memicu pembuluh darah kulit menyempit (vasokonstriksi) dan membuat anak menggigil hebat, yang justru meningkatkan suhu inti tubuh. Usapkan kain basah hangat di area ketiak, leher, dan lipat paha.",
          "Obat Penurun Panas Sesuai Dosis Berat Badan: Parasetamol atau Ibuprofen (untuk anak usia di atas 6 bulan) diberikan dengan patokan berat badan anak, bukan sekadar rentang usia pada label kemasan. Tanyakan dosis tepat anak Anda kepada dokter atau apoteker. Tujuan utama obat ini bukan membuat suhu menjadi mutlak 36°C, melainkan membuat anak merasa lebih nyaman sehingga bisa beristirahat dan minum."
        ]
      },
      {
        kind: "heading",
        level: 2,
        id: "kategori-2-rambu-darurat-kapan-harus-segera-membawa-anak-ke-igd",
        text: "Kategori 2: Rambu Darurat — Kapan Harus Segera Membawa Anak ke IGD?"
      },
      {
        kind: "paragraph",
        text: "Segera hentikan observasi di rumah dan bawa anak ke IGD terdekat tanpa menunda jika Anda menemukan salah satu tanda bahaya (red flags) berikut:"
      },
      {
        kind: "heading",
        level: 3,
        id: "1-faktor-usia-yang-sangat-rentan-bayi-3-bulan",
        text: "1. Faktor Usia yang Sangat Rentan (Bayi < 3 Bulan)"
      },
      {
        kind: "list",
        ordered: false,
        items: [
          "Suhu tubuh ≥38°C pada bayi berusia di bawah 3 bulan (terutama di bawah 28 hari) adalah kondisi kegawatdaruratan medis. Sistem imun bayi baru lahir belum matang, dan demam dapat menjadi satu-satunya tanda infeksi bakteri serius. Bawa segera ke dokter tanpa memberi obat penurun panas terlebih dahulu."
        ]
      },
      {
        kind: "heading",
        level: 3,
        id: "2-tanda-bahaya-pada-pernapasan",
        text: "2. Tanda Bahaya pada Pernapasan"
      },
      {
        kind: "list",
        ordered: false,
        items: [
          "Napas anak terlihat sangat cepat, kembang kempis cuping hidung, atau dinding dada/iga tampak mencekung ke dalam setiap kali menarik napas (retraksi dinding dada).",
          "Terdengar suara mengorok, merintih (grunting) di setiap embusan napas, atau bibir/lidah tampak kebiruan (sianosis)."
        ]
      },
      {
        kind: "heading",
        level: 3,
        id: "3-tanda-bahaya-neurologis-dan-kesadaran",
        text: "3. Tanda Bahaya Neurologis dan Kesadaran"
      },
      {
        kind: "list",
        ordered: false,
        items: [
          "Letargi Berat: Anak sangat sulit dibangunkan, tidur terus-menerus, pandangan kosong, tidak mengenali orang tua, atau tidak menangis saat disuntik/ditepuk.",
          "Kejang: Terutama kejang pertama kali, kejang yang berlangsung lebih dari 5 menit, atau kejang yang terjadi berulang dalam satu periode demam.",
          "Kaku Kuduk: Anak meringis kesakitan dan menolak saat dagunya didekatkan ke arah dada.",
          "Menangis melengking terus-menerus dengan nada tinggi (high-pitched cry) yang tidak bisa ditenangkan sama sekali."
        ]
      },
      {
        kind: "heading",
        level: 3,
        id: "4-tanda-dehidrasi-nyata",
        text: "4. Tanda Dehidrasi Nyata"
      },
      {
        kind: "list",
        ordered: false,
        items: [
          "Tidak buang air kecil sama sekali lebih dari 6–8 jam.",
          "Mata terlihat sangat cekung, mulut dan lidah kering pecah-pecah.",
          "Menangis tanpa mengeluarkan air mata.",
          "Ubun-ubun kepala tampak mencekung ke dalam (pada bayi)."
        ]
      },
      {
        kind: "heading",
        level: 3,
        id: "5-ruam-kulit-tertentu",
        text: "5. Ruam Kulit Tertentu"
      },
      {
        kind: "list",
        ordered: false,
        items: [
          "Muncul bintik-bintik merah keunguan kecil di kulit yang tidak memudar saat Anda menekannya dengan bagian dasar gelas kaca bening (petechiae atau tanda pendarahan kulit)."
        ]
      },
      {
        kind: "heading",
        level: 3,
        id: "6-demam-berkepanjangan",
        text: "6. Demam Berkepanjangan"
      },
      {
        kind: "list",
        ordered: false,
        items: [
          "Demam berlangsung terus-menerus lebih dari 3 hari penuh (72 jam) tanpa tren perbaikan, meskipun anak tampak aktif di sela-sela demam."
        ]
      },
      {
        kind: "heading",
        level: 2,
        id: "percayalah-pada-naluri-anda-sebagai-orang-tua",
        text: "Percayalah pada Naluri Anda sebagai Orang Tua"
      },
      {
        kind: "paragraph",
        text: "Panduan klinis dan daftar tanda bahaya di atas adalah kompas penunjuk jalan. Namun, ada satu parameter penting yang tidak tertulis di buku teks kedokteran mana pun: intuisi orang tua (parental instinct)."
      },
      {
        kind: "paragraph",
        text: "Sebagai ayah atau ibu, Andalah yang paling mengenal suara tawa, tatapan mata, dan perangai harian anak Anda. Jika termometer hanya menunjukkan angka 38°C, tetapi hati kecil Anda merasa ada sesuatu yang sangat tidak beres dengan respons anak Anda, jangan ragu untuk memeriksakannya ke fasilitas kesehatan."
      },
      {
        kind: "paragraph",
        text: "Tenaga medis di klinik maupun IGD tidak akan pernah menyalahkan orang tua yang datang karena rasa khawatir dan kehati-hatian. Memastikan anak aman dan mendapatkan penanganan yang tepat jauh lebih penting daripada rasa sungkan. Tarik napas dalam-dalam, dampingi si kecil dengan pelukan tenang, dan mari hadapi demam ini dengan pengetahuan yang tepat."
      }
    ]
  },
  {
    slug: "pemulihan-pasca-caesar",
    title: "Mengurai Cemas Setelah Operasi: Mitos vs Fakta Pemulihan Pasca-Caesar dan Panduan Aktivitas Aman",
    seoTitle: "Mitos vs Fakta Pemulihan Pasca-Caesar | RSIA Melinda",
    category: "Persalinan",
    readMinutes: 5,
    heroImage: "/media/blog/melinda-pasca-caesar.webp",
    author: "dr. Dibya Arfianda, Sp.OG., M.Ked.Klin.",
    reviewedBy: "dr. Ferdi Iskandar, S.H., M.Kn",
    publishedAtIso: "2026-11-20",
    lastReviewedIso: "2026-12-03",
    excerpt: "Pelajari topik yang dapat dibahas dengan dokter sebelum pulang, mulai dari perawatan luka hingga kembali beraktivitas setelah operasi sesar.",
    answerFirstSummary: "Pemulihan pasca-operasi caesar modern mengutamakan mobilisasi dini bertahap dan asupan tinggi protein seperti ikan, telur, serta daging agar luka cepat menyatu. Kulit luar biasanya mengering dalam 1 sampai 2 minggu, namun rahim dan lapisan perut memerlukan 6 hingga 12 minggu untuk pulih penuh. Hindari mengangkat beban melebihi berat bayi dan mengemudi sebelum kontrol nifas.",
    editorialNote: "Waktu kembali beraktivitas berbeda pada tiap ibu. Ikuti arahan tim perawatan, terutama untuk mengemudi, mengangkat beban, dan berolahraga.",
    editorialSources: [
      {
        label: "NHS · Pemulihan pasca-caesar",
        href: "https://www.nhs.uk/tests-and-treatments/caesarean-section/recovery/"
      }
    ],
    blocks: [
      {
        kind: "paragraph",
        text: "Ruang operasi bersalin sering kali meninggalkan kenangan yang campur aduk bagi seorang ibu: rasa lega luar biasa saat mendengar tangisan pertama si kecil, berpadu dengan rasa cemas melihat tubuh sendiri yang baru saja melewati prosedur bedah mayor."
      },
      {
        kind: "paragraph",
        text: "Begitu sampai di rumah, tantangan baru pun dimulai. Di tengah keletihan menyusui dan merawat bayi baru lahir, ibu kerap dihujani nasihat dari keluarga atau tetangga yang sering kali bertolak belakang satu sama lain. Ada yang melarang bergerak sama sekali karena takut \"jahitannya lepas\", ada yang melarang makan telur dan ikan laut karena takut \"lukanya gatal dan bernanah\", hingga tuntutan agar segera bisa gesit mengerjakan urusan rumah tangga."
      },
      {
        kind: "paragraph",
        text: "Operasi caesar (sectio caesarea) bukanlah \"jalan pintas\", melainkan operasi bedah dinding perut dan rahim yang membutuhkan waktu, kesabaran, serta pemulihan yang tepat."
      },
      {
        kind: "paragraph",
        text: "Mari kita luruskan mitos dan fakta seputar pemulihan pasca-caesar, lengkap dengan panduan kapan ibu boleh kembali beraktivitas dengan aman."
      },
      {
        kind: "heading",
        level: 2,
        id: "membedah-mitos-yang-sering-membuat-ibu-ragu",
        text: "Membedah Mitos yang Sering Membuat Ibu Ragu"
      },
      {
        kind: "heading",
        level: 3,
        id: "mitos-1-jangan-banyak-bergerak-sebaiknya-istirahat-total-di-tempat-tidur",
        text: "Mitos 1: \"Jangan Banyak Bergerak, Sebaiknya Istirahat Total di Tempat Tidur\""
      },
      {
        kind: "list",
        ordered: false,
        items: [
          "Faktanya: Justru sebaliknya. Mobilisasi dini adalah salah satu pilar utama pemulihan modern (ERACS - Enhanced Recovery After Cesarean Surgery).",
          "Mengapa demikian? Berbaring tanpa gerak berhari-hari justru meningkatkan risiko komplikasi berbahaya, seperti pembekuan darah di pembuluh balik tungkai (deep vein thrombosis atau DVT), perut kembung parah akibat gerakan usus yang lambat, hingga otot tubuh yang kaku dan melemah.",
          "Bergerak perlahan—mulai dari memiringkan badan, duduk tegak di tepi kasur, hingga melangkah ke kamar mandi dalam kurun 24 jam pertama—justru melancarkan aliran darah dan mempercepat proses penyembuhan luka secara keseluruhan."
        ]
      },
      {
        kind: "heading",
        level: 3,
        id: "mitos-2-pantang-makan-ikan-daging-dan-telur-agar-bekas-luka-tidak-basah-gatal",
        text: "Mitos 2: \"Pantang Makan Ikan, Daging, dan Telur agar Bekas Luka Tidak Basah/Gatal\""
      },
      {
        kind: "list",
        ordered: false,
        items: [
          "Faktanya: Ini adalah salah satu mitos yang paling merugikan pemulihan ibu pasca-operasi.",
          "Mengapa demikian? Jaringan kulit, otot, dan dinding rahim yang disayat membutuhkan protein hewani dosis tinggi dan mikronutrien (seperti seng/zinc dan vitamin C) untuk membentuk jaringan kolagen baru. Jika ibu hanya makan nasi dan sayur bening tanpa lauk berprotein tinggi karena takut \"gatal\", penyembuhan luka justru akan lambat, daya tahan tubuh merosot, dan produksi ASI bisa terhambat.",
          "Selama ibu tidak memiliki riwayat alergi terhadap makanan laut atau telur, konsumsi protein tinggi (seperti ikan gabus/lele, telur rebus, daging ayam, dan kacang-kacangan) sangat dianjurkan."
        ]
      },
      {
        kind: "heading",
        level: 3,
        id: "mitos-3-kalau-bekas-luka-mulai-terasa-gatal-berarti-ada-infeksi",
        text: "Mitos 3: \"Kalau Bekas Luka Mulai Terasa Gatal, Berarti Ada Infeksi\""
      },
      {
        kind: "list",
        ordered: false,
        items: [
          "Faktanya: Sensasi gatal ringan dan sedikit kebas di sekitar garis sayatan umumnya merupakan tanda normal regenerasi saraf tepi dan pengeringan luka.",
          "Kapan harus waspada? Gatal dianggap normal jika kulit di sekitar luka tetap bersih dan tenang. Namun, jika gatal disertai kulit memerah menyala yang meluas, sensasi panas menyengat saat disentuh, bengkak tegang, keluarnya cairan kuning keruh atau nanah berbau, serta demam menggigil, ini adalah tanda infeksi luka operasi yang harus segera diperiksa ke dokter."
        ]
      },
      {
        kind: "heading",
        level: 3,
        id: "mitos-4-kalau-luar-kulit-sudah-kering-berarti-bagian-dalam-rahim-juga-sudah-sembuh-total",
        text: "Mitos 4: \"Kalau Luar Kulit Sudah Kering, Berarti Bagian Dalam Rahim Juga Sudah Sembuh Total\""
      },
      {
        kind: "list",
        ordered: false,
        items: [
          "Faktanya: Sayatan kulit luar biasanya menyatu dalam 1–2 minggu pertama, namun jaringan fascia (lapisan penopang dinding perut) dan otot rahim (miometrium) membutuhkan waktu setidaknya 6 hingga 12 minggu untuk kembali mencapai kekuatan struktural yang stabil.",
          "Mengetahui hal ini penting agar ibu tidak terburu-buru mengangkat benda berat atau melakukan olahraga berintensitas tinggi hanya karena bekas luka di kulit sudah tampak mengering dari luar."
        ]
      },
      {
        kind: "heading",
        level: 2,
        id: "panduan-bertahap-kapan-boleh-mulai-beraktivitas-normal",
        text: "Panduan Bertahap: Kapan Boleh Mulai Beraktivitas Normal?"
      },
      {
        kind: "paragraph",
        text: "Setiap tubuh memiliki ritme pemulihan yang berbeda. Jangan membandingkan kecepatan jalan Anda dengan teman atau kerabat yang melahirkan secara normal, atau bahkan sesama ibu operasi caesar. Berikut adalah panduan waktu aman untuk beraktivitas:"
      },
      {
        kind: "heading",
        level: 3,
        id: "1-minggu-ke-1-hingga-ke-2-fase-perlindungan-adaptasi-awal",
        text: "1. Minggu ke-1 hingga ke-2: Fase Perlindungan & Adaptasi Awal"
      },
      {
        kind: "list",
        ordered: false,
        items: [
          "Yang Boleh Dilakukan:",
          "Berjalan santai keliling ruangan atau halaman rumah untuk melancarkan sirkulasi.",
          "Menggendong dan menyusui bayi (gunakan bantal menyusui untuk menopang beban bayi agar tidak menekan langsung luka operasi).",
          "Mandi dengan hati-hati (bila menggunakan plester kedap air/waterproof, jaga agar tepi plester tidak mengelupas; tepuk-tepuk kering dengan handuk bersih setelahnya).",
          "Yang Harus Dihindari:",
          "Mengangkat benda apa pun yang lebih berat dari bayi Anda sendiri.",
          "Mengemudikan kendaraan bermotor atau mobil.",
          "Membungkuk berulang kali atau naik-turun tangga terburu-buru."
        ]
      },
      {
        kind: "heading",
        level: 3,
        id: "2-minggu-ke-3-hingga-ke-6-fase-penguatan-bertahap",
        text: "2. Minggu ke-3 hingga ke-6: Fase Penguatan Bertahap"
      },
      {
        kind: "list",
        ordered: false,
        items: [
          "Yang Boleh Dilakukan:",
          "Jalan kaki di luar rumah dengan durasi 15–20 menit secara santai.",
          "Melakukan pekerjaan rumah tangga yang sangat ringan (misalnya merapikan pakaian lipat atau menyiapkan makanan sederhana).",
          "Latihan pernapasan dalam diafragma untuk membantu menstabilkan dinding perut secara perlahan.",
          "Yang Harus Dihindari:",
          "Mengepel lantai, mengangkat ember berisi air, atau belanjaan pasar yang berat.",
          "Olahraga lari, melompat, atau latihan beban (gym).",
          "Hubungan intim suami-istri (sebaiknya ditunda hingga pemeriksaan nifas minggu ke-6 dan darah nifas benar-benar bersih)."
        ]
      },
      {
        kind: "heading",
        level: 3,
        id: "3-minggu-ke-6-ke-atas-fase-menuju-aktivitas-normal",
        text: "3. Minggu ke-6 ke Atas: Fase Menuju Aktivitas Normal"
      },
      {
        kind: "paragraph",
        text: "Pada kontrol nifas 6 minggu pasca-persalinan, dokter kandungan akan mengevaluasi:"
      },
      {
        kind: "list",
        ordered: true,
        items: [
          "Penutupan luka jahitan luar dan kebersihan dasarnya.",
          "Proses kembalinya ukuran rahim ke bentuk semula (involusi uteri).",
          "Kemungkinan adanya diastasis recti (peregangan otot perut tengah)."
        ]
      },
      {
        kind: "paragraph",
        text: "Jika dokter menyatakan kondisi rahim dan dinding perut aman:"
      },
      {
        kind: "list",
        ordered: false,
        items: [
          "Anda boleh mulai mengemudi kendaraan.",
          "Boleh meningkatkan intensitas olahraga bertahap (jalan cepat, berenang setelah luka kering total, yoga ringan, atau senam nifas/postpartum).",
          "Hindari gerakan sit-up, crunch, atau angkat beban berat sampai dinding otot perut benar-benar siap dan tidak terasa nyeri di area jahitan."
        ]
      },
      {
        kind: "heading",
        level: 2,
        id: "catatan-penting-untuk-pasangan-dan-lingkungan-sekitar",
        text: "Catatan Penting untuk Pasangan dan Lingkungan Sekitar"
      },
      {
        kind: "paragraph",
        text: "Menjadi ibu yang baru melahirkan melalui operasi caesar membutuhkan dukungan nyata, bukan sekadar kata-kata penyemangat."
      },
      {
        kind: "paragraph",
        text: "Tolong bantu ibu untuk:"
      },
      {
        kind: "list",
        ordered: true,
        items: [
          "Mengambil alih beban fisik rumah tangga: Membawa keranjang cucian, mengangkat galon air, menggendong balita yang lebih tua, dan membersihkan rumah adalah tugas pendamping di minggu-minggu awal.",
          "Menyediakan asupan bergizi tanpa menghakimi: Sajikan makanan kaya serat (buah dan sayur) untuk mencegah sembelit pasca-operasi, serta lauk berprotein hewani tinggi tanpa mitos-mitos pantangan yang tak beralasan.",
          "Mendengarkan keluhan rasa sakitnya: Nyeri pasca-operasi adalah nyata. Pastikan ibu meminum obat pereda nyeri yang diresepkan dokter tepat waktu tanpa perlu takut \"ketergantungan\"."
        ]
      },
      {
        kind: "paragraph",
        text: "Memberi waktu bagi tubuh untuk pulih bukan berarti seorang ibu lemah. Justru dengan merawat diri sendiri dengan sabar, ibu sedang membangun kekuatan terbaik untuk mendampingi masa depan buah hatinya."
      }
    ]
  },
  {
    slug: "medical-check-up-usia-30-an",
    title: "Medical Check-Up di Usia 30-an: Pemeriksaan Apa Saja yang Benar-Benar Perlu?",
    seoTitle: "Medical Check-Up Usia 30-an yang Perlu | RSIA Melinda",
    category: "Medical Check-Up",
    readMinutes: 6,
    heroImage: "/media/blog/melinda-medical-check-up.webp",
    author: "dr. Ferdi Iskandar",
    reviewedBy: "dr. Ferdi Iskandar, S.H., M.Kn",
    publishedAtIso: "2026-11-20",
    lastReviewedIso: "2026-12-03",
    excerpt: "Pahami bagaimana riwayat keluarga, kebiasaan, dan faktor risiko memengaruhi pilihan medical check-up yang dapat dibahas dengan dokter pada usia 30-an.",
    answerFirstSummary: "Medical check-up inti di usia 30-an berfokus pada lima pemeriksaan berbasis bukti: tekanan darah dan lingkar perut, panel gula darah puasa serta HbA1c, profil lipid lengkap (LDL, HDL, trigliserida), fungsi hati dan ginjal dasar, serta skrining sesuai gender seperti Pap smear atau HPV DNA. Diskusikan hasil bersama dokter sesuai riwayat keluarga.",
    editorialNote: "Pemeriksaan ditentukan bersama dokter berdasarkan usia, riwayat, dan faktor risiko. Rentang HbA1c untuk prediabetes adalah 5,7–6,4%. Perubahan gaya hidup dapat menurunkan risiko diabetes tipe 2, dengan hasil yang berbeda pada tiap orang.",
    editorialSources: [
      {
        label: "Kemenkes · Paket Cek Kesehatan Gratis",
        href: "https://satusehat.kemkes.go.id/faq/CKG/9756f9b6-0b7a-4849-a618-03d7490d2aef/informasi-paket-cek-kesehatan-gratis"
      },
      {
        label: "NIDDK · Tes prediabetes",
        href: "https://www.niddk.nih.gov/health-information/professionals/clinical-tools-patient-management/diabetes/game-plan-preventing-type-2-diabetes/prediabetes-screening-how-why/recommended-tests-identifying-prediabetes"
      }
    ],
    blocks: [
      {
        kind: "paragraph",
        text: "Memasuki usia 30-an sering kali membawa sensasi yang unik dalam hidup kita. Di satu sisi, karier mungkin sedang melesat, tanggung jawab keluarga kian bertambah, dan produktivitas terasa berada di puncaknya. Namun di sisi lain, tubuh mulai mengirimkan sinyal-sinyal halus: begadang semalam saja butuh waktu pemulihan dua hari, pola makan sembarangan sedikit langsung terasa di lingkar celana, dan rasa lelah di penghujung hari terasa lebih menetap."
      },
      {
        kind: "paragraph",
        text: "Pada fase inilah, kalimat \"Saya masih muda, kok, masih sehat-sehat saja\" mulai berbenturan dengan kenyataan biologis tubuh kita."
      },
      {
        kind: "paragraph",
        text: "Di usia 30-an, metabolisme mulai melambat secara alami dan akumulasi gaya hidup satu dekade sebelumnya mulai menampakkan jejaknya. Sayangnya, ketika kita berniat melakukan Medical Check-Up (MCU), kita sering kali dibuat bingung oleh brosur rumah sakit yang menawarkan paket Silver, Gold, hingga Platinum dengan daftar tes yang sangat panjang dan harga yang fantastis."
      },
      {
        kind: "paragraph",
        text: "Pertanyaannya: Apakah kita benar-benar membutuhkan semua tes tersebut, atau ada pemeriksaan inti yang paling esensial dan berbasis bukti untuk rentang usia ini? Mari kita bedah bersama panduan skrining kesehatan di usia 30-an yang realistis, tepat sasaran, dan bermakna bagi masa depan Anda."
      },
      {
        kind: "heading",
        level: 2,
        id: "mengapa-usia-30-an-menjadi-titik-balik-kesehatan",
        text: "Mengapa Usia 30-an Menjadi Titik Balik Kesehatan?"
      },
      {
        kind: "paragraph",
        text: "Sebagian besar penyakit degeneratif kronis—seperti hipertensi, diabetes melitus tipe 2, perlemakan hati (fatty liver), hingga penyakit jantung koroner—tidak muncul mendadak dalam semalam. Penyakit-penyakit ini memiliki periode laten tanpa gejala (silent period) yang berlangsung selama bertahun-tahun."
      },
      {
        kind: "paragraph",
        text: "Di usia 20-an, tubuh memiliki kapasitas cadangan fisiologis yang cukup elastis untuk menoleransi stres fisik, kurang tidur, dan makanan olahan. Namun di usia 30-an, cadangan tersebut mulai menurun. Melakukan MCU di usia ini bukan bertujuan untuk \"mencari-cari penyakit\", melainkan untuk mengambil garis dasar (baseline data). Garis dasar inilah yang menjadi kompas untuk memprediksi arah kesehatan kita dalam 10 hingga 20 tahun ke depan selagi segala sesuatunya masih bisa dicegah dan diperbaiki (reversible)."
      },
      {
        kind: "heading",
        level: 2,
        id: "5-pemeriksaan-inti-yang-benar-benar-perlu-di-usia-30-an",
        text: "5 Pemeriksaan Inti yang Benar-Benar Perlu di Usia 30-an"
      },
      {
        kind: "paragraph",
        text: "Jika Anda ingin melakukan MCU pertama Anda di usia 30-an, prioritaskan lima kelompok pemeriksaan esensial berikut:"
      },
      {
        kind: "heading",
        level: 3,
        id: "1-pengukuran-fisik-sederhana-tekanan-darah-dan-lingkar-perut",
        text: "1. Pengukuran Fisik Sederhana: Tekanan Darah dan Lingkar Perut"
      },
      {
        kind: "paragraph",
        text: "Pemeriksaan paling mendasar ini sering kali gratis atau sangat murah, namun nilainya luar biasa besar:"
      },
      {
        kind: "list",
        ordered: false,
        items: [
          "Tekanan Darah: Hipertensi dijuluki \"the silent killer\" karena sering kali tidak menimbulkan pusing atau sakit leher sama sekali. Angka tekanan darah ideal berada di bawah 120/80 mmHg. Jika angka Anda konsisten berada di rentang 130/80 mmHg ke atas, ini adalah peringatan dini untuk mulai mengelola asupan garam, kualitas tidur, dan stres kerja.",
          "Lingkar Perut (Bukan Hanya Berat Badan): Lemak di bawah kulit paha atau lengan relatif tidak berbahaya dibanding lemak visceral yang menumpuk di sekitar organ perut. Batas aman lingkar perut untuk orang Asia adalah di bawah 90cm untuk pria dan di bawah 80cm untuk wanita. Lingkar perut berlebih adalah penanda paling awal dari sindrom metabolik."
        ]
      },
      {
        kind: "heading",
        level: 3,
        id: "2-panel-gula-darah-menangkap-resistensi-sejak-dini",
        text: "2. Panel Gula Darah: Menangkap Resistensi Sejak Dini"
      },
      {
        kind: "paragraph",
        text: "Jangan hanya terpaku pada pemeriksaan gula darah sewaktu (finger prick). Di usia 30-an, mintalah:"
      },
      {
        kind: "list",
        ordered: false,
        items: [
          "Glukosa Darah Puasa (GDP): Memastikan batas glukosa basal setelah puasa 8–10 jam.",
          "HbA1c (Hemoglobin Terglikasi): Memberikan gambaran rata-rata kadar gula darah dalam 2–3 bulan terakhir, tanpa dipengaruhi oleh apa yang Anda makan semalam sebelum tes. Nilai HbA1c di atas 5,7% menandakan Anda sudah berada di fase prediabetes—kondisi di mana modifikasi gaya hidup masih 100% mampu mengembalikan metabolisme Anda ke jalur normal."
        ]
      },
      {
        kind: "heading",
        level: 3,
        id: "3-profil-lipid-lengkap-lemak-darah",
        text: "3. Profil Lipid Lengkap (Lemak Darah)"
      },
      {
        kind: "paragraph",
        text: "Hindari hanya memeriksa \"kolesterol total\". Paket yang bermakna harus memecah komponen lipid secara mendalam:"
      },
      {
        kind: "list",
        ordered: false,
        items: [
          "Kolesterol LDL (lemak jahat): Faktor risiko utama pembentukan plak aterosklerosis di pembuluh darah koroner dan otak.",
          "Kolesterol HDL (lemak baik): Bertindak sebagai \"truk sampah\" pembersih plak.",
          "Trigliserida: Sangat sensitif terhadap asupan gula sederhana, tepung, dan alkohol. Rasio Trigliserida berbanding HDL yang tinggi sering menjadi cermin adanya resistensi insulin."
        ]
      },
      {
        kind: "heading",
        level: 3,
        id: "4-skrining-fungsi-hati-dan-ginjal-dasar",
        text: "4. Skrining Fungsi Hati dan Ginjal Dasar"
      },
      {
        kind: "paragraph",
        text: "Dua organ penyaring utama tubuh ini bekerja tanpa henti memproses makanan, obat-obatan, dan suplemen yang kita konsumsi:"
      },
      {
        kind: "list",
        ordered: false,
        items: [
          "Fungsi Hati (SGOT/AST & SGPT/ALT): Sangat berguna untuk mendeteksi perlemakan hati non-alkoholik (NAFLD) yang kini kian marak dialami pekerja kantoran usia muda akibat pola hidup sedenter.",
          "Fungsi Ginjal (Kreatinin, Ureum, dan eGFR): Menilai seberapa baik laju filtrasi ginjal. Sering kali ginjal yang mulai terbebani oleh konsumsi obat anti-nyeri berulang, suplemen sembarangan, atau dehidrasi kronis dapat terdeteksi dari tes ini.",
          "Urinalisis Rutin: Pemeriksaan urine sederhana untuk melihat kebocoran protein mikro (tanda awal kerusakan ginjal atau hipertensi) dan adanya infeksi saluran kemih tersembunyi."
        ]
      },
      {
        kind: "heading",
        level: 3,
        id: "5-pemeriksaan-khusus-berdasarkan-gender",
        text: "5. Pemeriksaan Khusus Berdasarkan Gender"
      },
      {
        kind: "heading",
        level: 4,
        id: "untuk-wanita",
        text: "Untuk Wanita:"
      },
      {
        kind: "list",
        ordered: false,
        items: [
          "Skrining Kanker Serviks (Pap Smear atau HPV DNA): Wajib dilakukan bagi wanita yang sudah aktif secara seksual. Kanker serviks adalah salah satu dari sedikit kanker yang proses perubahan sel pra-kankernya memakan waktu bertahun-tahun, sehingga deteksi dini hampir selalu dapat menyelamatkan nyawa.",
          "Pemeriksaan Payudara Klinis (SADANIS) & USG Payudara: Jika Anda menemukan benjolan saat SADARI atau memiliki riwayat keluarga garis pertama (ibu/saudara kandung) dengan kanker payudara, USG payudara adalah modalitas pilihan yang sangat tepat untuk jaringan payudara wanita usia 30-an yang masih padat."
        ]
      },
      {
        kind: "heading",
        level: 4,
        id: "untuk-pria",
        text: "Untuk Pria:"
      },
      {
        kind: "list",
        ordered: false,
        items: [
          "Pemeriksaan Testis Mandiri: Memeriksa adanya benjolan atau perubahan kontur pada buah zakar secara mandiri sebulan sekali saat mandi air hangat, mengingat kanker testis memiliki puncak insidensi pada usia dewasa muda (20–39 tahun).",
          "Evaluasi Kardiovaskular Lanjutan (Treadmill Test/EKG): Dipertimbangkan jika memiliki kebiasaan merokok aktif, obesitas sentral, atau riwayat serangan jantung prematur pada ayah/saudara kandung di bawah usia 50 tahun."
        ]
      },
      {
        kind: "heading",
        level: 2,
        id: "tes-mana-yang-sering-kali-belum-perlu-di-usia-30-an-tanpa-indikasi-khusus",
        text: "Tes Mana yang Sering Kali \"Belum Perlu\" di Usia 30-an Tanpa Indikasi Khusus?"
      },
      {
        kind: "paragraph",
        text: "Terkadang, pemeriksaan yang berlebihan (over-investigation) justru menimbulkan kecemasan yang tidak perlu (scanxiety), biaya tinggi, serta intervensi medis lanjutan yang sebenarnya tidak dibutuhkan:"
      },
      {
        kind: "list",
        ordered: true,
        items: [
          "Pemeriksaan Penanda Tumor Massal (Tumor Markers seperti CEA, CA-125, AFP): Pada populasi sehat tanpa gejala klinis atau riwayat khusus, penanda tumor memiliki angka positif palsu yang cukup tinggi akibat peradangan ringan biasa. Ini sering memicu kepanikan dan prosedur biopsi yang invasif tanpa dasar kuat.",
          "CT Scan Seluruh Tubuh (Whole Body CT): Memberikan paparan radiasi yang tidak sebanding dengan manfaatnya jika dilakukan sekadar untuk \"cek rutin\" tanpa keluhan spesifik.",
          "Endoskopi/Kolonoskopi Rutin: Kecuali Anda memiliki gejala pencernaan menetap (seperti buang air besar berdarah, penurunan berat badan drastis) atau riwayat poliposis/kanker usus dini dalam keluarga inti, skrining kolonoskopi rutin umumnya baru dimulai di usia 45 tahun."
        ]
      },
      {
        kind: "heading",
        level: 2,
        id: "membaca-hasil-mcu-jangan-sendirian-mendiagnosis-lewat-internet",
        text: "Membaca Hasil MCU: Jangan Sendirian Mendiagnosis lewat Internet"
      },
      {
        kind: "paragraph",
        text: "Setelah lembaran hasil laboratorium keluar dan ada beberapa angka yang bertanda bintang atau berwarna merah, reaksi pertama kebanyakan orang adalah mengetikkan nama parameter tersebut di mesin pencari internet. Cara ini hampir selalu berakhir dengan kecemasan berlebih."
      },
      {
        kind: "paragraph",
        text: "Ingatlah prinsip penting ini: Tubuh Anda adalah satu kesatuan sistem biologis yang utuh, bukan kumpulan angka terpisah di atas kertas."
      },
      {
        kind: "paragraph",
        text: "Hasil laboratorium harus selalu dikonsultasikan kembali dengan dokter. Dokter akan membaca hasil tersebut dalam konteks holistik: riwayat keluarga Anda, pola tidur, beban kerja, aktivitas fisik, dan gejala fisik yang mungkin Anda rasakan. Angka sedikit di atas batas rujukan sering kali bukan vonis penyakit seumur hidup, melainkan \"alarm bersahabat\" dari tubuh agar Anda mulai menyayangi diri sendiri lebih baik lagi."
      },
      {
        kind: "paragraph",
        text: "Investasi waktu setengah hari untuk MCU di usia 30-an bukan tanda bahwa Anda sudah menua, melainkan wujud tanggung jawab tertinggi kepada diri sendiri dan orang-orang tercinta yang menggantungkan harapannya pada kesehatan Anda."
      }
    ]
  },
  {
    slug: "asam-lambung-sering-kambuh",
    title: "Asam Lambung Sering Kambuh? Ini 5 Kebiasaan Harian yang Tanpa Sadar Memicunya",
    seoTitle: "5 Pemicu Asam Lambung Sering Kambuh | RSIA Melinda",
    category: "Penyakit Dalam",
    readMinutes: 6,
    heroImage: "/media/blog/melinda-asam-lambung.webp",
    author: "dr. Al Imroatus Sholihah, Sp.PD",
    reviewedBy: "dr. Ferdi Iskandar, S.H., M.Kn",
    publishedAtIso: "2026-11-20",
    lastReviewedIso: "2026-12-03",
    excerpt: "Kenali hubungan pola makan dan waktu tidur dengan keluhan refluks, serta informasi yang dapat dicatat sebelum berkonsultasi.",
    answerFirstSummary: "Asam lambung sering kambuh tidak hanya dipicu makanan pedas, tetapi juga kebiasaan mekanis yang melemahkan katup esofagus bawah. Lima pemicu harian utamanya adalah langsung berbaring setelah makan, terlalu banyak minum di sela makan, pakaian ketat di area perut, makan terburu-buru, dan minum kopi saat perut kosong. Beri jeda 2 sampai 3 jam sebelum tidur.",
    editorialNote: "Pemicu refluks dapat berbeda pada setiap orang. Hindari membatasi cairan sebagai aturan umum. Nyeri dada baru atau berat perlu segera dinilai karena bisa memiliki penyebab selain refluks.",
    editorialSources: [
      {
        label: "American College of Gastroenterology · Panduan refluks",
        href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8754510/"
      }
    ],
    blocks: [
      {
        kind: "paragraph",
        text: "Bagi banyak orang, sensasi panas terbakar di dada (heartburn), rasa asam atau pahit yang tiba-tiba naik ke pangkal tenggorokan, hingga perut yang terasa begah dan perih adalah tamu tak diundang yang datang hampir setiap minggu."
      },
      {
        kind: "paragraph",
        text: "Respons pertama kita biasanya adalah mencari obat antasida penawar asam atau mengkambinghitamkan makanan pedas yang kita santap kemarin siang. Namun, ketika obat sudah habis diminum dan menu cabai sudah dihindari berminggu-minggu, keluhan serupa kerap datang kembali. Mengapa?"
      },
      {
        kind: "paragraph",
        text: "Dalam praktik sehari-hari, penyakit refluks gastroesofageal (GERD) atau gangguan dispepsia tidak melulu berakar dari \"apa yang kita makan\". Sering kali, biang keladi utamanya bersembunyi di balik pola mekanis dan kebiasaan harian yang kita jalankan secara otomatis tanpa pernah kita sadari."
      },
      {
        kind: "paragraph",
        text: "Mari kita telusuri lima kebiasaan kecil yang kerap melemahkan sistem pertahanan lambung kita dan bagaimana cara mudah memperbaikinya."
      },
      {
        kind: "heading",
        level: 2,
        id: "memahami-katup-penjaga-lambung-kita",
        text: "Memahami \"Katup Penjaga\" Lambung Kita"
      },
      {
        kind: "paragraph",
        text: "Sebelum melihat kebiasaannya, bayangkan lambung Anda seperti kantung elastis yang dilengkapi cairan asam kuat untuk mencerna makanan. Di perbatasan antara kerongkongan (esofagus) dan lambung, ada cincin otot melingkar yang bertindak seperti pintu satu arah, dinamakan sfingter esofagus bawah (Lower Esophageal Sphincter / LES)."
      },
      {
        kind: "paragraph",
        text: "Dalam keadaan sehat, katup ini hanya membuka ketika makanan atau minuman melintas turun, lalu segera menutup rapat kembali agar cairan asam dan enzim lambung tidak berceceran naik ke atas."
      },
      {
        kind: "paragraph",
        text: "Dinding kerongkongan kita tidak memiliki lapisan pelindung tebal seperti lambung. Ketika katup ini mengendur atau dipaksa terbuka oleh tekanan dari bawah, percikan asam sekecil apa pun akan mengiritasi dinding kerongkongan, menciptakan rasa panas terbakar, batuk kering berkepanjangan, hingga rasa mengganjal di leher (globus sensation)."
      },
      {
        kind: "paragraph",
        text: "Berikut adalah 5 kebiasaan harian yang kerap membuat katup penjaga ini kewalahan:"
      },
      {
        kind: "heading",
        level: 2,
        id: "1-langsung-rebahan-setelah-makan-atau-makan-terlalu-larut-malam",
        text: "1. \"Langsung Rebahan\" Setelah Makan (Atau Makan Terlalu Larut Malam)"
      },
      {
        kind: "paragraph",
        text: "Setelah seharian lelah beraktivitas, menikmati makan malam yang lezat lalu beristirahat santai sambil menonton film atau langsung tidur di ranjang terasa sangat nyaman. Sayangnya, bagi saluran cerna, ini adalah mimpi buruk gravitasi."
      },
      {
        kind: "list",
        ordered: false,
        items: [
          "Apa yang terjadi: Ketika Anda berdiri atau duduk tegak, gaya gravitasi bumi secara alami membantu menahan makanan dan asam tetap berada di dasar lambung. Saat Anda berbaring mendatar, lambung yang sedang penuh dan aktif mengaduk makanan kehilangan bantuan gravitasi. Asam lambung dengan mudah merembes melewati katup dan menggenang di kerongkongan.",
          "Langkah perbaikan: Berikan jeda minimal 2 hingga 3 jam antara suapan terakhir Anda dengan waktu berbaring atau tidur. Jika Anda sering terbangun di malam hari karena batuk atau dada panas, cobalah meninggikan posisi kepala dan dada bagian atas sekitar 15–20 cm menggunakan bantal baji (wedge pillow), bukan hanya menumpuk bantal di bawah kepala."
        ]
      },
      {
        kind: "heading",
        level: 2,
        id: "2-minum-air-dalam-jumlah-terlalu-banyak-di-sela-sela-makan",
        text: "2. Minum Air dalam Jumlah Terlalu Banyak di Sela-Sela Makan"
      },
      {
        kind: "paragraph",
        text: "Menjaga tubuh tetap terhidrasi adalah anjuran kesehatan yang luar biasa. Namun, waktu dan cara Anda minum sangat menentukan kenyamanan lambung."
      },
      {
        kind: "list",
        ordered: false,
        items: [
          "Apa yang terjadi: Lambung memiliki kapasitas volume tertentu. Mengonsumsi makanan padat sambil terus-menerus meneguk segelas besar air dingin secara berulang membuat volume lambung membesar dengan cepat. Peregangan berlebihan pada dinding lambung ini memicu sensor mekanis untuk membuka katup esofagus bawah guna meredakan tekanan, membiarkan asam lambung ikut terdorong naik. Selain itu, terlalu banyak cairan dapat mengencerkan konsentrasi enzim pencernaan alami.",
          "Langkah perbaikan: Cukupi kebutuhan cairan di antara waktu makan (misalnya 30 menit sebelum atau 1 jam setelah makan). Saat sedang makan, batasi minum hanya beberapa teguk kecil untuk sekadar membasahi tenggorokan."
        ]
      },
      {
        kind: "heading",
        level: 2,
        id: "3-pakaian-dan-celana-yang-terlalu-ketat-di-area-perut",
        text: "3. Pakaian dan Celana yang Terlalu Ketat di Area Perut"
      },
      {
        kind: "paragraph",
        text: "Tren celana berpinggang tinggi (high-waisted jeans), korset pelangsing, ikat pinggang yang dikencangkan berlebihan, atau pakaian olahraga yang sangat menekan perut ternyata memiliki konsekuensi mekanis langsung terhadap organ dalam."
      },
      {
        kind: "list",
        ordered: false,
        items: [
          "Apa yang terjadi: Tekanan fisik dari luar rongga perut dinamakan peningkatan tekanan intra-abdomen. Bayangkan lambung Anda seperti balon yang terisi air; jika Anda meremas bagian tengah balon dengan tangan atau sabuk yang ketat, air di dalamnya tidak punya pilihan lain selain terdorong kuat ke arah atas. Tekanan konstan ini mampu memaksa katup kerongkongan membuka secara pasif.",
          "Langkah perbaikan: Kenakan pakaian yang memberi ruang bernapas bagi perut Anda, terutama saat dan beberapa jam setelah makan. Longgarkan ikat pinggang saat duduk bekerja di depan meja dalam waktu lama."
        ]
      },
      {
        kind: "heading",
        level: 2,
        id: "4-makan-sambil-terburu-buru-dan-melewatkan-mengunyah",
        text: "4. Makan Sambil Terburu-buru dan Melewatkan Mengunyah"
      },
      {
        kind: "paragraph",
        text: "Di tengah tuntutan rapat dan jadwal harian yang padat, waktu makan siang sering kali dipangkas menjadi ajang \"menelan cepat\" dalam 5 hingga 10 menit sambil mengetik di depan layar gawai."
      },
      {
        kind: "list",
        ordered: false,
        items: [
          "Apa yang terjadi: Mengunyah bukan sekadar memotong makanan menjadi serpihan kecil, melainkan proses memberi sinyal ke otak untuk mempersiapkan asam lambung dan membasahi makanan dengan air liur (saliva). Air liur bersifat sedikit basa (alkalis) dan kaya akan bikarbonat alami yang berfungsi menetralkan asam. Ketika Anda makan terburu-buru, potongan makanan yang masuk ke lambung masih terlalu kasar sehingga lambung harus memproduksi asam ekstra dan berkontraksi lebih keras. Anda juga tanpa sadar menelan banyak udara (aerofagia), memicu sendawa berulang yang membawa uap asam naik.",
          "Langkah perbaikan: Luangkan waktu minimal 15–20 menit untuk menikmati makan. Kunyah makanan secara perlahan hingga benar-benar lembut sebelum ditelan. Langkah sederhana ini terbukti memangkas beban kerja lambung hingga separuhnya."
        ]
      },
      {
        kind: "heading",
        level: 2,
        id: "5-kopi-pagi-saat-perut-masih-kosong",
        text: "5. Kopi Pagi Saat Perut Masih Kosong"
      },
      {
        kind: "paragraph",
        text: "Secangkir kopi hangat sering menjadi ritual wajib penyemangat pagi sebelum memulai rutinitas. Namun, meminumnya saat lambung belum terisi makanan padat sama sekali bisa menjadi pemicu utama kekambuhan."
      },
      {
        kind: "list",
        ordered: false,
        items: [
          "Apa yang terjadi: Kafein memiliki sifat farmakologis ganda pada saluran cerna: ia merangsang sel parietal lambung untuk memompa asam lambung lebih agresif, sekaligus menyebabkan relaksasi (pengenduran) pada otot katup sfingter esofagus bawah. Ketika katup mengendur dan produksi asam melonjak tanpa adanya bantalan makanan untuk diserap, dinding lambung dan kerongkongan akan langsung terpapar iritasi. Efek ini tidak hanya berlaku pada kopi, tetapi juga teh pekat, cokelat panas, dan minuman bersoda.",
          "Langkah perbaikan: Anda tidak harus berhenti menikmati kopi selamanya. Cukup ubah urutannya: jangan jadikan kopi sebagai asupan pertama saat bangun tidur. Mulailah hari dengan segelas air hangat, nikmati sarapan ringan terlebih dahulu (seperti oatmeal, pisang, atau telur rebus), barulah nikmati kopi Anda setelah dinding lambung terlindungi."
        ]
      },
      {
        kind: "heading",
        level: 2,
        id: "catatan-penting-kapan-harus-segera-memeriksakan-diri",
        text: "Catatan Penting: Kapan Harus Segera Memeriksakan Diri?"
      },
      {
        kind: "paragraph",
        text: "Meskipun sebagian besar keluhan asam lambung membaik dengan penyesuaian gaya hidup, ada beberapa tanda peringatan (red flags) yang tidak boleh diabaikan dan membutuhkan evaluasi langsung oleh dokter spesialis penyakit dalam:"
      },
      {
        kind: "list",
        ordered: false,
        items: [
          "Sulit menelan makanan (disfagia) atau makanan terasa tersangkut di dada.",
          "Nyeri dada tajam yang menjalar ke lengan kiri atau leher (selalu pastikan menyingkirkan kemungkinan masalah jantung).",
          "Muntah berwarna kehitaman menyerupai bubuk kopi atau buang air besar berwarna hitam pekat.",
          "Penurunan berat badan drastis tanpa direncanakan.",
          "Keluhan asam lambung pertama kali muncul pada usia di atas 45–50 tahun."
        ]
      },
      {
        kind: "heading",
        level: 2,
        id: "mulai-dari-satu-perubahan-kecil-hari-ini",
        text: "Mulai dari Satu Perubahan Kecil Hari Ini"
      },
      {
        kind: "paragraph",
        text: "Mengatasi asam lambung bukanlah perlombaan meminum obat termahal, melainkan komitmen untuk memperlakukan tubuh kita dengan lebih ramah."
      },
      {
        kind: "paragraph",
        text: "Anda tidak perlu mengubah kelima kebiasaan di atas sekaligus dalam satu malam. Pilihlah satu hal yang paling sering Anda lakukan—misalnya menunda waktu rebahan setelah makan malam atau mengunyah suapan dengan lebih sabar. Berikan lambung Anda waktu dan ketenangan untuk bekerja sebagaimana mestinya, dan rasakan kenyamanan alami tubuh Anda kembali."
      }
    ]
  },
  {
    slug: "mengenal-resistensi-insulin",
    title: "Gula Darah Normal tapi Sering Lemas? Kenali Gejala Awal Resistensi Insulin yang Kerap Terlewat",
    seoTitle: "Gejala Awal Resistensi Insulin | RSIA Melinda Kediri",
    category: "Penyakit Dalam",
    readMinutes: 6,
    heroImage: "/media/blog/melinda-resistensi-insulin.webp",
    author: "dr. Al Imroatus Sholihah, Sp.PD",
    reviewedBy: "dr. Ferdi Iskandar, S.H., M.Kn",
    publishedAtIso: "2026-11-20",
    lastReviewedIso: "2026-12-03",
    excerpt: "Pelajari apa itu resistensi insulin, faktor yang dapat meningkatkan risikonya, dan topik pemeriksaan yang bisa dibicarakan dengan dokter.",
    answerFirstSummary: "Resistensi insulin terjadi ketika sel tubuh kurang responsif terhadap hormon insulin sehingga pankreas bekerja ekstra menjaga gula darah tetap tampak normal. Tanda awal yang patut didiskusikan dengan dokter meliputi cepat mengantuk setelah makan, sulit fokus, lingkar perut melebihi batas sehat, dan bercak gelap pada lipatan kulit. Perubahan pola makan, jalan santai, dan latihan beban membantu pemulihan.",
    editorialNote: "Resistensi insulin sering tidak bergejala. Rasa lemas atau kantuk saja tidak cukup untuk menegakkan diagnosis. Pemeriksaan resistensi insulin umumnya digunakan untuk riset.",
    editorialSources: [
      {
        label: "NIDDK · Resistensi insulin dan prediabetes",
        href: "https://www.niddk.nih.gov/health-information/diabetes/overview/what-is-diabetes/prediabetes-Insulin-resistance"
      }
    ],
    blocks: [
      {
        kind: "paragraph",
        text: "Pernahkah Anda memeriksakan darah di laboratorium atau puskesmas dengan harapan menemukan jawaban atas rasa lemas yang tak kunjung hilang, tetapi hasilnya justru keluar dengan catatan: \"Gula darah puasa: normal\"?"
      },
      {
        kind: "paragraph",
        text: "Di satu sisi, ada perasaan lega luar biasa karena Anda terbebas dari vonis diabetes. Namun di sisi lain, kebingungan baru pun muncul: “Kalau memang semuanya normal, kenapa badan ini rasanya begitu berat, mengantuk luar biasa setiap selesai makan siang, dan energi seperti tersedot habis padahal tidur sudah cukup?”"
      },
      {
        kind: "paragraph",
        text: "Kondisi ini dialami oleh jutaan orang setiap harinya. Rasa lemas tersebut bukanlah tanda bahwa Anda \"kurang motivasi\" atau \"hanya malas\". Di balik angka gula darah yang tampak tenang di atas kertas hasil laboratorium, metabolisme tubuh Anda mungkin sedang bekerja jungkir balik melawan fenomena yang disebut resistensi insulin."
      },
      {
        kind: "paragraph",
        text: "Mari kita pahami apa yang sebenarnya terjadi di dalam tubuh Anda secara sederhana dan bagaimana langkah nyata untuk memulihkannya."
      },
      {
        kind: "heading",
        level: 2,
        id: "memahami-pintu-yang-macet-apa-itu-resistensi-insulin",
        text: "Memahami \"Pintu yang Macet\": Apa Itu Resistensi Insulin?"
      },
      {
        kind: "paragraph",
        text: "Untuk mengerti resistensi insulin, bayangkan setiap sel di tubuh Anda—otot, hati, dan jaringan lemak—adalah sebuah rumah dengan pintu terkunci."
      },
      {
        kind: "paragraph",
        text: "Makanan yang kita konsumsi, khususnya karbohidrat dan gula, dipecah menjadi glukosa di dalam darah. Glukosa ini adalah bahan bakar utama sel. Namun, glukosa tidak bisa masuk ke dalam rumah begitu saja tanpa dibukakan pintu."
      },
      {
        kind: "paragraph",
        text: "Di sinilah peran hormon insulin, yang diproduksi oleh pankreas. Insulin bertindak layaknya anak kunci. Setiap kali kadar gula darah naik, pankreas melepas insulin untuk membuka pintu sel, sehingga glukosa bisa masuk dan diubah menjadi tenaga."
      },
      {
        kind: "paragraph",
        text: "Pada kondisi resistensi insulin: Lubang kunci pada pintu sel mulai \"berkarat\" dan aus. Ketika insulin datang membawa glukosa, pintu sel enggan terbuka dengan mudah."
      },
      {
        kind: "paragraph",
        text: "Akibatnya, pankreas mendeteksi bahwa glukosa masih menumpuk di aliran darah. Karena panik, pankreas tidak menyerah—ia justru memproduksi kunci berkali-kali lipat lebih banyak (hiperinsulinemia kompensatorik)."
      },
      {
        kind: "paragraph",
        text: "Dengan membanjiri tubuh menggunakan insulin dalam jumlah melimpah, pintu sel akhirnya bisa dipaksa terbuka, dan glukosa darah berhasil diturunkan kembali ke angka normal."
      },
      {
        kind: "quote",
        text: "Inilah alasan mengapa hasil cek gula darah dasar Anda sering tampak normal. Glukosa Anda normal bukan karena metabolisme bekerja sehat dan ringan, melainkan karena pankreas Anda sedang bekerja lembur mati-matian memompa insulin dalam jumlah raksasa demi menjaga angka tersebut tetap stabil."
      },
      {
        kind: "heading",
        level: 2,
        id: "tanda-awal-yang-sering-diabaikan",
        text: "Tanda Awal yang Sering Diabaikan"
      },
      {
        kind: "paragraph",
        text: "Resistensi insulin tidak terjadi dalam semalam. Kondisi ini sering kali berlangsung 5 hingga 10 tahun sebelum berkembang menjadi diabetes melitus tipe 2. Tubuh sebenarnya sudah mengirimkan sinyal bahaya, hanya saja kita kerap menganggapnya sebagai \"lelah biasa\"."
      },
      {
        kind: "paragraph",
        text: "Berikut adalah beberapa tanda fisik dan metabolik yang patut Anda cermati:"
      },
      {
        kind: "heading",
        level: 3,
        id: "1-sugar-crash-dan-mengantuk-berat-pasca-makan-food-coma",
        text: "1. Sugar Crash dan Mengantuk Berat Pasca-Makan (Food Coma)"
      },
      {
        kind: "paragraph",
        text: "Jika Anda sering merasa lemas, lunglai, atau bahkan tidak bisa menahan kantuk 30–60 menit setelah makan siang (terutama setelah makan nasi porsi besar, mi, roti, atau minuman manis), ini adalah sinyal klasik. Lonjakan insulin yang terlalu tinggi dan mendadak membuat kadar gula darah turun terlalu curam (rebound hypoglycemia ringan), memicu sensasi kehabisan tenaga."
      },
      {
        kind: "heading",
        level: 3,
        id: "2-kabut-otak-brain-fog-dan-sulit-fokus",
        text: "2. Kabut Otak (Brain Fog) dan Sulit Fokus"
      },
      {
        kind: "paragraph",
        text: "Otak adalah konsumen glukosa terbesar. Ketika sel-sel saraf otak mengalami gangguan penerimaan glukosa akibat resistensi insulin, Anda akan merasa sulit berkonsentrasi, sering lupa hal-hal kecil, atau merasa kepala terasa \"berawan\" di pertengahan hari."
      },
      {
        kind: "heading",
        level: 3,
        id: "3-keinginan-mengonsumsi-manis-yang-sulit-diredam-craving",
        text: "3. Keinginan Mengonsumsi Manis yang Sulit Diredam (Craving)"
      },
      {
        kind: "paragraph",
        text: "Secara paradoks, meski tubuh Anda dipenuhi oleh simpanan energi dalam bentuk lemak, sel-sel Anda merasa \"kelaparan\" karena glukosa tidak bisa masuk dengan lancar. Akibatnya, otak terus mengirimkan sinyal lapar darurat, menuntut Anda mengonsumsi makanan manis atau camilan gurih secara berulang."
      },
      {
        kind: "heading",
        level: 3,
        id: "4-lingkar-pinggang-yang-terus-melebar",
        text: "4. Lingkar Pinggang yang Terus Melebar"
      },
      {
        kind: "paragraph",
        text: "Insulin adalah hormon anabolik yang salah satu fungsi utamanya adalah menyimpan lemak dan menghentikan pembakaran lemak. Kadar insulin yang terus tinggi sepanjang hari membuat tubuh berada dalam mode penyimpanan konstan. Lemak ini paling gemar menumpuk di rongga perut mengelilingi organ vital (lemak viseral)."
      },
      {
        kind: "list",
        ordered: false,
        items: [
          "Waspadai jika lingkar pinggang Anda melebihi 90 cm untuk pria atau 80 cm untuk wanita."
        ]
      },
      {
        kind: "heading",
        level: 3,
        id: "5-tanda-pada-kulit-acanthosis-nigricans-dan-skin-tags",
        text: "5. Tanda pada Kulit: Acanthosis Nigricans dan Skin Tags"
      },
      {
        kind: "list",
        ordered: false,
        items: [
          "Bercak gelap beludru: Kulit di area lipatan leher belakang, ketiak, atau selangkangan tampak lebih gelap, sedikit menebal, dan bertekstur seperti beludru. Ini sering disalahartikan sebagai \"daki yang sulit dibersihkan\", padahal kadar insulin tinggi merangsang sel pigmen kulit membelah lebih cepat.",
          "Daging tumbuh kecil (skin tags): Munculnya bintil-bintil kulit kecil tak berbahaya di sekitar leher atau kelopak mata juga kerap berkorelasi kuat dengan tingginya kadar insulin."
        ]
      },
      {
        kind: "heading",
        level: 2,
        id: "jika-tes-gula-darah-biasa-kurang-peka-apa-yang-harus-diperiksa",
        text: "Jika Tes Gula Darah Biasa Kurang Peka, Apa yang Harus Diperiksa?"
      },
      {
        kind: "paragraph",
        text: "Jika Anda memiliki keluhan di atas namun gula darah puasa (GDP) selalu normal, diskusikan dengan dokter Anda untuk melakukan pemeriksaan lanjutan yang lebih spesifik:"
      },
      {
        kind: "list",
        ordered: true,
        items: [
          "Insulin Puasa (Fasting Serum Insulin): Menilai seberapa banyak kadar hormon kunci yang beredar saat perut kosong.",
          "Skor HOMA-IR (Homeostatic Model Assessment of Insulin Resistance): Formula matematis yang membandingkan rasio gula darah puasa dengan insulin puasa. Skor di atas 1,9–2,0 umumnya sudah menunjukkan adanya resistensi insulin awal.",
          "Profil Lipid (Rasio Trigliserida terhadap HDL): Kadar insulin tinggi memicu hati memproduksi trigliserida berlebih dan menurunkan kolesterol baik (HDL). Jika nilai Trigliserida dibagi HDL menghasilkan angka di atas 2,5–3, ini merupakan indikator kuat adanya masalah metabolisme.",
          "HbA1c: Mengukur rata-rata gula darah 3 bulan terakhir. Meski pada tahap awal resistensi insulin HbA1c bisa masih berada di rentang normal (<5,7%), pemeriksaannya penting sebagai garis dasar pemantauan."
        ]
      },
      {
        kind: "heading",
        level: 2,
        id: "4-langkah-praktis-membantu-sel-tubuh-kembali-sensitif",
        text: "4 Langkah Praktis Membantu Sel Tubuh Kembali Sensitif"
      },
      {
        kind: "paragraph",
        text: "Kabar baiknya: resistensi insulin adalah kondisi yang sangat bisa dipulihkan (reversible). Anda tidak perlu langsung melakukan diet ekstrem yang menyiksa. Mulailah dari kebiasaan kecil yang konsisten:"
      },
      {
        kind: "heading",
        level: 3,
        id: "1-ubah-urutan-suapan-makanan-food-sequencing",
        text: "1. Ubah Urutan Suapan Makanan (Food Sequencing)"
      },
      {
        kind: "paragraph",
        text: "Anda tidak harus langsung memusuhi karbohidrat. Cukup ubah urutan cara memakannya:"
      },
      {
        kind: "list",
        ordered: false,
        items: [
          "Suapan pertama: Habiskan sayuran atau serat terlebih dahulu. Serat akan membentuk lapisan mirip gel di usus halus yang memperlambat penyerapan glukosa.",
          "Suapan kedua: Makan lauk sumber protein dan lemak sehat (ikan, ayam, telur, tempe, tahu).",
          "Suapan terakhir: Baru nikmati sumber karbohidrat (nasi, kentang, mi). Trik sederhana ini terbukti secara klinis mampu memangkas lonjakan insulin pasca-makan hingga 40%."
        ]
      },
      {
        kind: "heading",
        level: 3,
        id: "2-berjalan-santai-1015-menit-setelah-makan",
        text: "2. Berjalan Santai 10–15 Menit Setelah Makan"
      },
      {
        kind: "paragraph",
        text: "Otot rangka adalah \"spons\" penampung glukosa terbesar di tubuh manusia. Hebatnya, saat otot berkontraksi saat Anda berjalan santai, otot bisa menyerap glukosa langsung dari darah tanpa membutuhkan bantuan insulin. Berjalan keliling rumah atau kantor sebentar setelah makan siang akan meringankan beban kerja pankreas Anda secara drastis."
      },
      {
        kind: "heading",
        level: 3,
        id: "3-masukkan-latihan-beban-ke-rutinitas-mingguan",
        text: "3. Masukkan Latihan Beban ke Rutinitas Mingguan"
      },
      {
        kind: "paragraph",
        text: "Kardio seperti lari atau bersepeda memang baik untuk jantung, tetapi latihan resistensi (angkat beban, push-up, squat, atau latihan beban tubuh) adalah raja dalam memperbaiki sensitivitas insulin. Semakin padat dan aktif massa otot Anda, semakin besar kapasitas tubuh untuk membakar dan menyimpan glukosa secara sehat."
      },
      {
        kind: "heading",
        level: 3,
        id: "4-perbaiki-kualitas-tidur-dan-kelola-stres",
        text: "4. Perbaiki Kualitas Tidur dan Kelola Stres"
      },
      {
        kind: "paragraph",
        text: "Kurang tidur (kurang dari 6 jam semalam) atau stres kronis memicu lonjakan hormon kortisol. Kortisol memberi tahu hati untuk melepaskan cadangan glukosa ke darah dan secara langsung membuat dinding sel menjadi lebih kebal terhadap insulin. Tidur yang cukup dan berkualitas adalah salah satu obat metabolisme paling ampuh yang tidak dijual di apotek."
      },
      {
        kind: "heading",
        level: 2,
        id: "mengubah-sudut-pandang",
        text: "Mengubah Sudut Pandang"
      },
      {
        kind: "paragraph",
        text: "Rasa lemas yang Anda rasakan bukanlah kegagalan personal, melainkan cara tubuh memberi tahu bahwa sistem metabolismenya sedang kewalahan."
      },
      {
        kind: "paragraph",
        text: "Jangan menunggu sampai angka gula darah puasa Anda menembus batas diabetes untuk mulai peduli. Dengarkan sinyal-sinyal kecil yang dikirimkan oleh tubuh hari ini. Dengan memberi waktu istirahat bagi pankreas dan melatih kembali otot-otot Anda, energi alami, fokus pikiran, dan vitalitas tubuh Anda akan kembali pulih secara bertahap."
      }
    ]
  }
];

export const CARE_COMMITMENTS: readonly CareCommitment[] = [
  {
    slug: "komitmen-komite-medik-keselamatan-ibu-anak",
    attribution: "dr. Dibya Arfianda, Sp.OG., M.Ked.Klin.",
    role: "Komisaris & Ketua Komite Medik RSIA Melinda DHAI",
    coeLabel: "Komite Medik",
    headline: "Peran Komite Medik dalam Pelayanan Ibu dan Anak",
    summary:
      "Komite Medik berperan dalam menjaga mutu dan keselamatan pelayanan. Tim kebidanan, anak, anestesi, penyakit dalam, dan IGD menangani kebutuhan pasien sesuai bidang masing-masing.",
  },
  {
    slug: "pendampingan-menyeluruh-kehamilan-hingga-laktasi",
    attribution: "Tim Pelayanan Ibu dan Anak",
    role: "Pendampingan Kehamilan, Persalinan & Menyusui",
    coeLabel: "Keluarga Melinda",
    headline: "Pendampingan Kehamilan hingga Menyusui",
    summary:
      "Keluarga dapat memulai dari Poli Kandungan, merencanakan persalinan, dan melanjutkan pendampingan melalui konseling laktasi atau Poli Anak.",
  },
] as const;

export const ADMEDIKA_PARTNERS: readonly InsurancePartnerDetail[] = [
  { name: "PT AXA Insurance Indonesia", code: "AGI", ri: true, rj: true, via: "AdMedika" },
  { name: "PT FWD Life Indonesia", code: "FWD", ri: true, rj: false, via: "AdMedika" },
  { name: "Indosurya Life", code: "IDSURYA", ri: true, rj: true, via: "AdMedika" },
  { name: "PT JAPFA Comfeed Indonesia — Head Office", code: "JCIHODS", ri: true, rj: true, via: "AdMedika" },
  { name: "PT JAPFA Comfeed Indonesia — Poultry Pro", code: "JCICPP", ri: true, rj: true, via: "AdMedika" },
  { name: "ICON+", code: "ICONPLN", ri: true, rj: true, via: "AdMedika" },
  { name: "Tokio Marine Life Insurance", code: "TMLI", ri: true, rj: true, via: "AdMedika" },
  { name: "Hanwha Life", code: "HLGRP", ri: true, rj: true, via: "AdMedika" },
  { name: "PT Fintek Karya Nusantara (Finarya)", code: "FINARYA", ri: true, rj: true, via: "AdMedika" },
  { name: "VVIP PT Semen Tonasa", code: "VVIPPTST", ri: true, rj: true, via: "AdMedika" },
  { name: "Equira Life as Payor", code: "EQINPYR", ri: true, rj: true, via: "AdMedika" },
  { name: "Equira Life Managed Care as Payor", code: "EQMCPYR", ri: true, rj: true, via: "AdMedika" },
] as const;

export const INSURANCE_PARTNERS: readonly string[] = [
  "BPJS Kesehatan (JKN — Rawat Jalan, Rawat Inap KRIS & IGD)",
  ...ADMEDIKA_PARTNERS.map(
    (p) => `${p.name} (${p.ri && p.rj ? "RI & RJ" : "Rawat Inap"} • AdMedika)`,
  ),
] as const;

export const HOSPITAL_FAQS = [
  {
    q: "Bagaimana cara mendaftar poliklinik dan cek jadwal dokter di RSIA Melinda DHAI Kediri?",
    a: "Buka Jadwal Dokter, pilih dokter dan waktu praktik, lalu gunakan tombol Buat Janji. Konfirmasi jadwal dan antrean melalui WhatsApp pendaftaran di +62 811-3650-101.",
  },
  {
    q: "Nomor apa yang dihubungi untuk IGD atau ambulans?",
    a: "Hubungi IGD 24 jam atau koordinasikan ambulans di 0354-691016. Alamat IGD RSIA Melinda adalah Jl. Balowerti II No. 59, Kota Kediri.",
  },
  {
    q: "Apakah RSIA Melinda DHAI melayani BPJS Kesehatan dan asuransi AdMedika?",
    a: "Ya. Untuk rawat jalan, siapkan rujukan sesuai alur JKN. Untuk gawat darurat, peserta JKN dapat langsung ke IGD. Tanyakan manfaat polis kepada petugas jika menggunakan AdMedika atau asuransi lain.",
  },
  {
    q: "Bagaimana cara cek jaminan polis asuransi AdMedika sebelum berobat?",
    a: "Hubungi WhatsApp pendaftaran di +62 811-3650-101 sebelum datang. Tanyakan manfaat rawat jalan atau rawat inap, dokumen yang diperlukan, dan cara menyerahkannya.",
  },
  {
    q: "Apa saja layanan persalinan dan ibu-anak yang tersedia di RSIA Melinda DHAI?",
    a: "RSIA Melinda menyediakan kamar bersalin 24 jam, pilihan persalinan normal atau sesar dengan pendekatan ERACS, perawatan bayi dan NICU, serta konseling menyusui. Lihat panduan persalinan dan pilihan kamar sebelum berkunjung.",
  },
] as const;

export function getArticleBySlug(slug: string): HealthArticle | undefined {
  return HEALTH_ARTICLES.find((item) => item.slug === slug);
}
