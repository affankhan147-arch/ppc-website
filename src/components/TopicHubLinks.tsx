import Link from "next/link";
import { hubForPath } from "@/data/topicHubs";

// Koray hub wiring for pages already in the scheduled 50-day plan sequence
// only: one owner page per topic, spokes link up to the owner and across to
// siblings with distinct keyword anchors and an explicit scope line, so no
// two pages claim the same intent. Pages outside the mapped hubs render
// nothing. PlumbingHands is a free referral service, not a plumbing
// company: no licence, review, rating or price is claimed here; the matched
// provider's credentials and written price are confirmed directly with them.
export function TopicHubStrip({ path }: { path: string }) {
  const hub = hubForPath(path);
  if (!hub) return null;
  const isHub = hub.hub.href === path;
  const siblings = hub.spokes.filter((link) => link.href !== path);
  const current = isHub ? hub.hub : hub.spokes.find((link) => link.href === path);
  return (
    <aside
      aria-label={`Topic map: ${hub.title}`}
      className="mt-4 rounded-card border border-rule bg-paper-3 p-4 leading-7 text-ink-2"
    >
      <p className="text-xs font-semibold uppercase tracking-wide text-ink-2">
        Topic map — {isHub ? "hub owner: this page" : "supporting page: this page"}
      </p>
      <p className="mt-1">
      {isHub ? (
        <>
          This page is the hub for {hub.ownerIntent}. Supporting pages:{" "}
        </>
      ) : (
        <>
          For {hub.ownerIntent}, start with{" "}
          <Link href={hub.hub.href} className="font-bold text-accent underline hover:text-ink">
            {hub.hub.anchor}
          </Link>
          . Related:{" "}
        </>
      )}
      {siblings.map((link, index) => (
        <span key={link.href}>
          {index > 0 ? (index === siblings.length - 1 ? " and " : ", ") : ""}
          <Link href={link.href} className="font-bold text-accent underline hover:text-ink">
            {link.anchor}
          </Link>
        </span>
      ))}
      .{current ? <> {current.scope}</> : null}
      </p>
      {current ? (
        <p className="mt-2 text-sm leading-6">
          <strong className="text-ink">Boundary:</strong> this page owns {current.boundary}.
          Not this page? Use{" "}
          <Link href={current.boundaryHref} className="font-bold text-accent underline hover:text-ink">
            {current.boundaryAnchor}
          </Link>
          .
        </p>
      ) : null}
      <p className="mt-2 text-sm leading-6">
        PlumbingHands is a free referral service, not a plumbing company. Call{" "}
        <a href="tel:+18443978298" className="font-bold text-accent underline hover:text-ink">
          1-844-397-8298
        </a>{" "}
        to be connected with an independent local provider, and confirm that
        provider&apos;s Texas licence, scope and price in writing before approving work.
      </p>
    </aside>
  );
}

export default function TopicHubLinks({ path }: { path: string }) {
  const hub = hubForPath(path);
  if (!hub) return null;
  const links = [hub.hub, ...hub.spokes].filter((link) => link.href !== path);
  if (!links.length) return null;
  const isHub = hub.hub.href === path;
  const current = isHub ? hub.hub : hub.spokes.find((link) => link.href === path);
  return (
    <section aria-label={`Topic hub: ${hub.title}`} className="content-section">
      <h2 className="text-2xl font-bold text-ink">{hub.title}: topic hub</h2>
      <p className="mt-3 leading-7 text-ink-2">
        {isHub
          ? `This page owns ${hub.ownerIntent}. The supporting pages below each own one part of the topic.`
          : `The hub page owns ${hub.ownerIntent}. This page covers one part of it, so start with the hub, then use the supporting pages for your exact situation.`}
      </p>
      {current ? (
        <p className="mt-3 rounded-card border border-rule bg-paper-3 p-4 text-sm leading-6 text-ink-2">
          <span className="font-bold text-ink">{isHub ? "Hub owner — this page. " : "Supporting page — this page. "}</span>
          {current.scope} Boundary: this page owns {current.boundary} (the
          sibling for the other intent is linked once, in the topic map at the
          top of this page, so hub links are not repeated here).
        </p>
      ) : null}
      <div className="mt-4 overflow-x-auto rounded-card border border-rule bg-paper">
        <table className="w-full min-w-[36rem] text-left text-sm text-ink-2">
          <thead className="bg-paper-3 text-xs uppercase tracking-wide text-ink">
            <tr>
              <th scope="col" className="p-3">Page</th>
              <th scope="col" className="p-3">Covers</th>
              <th scope="col" className="p-3">Scope — what it owns</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-rule">
            {links.map((link) => (
              <tr key={link.href}>
                <td className="p-3 align-top">
                  <span className="text-xs font-semibold uppercase tracking-wide text-ink-2">
                    {link.href === hub.hub.href
                      ? "Hub owner"
                      : `Supporting page ${hub.spokes.findIndex((spoke) => spoke.href === link.href) + 1}`}
                  </span>
                  {/* Owner-dilution cap: each sibling is linked once, early,
                      in the topic-map strip; this scope table names the page
                      without repeating the same internal link. */}
                  <span className="mt-1 block font-bold text-ink">{link.anchor}</span>
                </td>
                <td className="p-3 align-top leading-6">{link.note}</td>
                <td className="p-3 align-top leading-6">{link.scope}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-6 text-ink-2">
        PlumbingHands is a free referral service, not a plumbing company. Confirm the matched
        provider&apos;s Texas licence, scope and price in writing directly with that provider
        before approving work.
      </p>
    </section>
  );
}
