import { MelindaHomepageExact } from "@/components/home/MelindaHomepageExact";
import { getNewsOrLocal } from "@/lib/news";
import { buildPageMetadata } from "@/lib/seo";

export const revalidate = 300;

export const metadata = buildPageMetadata({
  path: "/",
  title: "RSIA Melinda DHAI Kediri | Rumah Sakit Ibu dan Anak",
  description:
    "RSIA Melinda DHAI Kediri melayani kehamilan, persalinan normal 24 jam, SC ERACS, USG 4D, NICU 24 jam, dan poli anak. Cek jadwal dokter atau IGD 24 jam.",
});

export default async function HomePage() {
  const news = (await getNewsOrLocal()).slice(0, 4);

  return <MelindaHomepageExact news={news} />;
}
