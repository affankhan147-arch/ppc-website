import { inBodyVisuals } from "@/data/inBodyVisuals";
export default function InBodyVisual({ path }: { path: string }) {
  const visual = inBodyVisuals[path];
  if (!visual) return null;
  return (
    <figure aria-label={visual.title} className="mt-6 rounded-card border border-rule bg-paper-3 p-4">
      <figcaption className="font-bold text-ink">{visual.title}</figcaption>
      <ol className="mt-3 grid gap-2 sm:grid-cols-4">
        {visual.steps.map((step, index) => (
          <li key={step} className="rounded-card bg-paper p-3 text-sm leading-6 text-ink-2">
            <strong className="text-accent">{index + 1}.</strong> {step}
          </li>
        ))}
      </ol>
    </figure>
  );
}
