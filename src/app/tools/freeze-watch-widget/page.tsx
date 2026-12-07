import Link from "next/link";
import { ToolServiceCta } from "@/components/ToolServiceCta";
import { buildMetadata, truncateForMeta } from "@/lib/seo";
import { JsonLd, breadcrumbSchema, webApplicationSchema, webPageSchema } from "@/lib/schema";
import { InternalLinks, OfficialSources } from "@/components/PageSections";
import { sources } from "@/data/externalSources";
import { EmbedHowTo } from "@/components/WidgetPageExtras";
import { siteConfig } from "@/data/site";
import { CallButton } from "@/components/CallButton";

export const metadata = buildMetadata({
  title: "Free DFW Freeze Watch Widget (Live, Embeddable)",
  description: truncateForMeta(
    "A free, live-updating freeze-risk badge for Dallas-Fort Worth, sourced directly from the National Weather Service forecast."
  ),
  path: "/tools/freeze-watch-widget"
});

const embedCode = `<a href="${siteConfig.baseUrl}/guides/dfw-burst-pipes" target="_blank" rel="noopener">
  <img src="${siteConfig.baseUrl}/api/widgets/freeze-watch" alt="DFW Freeze Watch widget - live pipe freeze risk badge by Plumbing Hands" height="26" />
</a>`;

export default function FreezeWatchWidgetPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema(
            "/tools/freeze-watch-widget",
            "Free DFW Freeze Watch Widget",
            "A free, live-updating freeze-risk badge for Dallas-Fort Worth, sourced directly from the National Weather Service forecast."
          ),
          webApplicationSchema(
            "/tools/freeze-watch-widget",
            "Free DFW Freeze Watch Widget",
            "A free, live-updating freeze-risk badge for Dallas-Fort Worth, sourced directly from the National Weather Service forecast."
          ),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Tools", path: "/tools" },
            { name: "Freeze Watch Widget", path: "/tools/freeze-watch-widget" }
          ])
        ]}
      />

      <main className="page-shell">
        <div className="max-w-4xl mx-auto">
          <h1 className="display-title font-bold">
            Free DFW Freeze Watch Widget
          </h1>
          <p className="lead mt-4 mb-6">
            Unlike our other badges, this one updates automatically. It pulls the current
            overnight low forecast for Dallas-Fort Worth directly from the National Weather
            Service and flips to a freeze-risk warning whenever the forecast low is 32F or
            below - useful for real estate, property-management, HOA, and local-news sites
            that want a live winter-prep reminder without maintaining it themselves.
          </p>

          <div className="mb-6">
            <CallButton location="tool-freeze-watch-widget-top" />
          </div>

          <div className="bg-paper border-l-4 border-call p-5 mb-8 text-ink-2 text-sm">
            <p>
              Free to use on any site. The badge refreshes roughly hourly and never shows data
              older than a few hours. Keep it linked to the source page - don&apos;t alter the
              image or strip the link. That&apos;s the only condition.
            </p>
          </div>

          <section className="content-section">
            <h2 className="text-2xl font-bold text-ink mb-4">Live preview</h2>
            <div className="border border-rule rounded-card p-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/api/widgets/freeze-watch"
                alt="DFW Freeze Watch widget - live pipe freeze risk badge by Plumbing Hands"
                height={26}
                className="mb-3"
              />
              <p className="text-muted text-xs mb-3">
                Source: National Weather Service forecast for the Dallas-Fort Worth area (FWD
                office). Freeze risk is flagged when the forecast low is 32F or below.
              </p>
              <pre className="bg-paper text-ink-2 text-xs p-3 overflow-x-auto">
                <code>{embedCode}</code>
              </pre>
            </div>
          </section>

          <section className="content-section">
            <h2 className="text-2xl font-bold text-ink mb-3">How the freeze watch widget works</h2>
            <p className="text-ink-2 mb-4">
              The badge reads the National Weather Service forecast for the Dallas-Fort Worth area, issued by the NWS office in
              Fort Worth, and shows the coming overnight low. When that low is 32F or colder it switches to a freeze-risk warning.
              It refreshes roughly every hour, so any site that embeds it always shows the current forecast without anyone editing
              the page, and it goes quiet again on its own once the cold snap passes.
            </p>
            <p className="text-ink-2">
              Pipes in unheated attics, garages, crawl spaces and exterior walls are the most exposed, and the risk grows the longer
              temperatures stay below freezing. A single cold night is usually less dangerous than two or three hard-freeze nights in a
              row, which is when DFW homes see the most burst pipes.
            </p>
          </section>

          <section className="content-section">
            <h2 className="text-2xl font-bold text-ink mb-3">What to do when the widget shows a freeze warning</h2>
            <ul className="list-disc space-y-2 pl-5 text-ink-2">
              <li>Let faucets on exterior walls drip slowly overnight so water keeps moving through the pipes.</li>
              <li>Open the cabinet doors under kitchen and bathroom sinks on outside walls so warm air can reach the pipes.</li>
              <li>Disconnect and drain garden hoses, and cover outdoor hose bibs.</li>
              <li>Keep the thermostat at a steady temperature day and night instead of turning it down.</li>
              <li>Find the main water shutoff valve before a pipe breaks, and make sure it turns.</li>
              <li>Wrap exposed pipes in attics and garages with foam pipe insulation.</li>
            </ul>
          </section>

          <section className="content-section">
            <h2 className="text-2xl font-bold text-ink mb-3">If a pipe has already burst</h2>
            <p className="leading-7 mb-3">Shut off the main water valve first, then open the page for your city:</p>
            <ul className="grid gap-2 sm:grid-cols-2">
               {[["dallas", "Dallas"], ["fort-worth", "Fort Worth"], ["arlington", "Arlington"], ["plano", "Plano"], ["irving", "Irving"], ["garland", "Garland"], ["frisco", "Frisco"], ["mckinney", "McKinney"]].map(([slug, name]) => (
                   <li key={slug}><Link className="text-accent underline" href={`/cities/${slug}/burst-pipe-emergency`}>Burst pipe help in {name}</Link></li>
                 ))}
            </ul>
          </section>

          <EmbedHowTo name="freeze watch widget" />
          <ToolServiceCta
            links={[
              { label: "Burst pipe emergency", href: "/services/burst-pipe-emergency" }
            ]}
          />

          <OfficialSources
            title="Official freeze resources behind the DFW Freeze Watch widget"
            intro="The forecast data comes from the National Weather Service. These official pages show the freeze records behind it and what Texas home policies usually cover if a pipe does burst."
            links={[sources.nwsFreeze, sources.tdiBurstPipes, sources.tsbpeLookup]}
          />

          <div className="mt-10">
            <InternalLinks
              extra={[
                { label: "Burst Pipes in DFW", href: "/guides/dfw-burst-pipes" },
                { label: "How Often Does DFW Actually Freeze? (NWS Data)", href: "/guides/dfw-freeze-history" },
                { label: "Free DFW Data Badges (Embeddable)", href: "/tools/dfw-data-badges" },
                { label: "Free DFW Water Hardness Widget", href: "/tools/water-hardness-widget" },
                { label: "All Free Tools", href: "/tools" }
              ]}
            />
          </div>
        </div>
      </main>
    </>
  );
}
