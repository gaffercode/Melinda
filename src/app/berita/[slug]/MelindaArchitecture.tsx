import { ArrowDown, Database, FileCheck2 } from "lucide-react";

const paths = [
  {
    title: "Rujukan rumah sakit",
    Icon: FileCheck2,
    stages: [
      ["Dokumen sumber", "SOP, pedoman BPJS, dan rujukan dalam PDF atau hasil pindai."],
      ["OCR dan pemeriksaan", "Ekstraksi teks, verifikasi hasil baca, dan pencatatan asal informasi."],
      ["Indeks dokumen aktif", "Dokumen yang disetujui tersedia sebagai rujukan."],
    ],
  },
  {
    title: "Data operasional",
    Icon: Database,
    stages: [
      ["SIMRS Medify", "Sumber jumlah dan total kegiatan rumah sakit."],
      ["Sinkronisasi Biznet GIO", "Dua kali sehari dengan validasi dan pemeriksaan kiriman ulang."],
      ["Snapshot di PostgreSQL", "Ringkasan operasional disimpan melalui Supabase."],
    ],
  },
];

const workflow = [
  ["Dashboard Direksi", "Next.js di Vercel menyajikan rujukan dan ringkasan sesuai peran pengguna."],
  ["Bantuan AI", "Pemilihan sumber, pemeriksaan identitas pasien, dan penyusunan jawaban dengan Claude."],
  ["Tinjauan manusia", "Pihak berwenang memeriksa ketidakpastian dan mengambil keputusan."],
];

export function MelindaArchitecture() {
  return (
    <figure aria-labelledby="melindaos-architecture" className="mt-8 rounded-xl border border-[var(--card-line)] bg-[var(--page-background-1)] p-4 sm:p-6">
      <figcaption className="mb-5">
        <h2 id="melindaos-architecture" className="melinda-h2">Arsitektur MelindaOS</h2>
        <p className="melinda-body mt-2">
          Dua jalur bertemu di dashboard. Saat pengguna meminta bantuan AI, hasilnya dapat ditinjau sebelum dijadikan dasar keputusan.
        </p>
      </figcaption>
      <div className="grid gap-4 sm:grid-cols-2">
        {paths.map(({ title, Icon, stages }) => (
          <div key={title} className="min-w-0 rounded-lg border border-[var(--card-line)] bg-white p-3">
            <h3 className="melinda-h3 mb-3 flex items-center gap-2">
              <Icon aria-hidden="true" className="size-4 shrink-0 text-[var(--primary-ink)]" />
              {title}
            </h3>
            <ol className="grid gap-2" aria-label={title}>
              {stages.map(([label, description], index) => (
                <li key={label}>
                  {index > 0 ? <ArrowDown aria-hidden="true" className="mx-auto mb-2 size-4 text-[var(--primary-ink)]" /> : null}
                  <div className="rounded-md bg-[var(--page-background-1)] px-3 py-2">
                    <p className="melinda-body font-semibold">{label}</p>
                    <p className="melinda-body mt-1">{description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
      <div aria-hidden="true" className="my-3 flex items-center gap-3 text-[var(--primary-ink)]">
        <span className="h-px flex-1 bg-[var(--card-line)]" />
        <ArrowDown className="size-4" />
        <span className="h-px flex-1 bg-[var(--card-line)]" />
      </div>
      <ol className="grid gap-2" aria-label="Alur dashboard dan bantuan AI">
        {workflow.map(([label, description], index) => (
          <li key={label}>
            {index > 0 ? <ArrowDown aria-hidden="true" className="mx-auto mb-2 size-4 text-[var(--primary-ink)]" /> : null}
            <div className="rounded-md border border-[var(--card-line)] bg-white px-3 py-2">
              <p className="melinda-body font-semibold">{label}</p>
              <p className="melinda-body mt-1">{description}</p>
            </div>
          </li>
        ))}
      </ol>
    </figure>
  );
}
