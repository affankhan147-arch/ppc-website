// Custom next/image loader: direct Pexels CDN, cap 640 for speed.
export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }): string {
  if (src.includes("images.pexels.com")) {
    const url = new URL(src);
    url.searchParams.set("w", String(Math.min(width, 640)));
    return url.toString();
  }
  return src;
}
