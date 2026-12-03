import { MelindaHomepageExact } from "@/components/home/MelindaHomepageExact";
import { getNewsOrLocal } from "@/lib/news";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  path: "/",
  title: "RSIA Melinda DHAI Kediri | Rumah Sakit Ibu dan Anak",
  description:
    "RSIA Melinda DHAI Kediri melayani kehamilan, persalinan normal 24 jam, SC ERACS, USG 4D, NICU 24 jam, dan kesehatan anak. Cek jadwal dokter atau hubungi IGD 24 jam.",
});

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const params = await searchParams;
  const initialTab =
    params.tab === "doctor"
      ? "doctor"
      : params.tab === "service" || params.tab === "location"
        ? "service"
        : "all";

  const news = (await getNewsOrLocal()).slice(0, 4);

  return <MelindaHomepageExact initialTab={initialTab} news={news} />;
}
