import type { Metadata } from "next";
import Link from "next/link";
import { sql, ensureSchema, saveSiteCheck, isWidgetPresent } from "@/lib/db";
import { fetchSiteMeta } from "@/lib/meta";
import { IconArrowRight } from "../components/icons";
import BrowseClient, { type DirSite } from "./BrowseClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Browse human-written blogs — no AI content",
  description:
    "Browse and search blogs and sites that display the No AI Content stamp — written by real people, filterable by category and region. Find blogs which don't use AI to generate content.",
  alternates: { canonical: "/browse" },
};

type DbSite = DirSite & {
  check_at: string | null;
  has_widget: boolean | null;
  last_seen: string;
};

/** Only sites whose widget is verifiably present right now are listed. Null
    when the list could not be read, which is not the same as an empty one. */
async function getSites(): Promise<DbSite[] | null> {
  try {
    await ensureSchema();
    const sites = (await sql`
      SELECT domain, author, region, category, title, description,
             has_widget, check_at, first_seen, last_seen
      FROM sites
      ORDER BY first_seen ASC
    `) as DbSite[];
    await checkSites(sites);
    return sites.filter(isWidgetPresent);
  } catch (err) {
    console.error("[browse] error", err);
    return null;
  }
}

/**
 * One homepage fetch per site yields both the card metadata (title,
 * description) and the widget-presence verdict. At most 6 sites whose last
 * check is >24h old are re-checked per page view (in parallel, 6s timeout
 * each) so the page keeps loading fast; check_at is stamped even on
 * failure so dead sites aren't retried on every view.
 */
async function checkSites(sites: DbSite[]): Promise<void> {
  const staleBefore = Date.now() - 24 * 3600 * 1000;
  const stale = sites
    .filter((s) => !s.check_at || new Date(s.check_at).getTime() < staleBefore)
    .slice(0, 6);
  if (stale.length === 0) return;

  await Promise.all(
    stale.map(async (s) => {
      const meta = await fetchSiteMeta(s.domain);
      s.title = meta.title ?? s.title;
      s.description = meta.description ?? s.description;
      s.has_widget = meta.hasWidget ?? s.has_widget;
      await saveSiteCheck(s.domain, meta.title, meta.description, meta.hasWidget).catch(() => {});
    }),
  );
}

export default async function Browse({
  searchParams,
}: {
  searchParams: { region?: string; category?: string; q?: string };
}) {
  const all = await getSites();

  return (
    <div className="sw-wrap">
      <header className="sw-hero nac-hero-row">
        <div className="sw-hero-text">
          <h1 className="sw-hero-title">Sites written by hand</h1>
          <p className="sw-hero-line">
            Everyone here shows the stamp and says a person wrote it. Find something to read.
          </p>
        </div>
        <p className="sw-btns">
          <Link className="sw-btn sw-btn-ink" href="/badge">
            Add your site
          </Link>
        </p>
      </header>

      {all ? (
        <BrowseClient
          sites={all.map(({ check_at, has_widget, last_seen, ...s }) => s)}
          initialRegions={searchParams.region || ""}
          initialCategories={searchParams.category || ""}
          initialQuery={searchParams.q || ""}
        />
      ) : (
        <div className="sw-empty">
          <h2 className="sw-empty-title">The list could not be read just now</h2>
          <p className="sw-empty-line">Nothing is lost. Please try again in a minute.</p>
          <p className="sw-btns">
            <a className="sw-btn" href="/browse">
              Try again
            </a>
          </p>
        </div>
      )}

      <section className="sw-section sw-section-ruled nac-below" aria-labelledby="listing">
        <div className="nac-pair nac-pair-side">
          <h2 className="sw-h2" id="listing">
            What being listed means
          </h2>
          <div className="sw-stack sw-stack-4">
            <p className="sw-quiet">
              Each site declares that its writing is human. AI may polish a sentence, but it may not
              write the post. NAC looks for the stamp again about once a day, so a site that takes it
              down leaves the list within about a week. Nobody can prove how a text was written, and NAC does not claim to.
            </p>
            <p>
              <Link className="sw-link-more" href="/eligibility">
                Read the rules <IconArrowRight />
              </Link>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
