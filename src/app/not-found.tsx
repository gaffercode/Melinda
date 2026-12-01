import Link from "next/link";

export default function NotFound() {
  return (
    <div className="siloam-container flex min-h-[55vh] flex-col items-center justify-center py-16 text-center">
      <p className="melinda-eyebrow">Error 404</p>
      <h1 className="melinda-h1 mt-2">Halaman Tidak Ditemukan</h1>
      <p className="melinda-body mt-3 max-w-md">
        Maaf, halaman yang dituju tidak tersedia atau telah dipindahkan. Silakan kembali ke beranda atau lihat jadwal dokter kami.
      </p>
      <div className="mt-6 flex items-center gap-3">
        <Link href="/" className="siloam-btn-primary px-5 py-2.5 text-[13px]">
          Kembali ke Beranda
        </Link>
        <Link
          href="/cari-dokter"
          className="rounded-lg border border-[#078d8f] px-5 py-2.5 text-[13px] font-[520] text-[#067577] hover:bg-[#eef7f7]"
        >
          Cari Dokter
        </Link>
      </div>
    </div>
  );
}
