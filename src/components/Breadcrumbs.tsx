import Link from "next/link";

export function Breadcrumbs({ items }: { items: { label: string; href: string }[] }) {
  return (
    <nav className="relative z-0 scroll-mt-24 pt-4 text-sm font-semibold text-muted" aria-label="Breadcrumb">
      <ol className="flex flex-wrap gap-2">
        <li><Link href="/" className="hover:text-ink">Home</Link></li>
        {items.map((item) => (
          <li key={item.href} className="before:mr-2 before:content-['/']">
            <Link href={item.href} className="hover:text-ink">{item.label}</Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}
