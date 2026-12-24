import { postedMaterial } from "@/data/postedMaterial";

// Simple section below the matching website article (user order 24 Dec 2026):
// lists material posted on other platforms for this article and marks each
// item's review status. It is not a customer-review or rating section and
// carries no Review/AggregateRating schema. Renders nothing when this article
// has no verified posted material yet.
export default function PostedMaterialReviews({ articlePath }: { articlePath: string }) {
  const items = postedMaterial.filter((item) => item.articlePath === articlePath);
  if (!items.length) return null;
  return (
    <section aria-label="Reviews and posted material" className="content-section">
      <h2 className="text-2xl font-bold text-ink">Review this article</h2>
      <p className="mt-3 leading-7 text-ink-2">
        This topic was also posted on our other channels. Read it there and
        leave your review on that post; each item is marked with its current
        review status.
      </p>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item.url} className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="text-xs font-semibold uppercase tracking-wide text-ink-2">{item.platform}</span>
            <a href={item.url} target="_blank" rel="noopener noreferrer" className="font-bold text-accent underline hover:text-ink">
              {item.title}
            </a>
            <span className="text-xs text-ink-2">{item.date}</span>
            <span className="rounded-full border border-rule px-2 py-0.5 text-xs text-ink-2">{item.reviewStatus}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
