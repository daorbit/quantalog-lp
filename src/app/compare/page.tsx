import type { Metadata } from "next";
import { getAllComparisons, getComparisonsByCategory } from "@/lib/comparisons";
import { Eyebrow } from "@/components/ui";
import { Compare } from "@/components/sections/compare";
import { Cta } from "@/components/sections/cta";
import { CompareCard } from "@/components/compare/compare-card";
import { JsonLd } from "@/components/json-ld";
import { graph, breadcrumbs, ORG_ID, SITE_ID } from "@/lib/schema";
import { pageTitle } from "@/lib/page-title";
import { site } from "@/lib/site";
import { pageAlternates } from "@/lib/alternates";

// const TITLE = "Google Analytics, Typeform and Zoho alternatives";
const TITLE = "Google Analytics and Typeform alternatives";

const DESCRIPTION =
  // "How Quantalog compares to Google Analytics, Plausible, Google Forms, Typeform, Calendly, Zoho Invoice, AgencyAnalytics and other tools: features, limits and price, including where the other tool is the better choice.";
  "How Quantalog compares to Google Analytics, Plausible, Google Forms, Typeform, Calendly, AgencyAnalytics and other tools: features, limits and price, including where the other tool is the better choice.";

export const metadata: Metadata = {
  title: pageTitle(TITLE),
  description: DESCRIPTION,
  alternates: pageAlternates("/compare"),
  openGraph: {
    type: "website",
    url: `${site.url}/compare`,
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function ComparisonsIndexPage() {
  const comparisons = getAllComparisons();
  const groups = getComparisonsByCategory();

  const jsonLd = graph(
    {
      "@type": "CollectionPage",
      "@id": `${site.url}/compare#page`,
      name: TITLE,
      description: DESCRIPTION,
      url: `${site.url}/compare`,
      isPartOf: { "@id": SITE_ID },
      publisher: { "@id": ORG_ID },
      inLanguage: "en",
      mainEntity: {
        "@type": "ItemList",
        itemListElement: comparisons.map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: c.title,
          url: `${site.url}/compare/${c.slug}`,
        })),
      },
    },
    breadcrumbs([
      { name: "Home", path: "/" },
      { name: "Comparisons", path: "/compare" },
    ])
  );

  return (
    <>
      <JsonLd data={jsonLd} />

      <section className="mx-auto max-w-6xl px-4 pb-14 pt-16 sm:px-6 sm:pb-24 sm:pt-28">
        <header className="mx-auto max-w-3xl text-center">
          <Eyebrow>Compare</Eyebrow>
          <h1 className="mt-4 text-balance text-display font-bold leading-[1.2] tracking-display">
            {site.name} vs the rest.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-lead leading-normal text-fg-muted">
            {comparisons.length} side-by-side comparisons with the tools teams most often leave — each
            one says plainly where the other tool is the better choice.
          </p>
        </header>

        {groups.map(({ category, comparisons: items }) => (
          <section
            key={category.id}
            aria-labelledby={`compare-${category.id}`}
            className="mt-12 sm:mt-20"
          >
            <h2
              id={`compare-${category.id}`}
              className="text-[1.5rem] font-semibold tracking-tight text-fg sm:text-[1.75rem]"
            >
              {category.label}
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
              {items.map((c) => (
                <li key={c.slug}>
                  <CompareCard comparison={c} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </section>

      <div className="border-t border-border">
        <Compare showLinks={false} />
      </div>

      <Cta />
    </>
  );
}
