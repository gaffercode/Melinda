import { permanentRedirect } from "next/navigation";
import { ARTICLE_CATEGORIES } from "@/data/articles";

export default async function ArtikelIndexPage({
  searchParams,
}: {
  searchParams: Promise<{ topik?: string | string[] }>;
}) {
  const { topik } = await searchParams;
  const category = ARTICLE_CATEGORIES.find((item) => item === topik);
  const topic = category ? `&topik=${encodeURIComponent(category)}` : "";
  permanentRedirect(`/berita?rubrik=jurnal${topic}#jurnal-kesehatan`);
}
