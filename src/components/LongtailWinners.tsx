import { longtailWinners } from "@/data/longtailWinners";
export default function LongtailWinners({ path }: { path: string }) {
  const d = longtailWinners[path]; if (!d) return null;
  return (<section className="content-section"><h2 className="text-2xl font-bold text-ink">{d.anchor}</h2>
  <p className="mt-3 leading-7 text-ink-2">{d.depth}</p>
  {d.faq.map((f)=>(<details key={f.q} className="mt-3"><summary className="font-semibold text-ink">{f.q}</summary><p className="mt-2 leading-7 text-ink-2">{f.a}</p></details>))}
  </section>);}
