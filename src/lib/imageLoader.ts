// Custom next/image loader (15 Dec 2026): no /_next/image optimiser hop.
// Pexels photos serve direct from the Pexels CDN, rewritten to the exact
// width the browser selected from srcSet (capped at 1200, the pool size),
// so cards load ~828w (~45KB) instead of waiting on optimiser processing.
// Local /images files serve as-is.
export default function imageLoader({
  src,
  width,
}: {
  src: string;
  width: number;
  quality?: number;
}): string {
  if (src.includes("images.pexels.com")) {
    const url = new URL(src);
    url.searchParams.set("w", String(Math.min(width, 1200)));
    return url.toString();
  }
  return src;
}
