import { SiloamHomepageExact } from "@/components/home/SiloamHomepageExact";
import { getNewsOrLocal } from "@/lib/news";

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

  return <SiloamHomepageExact initialTab={initialTab} news={news} />;
}
