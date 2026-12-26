import { BUILD_DATE } from "@/lib/build-date";
import type { Metadata } from "next";
import { FeatureHero } from "@/components/feature-hero";
import { BigStats } from "@/components/big-stats";
import { Cta } from "@/components/sections/cta";
import { ProductSection } from "@/components/product/product-section";
import { FeatureRows, type FeatureRow } from "@/components/product/feature-rows";
import { RevealOnView } from "@/components/product/reveal-on-view";
import { ProductFeatureGrid } from "@/components/product/product-feature-grid";
import { ProductSteps } from "@/components/product/product-steps";
import { ProductChecklist } from "@/components/product/product-checklist";
import { ProductFaq } from "@/components/product/product-faq";
import { RelatedProducts } from "@/components/product/related-products";
import { GoogleHeroVisual } from "@/components/google-data/google-hero-visual";
import { Ga4Panel, SearchConsolePanel } from "@/components/google-data/google-showcase";
import { AssistantChat } from "@/components/ai-assistants/assistant-chat";
import { GOOGLE_CHATS } from "@/components/google-data/google-chats";
import { GOOGLE_DATA_PATH as PATH } from "@/components/google-data/google-data-path";
import {
  GOOGLE_FAQS,
  GOOGLE_FEATURES,
  GOOGLE_PRIVACY,
  GOOGLE_STATS,
  GOOGLE_STEPS,
} from "@/components/google-data/google-page-content";
import { JsonLd } from "@/components/json-ld";
import { graph, breadcrumbs, service, article, ORG_ID, SITE_ID } from "@/lib/schema";
import { pageTitle } from "@/lib/page-title";
import { site } from "@/lib/site";
import { seoKeywords } from "@/lib/seo-keywords";
import { pageAlternates } from "@/lib/alternates";

const TITLE = "Google Analytics 4 and Search Console in one dashboard";
const PUBLISHED = "2026-12-09";
const MODIFIED = BUILD_DATE;

const META_DESCRIPTION =
  "Connect GA4 and Google Search Console with read-only access. See users, sessions, key events, clicks and rankings next to your cookieless traffic and leads.";

const DESCRIPTION =
  "GA4 users, sessions and key events beside Search Console clicks and rankings, next to your own cookieless traffic. Read-only, and ready in minutes.";

const ROWS: readonly FeatureRow[] = [
  {
    eyebrow: "Google Analytics 4",
    title: "Your GA4 reports, without the GA4 maze.",
    body: "Home shows users, sessions, engagement and key events once a property is connected. Build a Google Analytics board from channels, pages, landing pages, events, countries and devices, and lay it out the way your team reads it.",
    link: { label: "Set up Google Analytics", href: "/docs/google-analytics" },
    visual: (
      <RevealOnView>
        <Ga4Panel />
      </RevealOnView>
    ),
  },
  {
    eyebrow: "Search Console",
    title: "What people searched, and what to fix next.",
    body: "Clicks, impressions, click-through and average position for every query and page, with a ranked list of the queries close to page one and the pages losing clicks. Index status and sitemaps are one click away.",
    link: { label: "Explore Search visibility", href: "/search-visibility" },
    visual: (
      <RevealOnView>
        <SearchConsolePanel />
      </RevealOnView>
    ),
  },
  {
    eyebrow: "AI assistants",
    title: "Ask Claude or ChatGPT about your Google data.",
    body: "Connect Quantalog to Claude, ChatGPT, Claude Code, Cursor or another AI tool once. It reads the same GA4 and Search Console reports as your dashboard, across every workspace you approve, and never changes anything in Google.",
    link: { label: "Connect an AI assistant", href: "/docs/ai-assistants" },
    visual: <AssistantChat chats={GOOGLE_CHATS} />,
  },
];

export const metadata: Metadata = {
  title: pageTitle(TITLE),
  description: META_DESCRIPTION,
  alternates: pageAlternates(PATH),
  other: {
    "article:published_time": PUBLISHED,
    "article:modified_time": MODIFIED,
  },
  keywords: seoKeywords("googleData"),
  openGraph: {
    type: "website",
    url: `${site.url}${PATH}`,
    title: TITLE,
    description: META_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: META_DESCRIPTION,
  },
};

export default function GoogleDataPage() {
  const jsonLd = graph(
    {
      "@type": "WebPage",
      "@id": `${site.url}${PATH}#page`,
      name: TITLE,
      description: META_DESCRIPTION,
      url: `${site.url}${PATH}`,
      isPartOf: { "@id": SITE_ID },
      publisher: { "@id": ORG_ID },
      inLanguage: "en",
    },
    service({
      path: PATH,
      name: TITLE,
      description: META_DESCRIPTION,
      serviceType: "Google Analytics and Search Console reporting",
    }),
    article({
      path: PATH,
      headline: TITLE,
      description: META_DESCRIPTION,
      published: PUBLISHED,
      modified: MODIFIED,
    }),
    {
      "@type": "FAQPage",
      "@id": `${site.url}${PATH}#faq`,
      isPartOf: { "@id": SITE_ID },
      mainEntity: GOOGLE_FAQS.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    breadcrumbs([
      { name: "Home", path: "/" },
      { name: "Google Analytics & Search Console", path: PATH },
    ])
  );

  return (
    <>
      <JsonLd data={jsonLd} />

      <FeatureHero
        eyebrow="Google Analytics & Search Console"
        title={
          <>
            GA4 and Search Console,
            <br className="hidden sm:block" />{" "}
            <span className="text-accent">in one place.</span>
          </>
        }
        description={DESCRIPTION}
        primary={{ label: "Connect Google" }}
        secondary={{ label: "Read the docs", href: "/docs/google-analytics" }}
        visual={<GoogleHeroVisual />}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="border-y border-border py-12 sm:py-16">
          <BigStats stats={GOOGLE_STATS} />
        </div>
      </div>

      <section>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 section-y">
          <FeatureRows rows={ROWS} />
        </div>
      </section>

      <ProductSection
        eyebrow="What you get"
        title="Everything Google knows. Next to what you know."
        body="Google's reports, your own cookieless analytics, and the leads they turned into, in the same workspace."
        bordered
      >
        <ProductFeatureGrid features={GOOGLE_FEATURES} columns={4} />
      </ProductSection>

      <ProductSection eyebrow="Setup" title="No Google sign-in. Three steps." bordered>
        <ProductSteps steps={GOOGLE_STEPS} />
      </ProductSection>

      <ProductSection eyebrow="Privacy" title="Read-only, and yours to revoke." bordered>
        <ProductChecklist items={GOOGLE_PRIVACY} />
      </ProductSection>

      <ProductFaq faqs={GOOGLE_FAQS} idPrefix="google-faq" />

      <RelatedProducts hrefs={["/search-visibility", "/analytics", "/reports"]} />

      <Cta
        title="Bring your Google data home."
        body="Add your site, share read-only access with Quantalog's email, and read GA4 and Search Console next to your own traffic. Included on the free plan."
        secondary={{ label: "Read the docs", href: "/docs/google-analytics" }}
        location="google_data_cta"
      />
    </>
  );
}
