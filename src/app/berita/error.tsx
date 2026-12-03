"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { PhoneCall, RefreshCw } from "lucide-react";
import { HOSPITAL_INFO } from "@/data/hospitals";

export default function BeritaError({
  reset,
  retry,
}: {
  error: Error & { digest?: string };
  reset: () => void;
  retry?: () => void;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleRetry = () => {
    startTransition(() => {
      if (retry) {
        retry();
        return;
      }
      router.refresh();
      reset();
    });
  };

  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto w-full max-w-2xl px-4 sm:px-6">
        <div className="rounded-xl border border-[var(--card-line)] bg-white p-6 sm:p-10">
          <p className="melinda-eyebrow">Berita &amp; Edukasi</p>
          <h1 className="melinda-h1 mt-2">
            Halaman Berita Sedang Mengalami Gangguan Sementara
          </h1>
          <p className="melinda-body mt-4 max-w-[58ch]">
            Pembaruan berita {HOSPITAL_INFO.brandName} belum dapat dimuat saat ini.
            Silakan coba muat ulang beberapa saat lagi, atau kembali ke beranda untuk
            melihat jadwal dokter dan layanan rumah sakit.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleRetry}
              disabled={isPending}
              aria-busy={isPending}
              className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[var(--primary-ink)] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[var(--primary-dark)] disabled:cursor-wait disabled:opacity-70"
            >
              <RefreshCw className="h-4 w-4 shrink-0" aria-hidden="true" strokeWidth={1.75} />
              <span>Coba Muat Ulang</span>
            </button>
            <Link
              href="/"
              className="inline-flex min-h-11 items-center justify-center rounded-lg border border-[var(--primary)] bg-white px-5 py-2.5 text-sm font-medium text-[var(--primary-ink)] transition-colors hover:bg-[var(--light-blue-1)]"
            >
              Kembali ke Beranda
            </Link>
          </div>

          <div className="patient-alert" role="note" aria-label="Kontak IGD 24 Jam">
            <p className="melinda-eyebrow text-[var(--text-accent)]">Bantuan Medis Segera</p>
            <p className="melinda-body mt-1.5 max-w-[56ch]">
              Untuk kondisi gawat darurat ibu, bayi, atau anak, hubungi IGD 24 Jam{" "}
              {HOSPITAL_INFO.shortName} secara langsung:
            </p>
            <div className="mt-3">
              <a
                href={HOSPITAL_INFO.admissionTelHref}
                className="patient-inline-action inline-flex items-center gap-2 text-sm font-medium"
              >
                <PhoneCall className="h-4 w-4 shrink-0" aria-hidden="true" strokeWidth={1.75} />
                <span>
                  IGD 24 Jam:{" "}
                  <span className="tabular-nums">{HOSPITAL_INFO.admissionPhone}</span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
