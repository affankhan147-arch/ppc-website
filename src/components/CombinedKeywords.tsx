import { combinedAnchors, combinedRender } from "@/data/combinedKeywords";

// Renders the combined-keywords owner section: natural heading, intro copy and
// FAQ <details>. Returns null for paths with no combined render entry.
export default function CombinedKeywords({ path }: { path: string }) {
  const d = combinedRender[path];
  if (!d) return null;
  return (
    <section className="content-section">
      <h2 className="text-2xl font-bold text-ink">{d.heading}</h2>
      {d.intro.map((p) => (
        <p key={p.slice(0, 40)} className="mt-3 leading-7 text-ink-2">{p}</p>
      ))}
      {d.faq.map((f) => (
        <details key={f.q} className="mt-3">
          <summary className="font-semibold text-ink">{f.q}</summary>
          <p className="mt-2 leading-7 text-ink-2">{f.a}</p>
        </details>
      ))}
    </section>
  );
}

// One natural winner-anchor sentence from a related cluster page to its owner.
export function CombinedAnchor({ from }: { from: string }) {
  const a = combinedAnchors[from];
  if (!a) return null;
  return (
    <p className="mt-6 leading-7 text-ink-2">
      {a.before}
      <a href={a.href} className="font-bold text-accent underline">{a.anchor}</a>
      {a.after}
    </p>
  );
}
