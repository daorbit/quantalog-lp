import type { Metadata } from "next";
import { Eyebrow } from "@/components/ui";
import { Cta } from "@/components/sections/cta";
import { JsonLd } from "@/components/json-ld";
import { GuideGrid } from "@/components/guides/guide-grid";
import { GUIDES, GUIDE_CATEGORIES, guidePath, guidesIn } from "@/lib/guides";
import { graph, breadcrumbs, ORG_ID, SITE_ID } from "@/lib/schema";
import { pageTitle } from "@/lib/page-title";
import { site } from "@/lib/site";
import { pageAlternates } from "@/lib/alternates";

const TITLE = "Guides: analytics, AI assistants and lead forms";

const DESCRIPTION =
  "Step-by-step guides to connecting Google Analytics and Search Console to Claude and ChatGPT, cookieless analytics, checking website traffic and taking UPI payments in forms.";

export const metadata: Metadata = {
  title: pageTitle(TITLE),
  description: DESCRIPTION,
  alternates: pageAlternates("/guides"),
  openGraph: {
    type: "website",
    url: `${site.url}/guides`,
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function GuidesIndexPage() {
  const jsonLd = graph(
    {
      "@type": "CollectionPage",
      "@id": `${site.url}/guides#page`,
      name: TITLE,
      description: DESCRIPTION,
      url: `${site.url}/guides`,
      isPartOf: { "@id": SITE_ID },
      publisher: { "@id": ORG_ID },
      inLanguage: "en",
      mainEntity: {
        "@type": "ItemList",
        itemListElement: GUIDES.map((g, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: g.title,
          url: `${site.url}${guidePath(g.slug)}`,
        })),
      },
    },
    breadcrumbs([
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
    ])
  );

  return (
    <>
      <JsonLd data={jsonLd} />

      <section className="mx-auto max-w-6xl px-4 pb-14 pt-16 sm:px-6 sm:pb-24 sm:pt-28">
        <header className="mx-auto max-w-3xl text-center">
          <Eyebrow>Guides</Eyebrow>
          <h1 className="mt-4 text-balance text-display font-bold leading-[1.2] tracking-display">
            Get more from your data.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-lead leading-normal text-fg-muted">
            Short, practical answers to the questions people ask before they set up analytics, connect an AI
            assistant or put a form in front of customers.
          </p>
        </header>

        {GUIDE_CATEGORIES.map((category) => (
          <section key={category.id} aria-labelledby={`guides-${category.id}`} className="mt-12 sm:mt-20">
            <h2
              id={`guides-${category.id}`}
              className="text-[1.5rem] font-semibold tracking-tight text-fg sm:text-[1.75rem]"
            >
              {category.label}
            </h2>
            <div className="mt-6">
              <GuideGrid guides={guidesIn(category.id)} />
            </div>
          </section>
        ))}
      </section>

      <Cta location="guides_cta" />
    </>
  );
}
