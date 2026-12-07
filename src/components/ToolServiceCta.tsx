import Link from "next/link";

// "Need a plumber now?" call-out shown directly below a tool's result panel
// (or, on widget/badge pages with no result panel, after the embed section),
// linking to the matching money service page. One shared component so all
// 17 tool pages carry the same call-out (Workstream A6 / D-PH-5, Week 1).
export function ToolServiceCta({ links }: { links: { label: string; href: string }[] }) {
  return (
    <section className="content-section" aria-label="Need a plumber now?">
      <div className="rounded-card border border-rule bg-paper p-5">
        <h2 className="text-xl font-bold text-ink">Need a plumber now?</h2>
        <p className="mt-2 leading-7 text-ink-2">
          If this looks urgent, request a provider connection for the matching service — confirm pricing,
          credentials, and scope directly with the matched provider.
        </p>
        <p className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="font-bold text-accent underline">
              {link.label}
            </Link>
          ))}
        </p>
      </div>
    </section>
  );
}
