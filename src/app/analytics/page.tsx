import { BUILD_DATE } from "@/lib/build-date";
import type { Metadata } from "next";
import { IconAlertTriangle, IconBookmarkPlus, IconCalendarEvent, IconDownload, IconFilter, IconGitCompare, IconLink, IconClick, IconShare, IconTarget } from "@tabler/icons-react";
import { FeatureHero } from "@/components/feature-hero";
import { OrbitStrip } from "@/components/orbit-strip";
import { BigStats } from "@/components/big-stats";
import { SplitStory } from "@/components/split-story";
import { Analytics } from "@/components/sections/analytics";
import { Heatmap } from "@/components/sections/heatmap";
import { Cta } from "@/components/sections/cta";
import { ProductSection } from "@/components/product/product-section";
import { ProductFeatureGrid, type ProductFeature } from "@/components/product/product-feature-grid";
import { ProductFaq } from "@/components/product/product-faq";
import { RelatedProducts } from "@/components/product/related-products";
import { ProductComparisons } from "@/components/product/product-comparisons";
import { LiveVisitsVisual } from "@/components/product/visuals/live-visits-visual";
import { JsonLd } from "@/components/json-ld";
import { graph, breadcrumbs, service, article, ORG_ID, SITE_ID } from "@/lib/schema";
import { pageTitle } from "@/lib/page-title";
import { site } from "@/lib/site";
import { seoKeywords } from "@/lib/seo-keywords";
import { pageAlternates } from "@/lib/alternates";

const PUBLISHED = "2025-11-01";
const MODIFIED = BUILD_DATE;

const TITLE = "Cookieless web analytics without a consent banner";

const META_DESCRIPTION =
  "Real-time cookieless web analytics with no consent banner: live visitors, funnels, goals and retention cohorts, computed from every event and never sampled.";

const DESCRIPTION =
  "Quantalog counts every visitor the moment they land. It sets no cookies, so you need no consent banner, and every number comes from every event instead of a sample.";

const stats = [
  { value: "8", unit: "KB", label: "Tracker, gzipped" },
  { value: "~3", unit: "s", label: "To your first pageview" },
  { value: "0", label: "Cookies set" },
  { value: "100", unit: "%", label: "Of events counted" },
] as const;

const features: ProductFeature[] = [
  {
    icon: IconTarget,
    title: "Conversions",
    body: "Define conversions from pages or events and track their rate over any window.",
    href: "/docs/conversions",
  },
  {
    icon: IconClick,
    title: "Custom events",
    body: "Track signups, purchases and any other action with one line of code.",
    href: "/docs/custom-events",
  },
  {
    icon: IconFilter,
    title: "Filters & segments",
    body: "Click any breakdown to re-scope the whole dashboard, and stack filters to answer narrower questions.",
    href: "/docs/filters",
  },
  {
    icon: IconGitCompare,
    title: "Period comparisons",
    body: "Measure every metric against the previous period, last year, or any baseline you choose.",
    href: "/docs/comparisons",
  },
  {
    icon: IconLink,
    title: "Channels",
    body: "Traffic grouped by how it arrived: direct, organic search, paid, social, email or referral.",
    href: "/docs/channels",
  },
  {
    icon: IconDownload,
    title: "Outbound & downloads",
    body: "Clicks that leave your site and file downloads are tracked automatically.",
    href: "/docs/outbound",
  },
  {
    icon: IconAlertTriangle,
    title: "Error tracking",
    body: "Uncaught JavaScript errors and broken resources surface per page, straight from the tracker.",
    href: "/docs/error-tracking",
  },
  {
    icon: IconCalendarEvent,
    title: "Date ranges & export",
    body: "Scope any view to a custom range and download the raw events as Excel or CSV.",
    href: "/docs/exporting",
  },
  {
    icon: IconShare,
    title: "Public dashboards",
    body: "Turn on the Public Dashboard app and share a read-only view at a link, with the panels you choose.",
    href: "/docs/public-dashboards",
  },
  {
    icon: IconBookmarkPlus,
    title: "Saved segments & markers",
    body: "Save the filters you use often and annotate charts with deploys, campaigns and incidents.",
    href: "/docs/segments-markers",
  },
];

const faqs = [
  {
    q: "How real-time is the dashboard?",
    a: "A visit shows up within a couple of seconds. The live count and the last five minutes update on their own, and the rest of the dashboard refreshes when you open it or press Refresh.",
  },
  {
    q: "Do funnels and cohorts cost extra?",
    a: "Retention cohorts and every breakdown are on every plan, Free included. Plans differ in how many events they record and how much history they keep. Funnels is a Quantalog app a workspace admin unlocks once in Apps, with no subscription, and Goals is a free app you turn on in the same place.",
  },
  {
    q: "Is the data sampled?",
    a: "No. Every figure is counted from every event in the range you pick, so the number you send a client is the real one.",
  },
  {
    q: "Does it work with single-page apps?",
    a: "Yes. The tracker listens for client-side route changes, so React, Next.js, Vue and other single-page apps report each new page without extra code.",
  },
  {
    q: "Can I share a dashboard with a client?",
    a: "Yes. Turn on the Public Dashboard app and you get a read-only page your client opens without an account. You choose which panels they see.",
  },
  {
    q: "Can I get my raw data out?",
    a: "Yes. Pick a date range on any view and download the events behind it as Excel or CSV.",
  },
];

export const metadata: Metadata = {
  title: pageTitle(TITLE),
  description: META_DESCRIPTION,
  alternates: pageAlternates("/analytics"),
  other: {
    "article:published_time": PUBLISHED,
    "article:modified_time": MODIFIED,
  },
  keywords: seoKeywords("analytics"),
  openGraph: {
    type: "website",
    url: `${site.url}/analytics`,
    title: TITLE,
    description: META_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: META_DESCRIPTION,
  },
};

export default function AnalyticsPage() {
  const jsonLd = graph(
    {
      "@type": "WebPage",
      "@id": `${site.url}/analytics#page`,
      name: TITLE,
      description: META_DESCRIPTION,
      url: `${site.url}/analytics`,
      isPartOf: { "@id": SITE_ID },
      publisher: { "@id": ORG_ID },
      inLanguage: "en",
    },
    service({
      path: "/analytics",
      name: TITLE,
      description: META_DESCRIPTION,
      serviceType: "Web analytics",
    }),
    article({
      path: "/analytics",
      headline: TITLE,
      description: META_DESCRIPTION,
      published: PUBLISHED,
      modified: MODIFIED,
    }),
    {
      "@type": "FAQPage",
      "@id": `${site.url}/analytics#faq`,
      isPartOf: { "@id": SITE_ID },
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    breadcrumbs([
      { name: "Home", path: "/" },
      { name: "Analytics", path: "/analytics" },
    ])
  );

  return (
    <>
      <JsonLd data={jsonLd} />

      <FeatureHero
        eyebrow="Cookieless analytics"
        title={
          <>
            Analytics that counts the visitors
            <br className="hidden sm:block" />{" "}
            <span className="text-accent">who never click Accept.</span>
          </>
        }
        description={DESCRIPTION}
        primary={{ label: "Start free" }}
        secondary={{ label: "See the live demo" }}
        visual={<LiveVisitsVisual />}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="border-y border-border py-12 sm:py-16">
          <BigStats stats={stats} />
        </div>
      </div>

      <Analytics />

      <Heatmap />

      <ProductSection
        eyebrow="Reports"
        title="The reports you would build in GA4, already built."
        body="Free and paid plans get the same reports. Paid plans record more events and keep more history, and Funnels is a one-time unlock."
        link={{ label: "Read the analytics docs", href: "/docs/tracking" }}
        bordered
      >
        <ProductFeatureGrid features={features} columns={3} />
      </ProductSection>

      <SplitStory
        eyebrow="Why it's different"
        title="Complete numbers, the moment they happen."
        link={{ label: "How the privacy model works", href: "/docs/privacy" }}
      >
        <p>
          <span className="font-semibold text-fg">Nobody declines, so nobody is missing.</span> Quantalog
          sets no cookies and stores nothing in the browser, so there is no banner to click away and no visitor
          who quietly drops out of your report.
        </p>
        <p>
          <span className="font-semibold text-fg">Nothing is sampled or estimated.</span> Every figure is
          computed from every event in the range you choose, however large the site or the date range.
        </p>
        <p>
          <span className="font-semibold text-fg">It is live.</span> A visit appears within seconds
          instead of after an overnight processing job, so you can watch a launch as it happens.
        </p>
      </SplitStory>

      <OrbitStrip
        body="Orbit sits on every page of the dashboard. Ask what a metric means or where a report lives, and on the Pro plan it reads your numbers to tell you why one moved."
        examples={[
          "Why did traffic drop on Tuesday?",
          "Which page loses the most visitors?",
          "What counts as a bounce here?",
        ]}
      />

      <ProductFaq faqs={faqs} idPrefix="analytics-faq" />

      <ProductComparisons
        category="analytics"
        title="Leaving another analytics tool?"
        body="Side-by-side comparisons with the analytics tools teams most often leave, including where the other tool is the better choice."
      />

      <RelatedProducts hrefs={["/seo-audits", "/search-visibility", "/reports"]} />

      <Cta
        title="One script tag, live in a minute."
        body="The Free plan covers one site and 10,000 events a month, and stays free. Add the snippet and watch your first visitor arrive."
        secondary={{ label: "See the live demo", href: `${site.app}/login` }}
        location="analytics_cta"
      />
    </>
  );
}
