export function BlogBanner({
  image,
  alt = "",
  loading = "lazy",
}: {
  image: string;
  alt?: string;
  loading?: "eager" | "lazy";
}) {
  return (
    <div className="relative aspect-video w-full self-center overflow-hidden bg-[var(--page-background-1)]">
      <img
        src={image}
        alt={alt}
        width={1672}
        height={941}
        loading={loading}
        decoding="async"
        className="block h-full w-full object-cover"
      />
      <span className="absolute top-3 left-3 rounded-sm bg-[var(--text-accent)] px-2.5 py-1 text-[11px] leading-none font-semibold tracking-wider text-white">
        BLOG
      </span>
    </div>
  );
}
