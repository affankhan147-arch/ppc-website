import { v3OwnerDepth } from "@/data/v3OwnerDepth";
export default function V3OwnerDepth({ path }: { path: string }) {
  const d = v3OwnerDepth[path];
  if (!d) return null;
  return (
    <section className="content-section">
      <h2 className="text-2xl font-bold text-ink">{d.heading}</h2>
      {d.paragraphs.map((p) => (
        <p key={p.slice(0, 32)} className="mt-3 leading-7 text-ink-2">{p}</p>
      ))}
      <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-ink-2">
        {d.bullets.map((b) => (
          <li key={b.slice(0, 32)}>{b}</li>
        ))}
      </ul>
    </section>
  );
}
