import { SiloamHomepageExact } from "@/components/home/SiloamHomepageExact";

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

  return <SiloamHomepageExact initialTab={initialTab} />;
}
