"use client";

import Link from "next/link";

// Shown when a news page cannot be rendered and has no stored render to fall back on,
// for example a new item opened for the first time while the news feed is unreachable.
export default function BeritaError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <div className="siloam-container flex min-h-[55vh] flex-col items-center justify-center py-16 text-center">
      <p className="melinda-eyebrow">Berita Melinda</p>
      <h1 className="melinda-h1 mt-2">Berita Belum Bisa Ditampilkan</h1>
      <p className="melinda-body mt-3 max-w-md">
        Maaf, berita ini sedang tidak dapat dimuat. Silakan coba lagi beberapa saat lagi atau kembali ke beranda.
      </p>
      <div className="mt-6 flex items-center gap-3">
        <button type="button" onClick={() => retry()} className="siloam-btn-primary px-5 py-2.5 text-[13px]">
          Coba Lagi
        </button>
        <Link
          href="/"
          className="rounded-lg border border-[#0b646b] px-5 py-2.5 text-[13px] font-[520] text-[#0b646b] hover:bg-[#eef7f7]"
        >
          Kembali ke Beranda
        </Link>
      </div>
    </div>
  );
}
