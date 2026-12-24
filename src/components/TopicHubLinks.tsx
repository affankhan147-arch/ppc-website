import Link from "next/link";
import { hubForPath } from "@/data/topicHubs";

// Renders the Koray hub wiring for a page already in the 50-day plan sequence:
// one link up to the hub owner plus sibling spokes, each with a distinct
// keyword anchor. Pages outside the mapped hubs render nothing, so this never
// expands scope ahead of the plan. The current page is excluded (no self-link).
export default function TopicHubLinks({ path }: { path: string }) {
  const hub = hubForPath(path);
  if (!hub) return null;
  const links = [hub.hub, ...hub.spokes].filter((link) => link.href !== path);
  if (!links.length) return null;
  const isHub = hub.hub.href === path;
  return (
    <section aria-label={`Topic hub: ${hub.title}`} className="content-section">
      <h2 className="text-2xl font-bold text-ink">{hub.title}: topic hub</h2>
      <p className="mt-3 leading-7 text-ink-2">
        {isHub
          ? "This page is the hub for this topic. The supporting pages below go deeper on each part of it."
          : "This page is part of a wider topic. Start with the hub page, then use the supporting pages for your exact situation."}
      </p>
      <ul className="mt-4 grid gap-3 md:grid-cols-2">
        {links.map((link) => (
          <li key={link.href} className="rounded-card border border-rule bg-paper p-4">
            <Link href={link.href} className="font-bold text-accent underline hover:text-ink">
              {link.anchor}
            </Link>
            <p className="mt-1 text-sm leading-6 text-ink-2">{link.note}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
