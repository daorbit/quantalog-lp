import type { Doc } from "@/lib/docs";
import { H2, P, Ul, Li, A, Code, Callout, Pre } from "@/components/prose";
import { site } from "@/lib/site";

function Body() {
  return (
    <>
      <P>
        Quantalog is privacy-first web analytics with a real-time dashboard and a
        multi-tenant API. You can use it two ways: track your own sites from the
        dashboard, or embed analytics into your own product and offer it to your
        users — the way Vercel and Lovable do.
      </P>

      <H2 id="how-it-works">How it works</H2>
      <Ul>
        <Li>
          <b>Workspace</b> — your organisation. It owns your sites, your team, and
          your API keys.
        </Li>
        <Li>
          <b>Site</b> — a tracked property. Each site has a public{" "}
          <Code>siteId</Code> that the tracker script reports against.
        </Li>
        <Li>
          <b>Events</b> — pageviews, engagement, clicks, and custom events, sent by
          the tracking script embedded on your site.
        </Li>
      </Ul>

      <H2 id="quickstart">Quickstart</H2>
      <P>
        Sign up, create a site, and paste one script tag into your{" "}
        <Code>&lt;head&gt;</Code>. Real-time numbers appear within seconds.
      </P>
      <Pre label="index.html">{`<script async
  src="${site.api}/tracker.js"
  data-site="YOUR_SITE_ID"></script>`}</Pre>

      <Callout>
        The tracker is under 1&nbsp;KB, sets no cookies, and reports SPA route
        changes automatically. No consent banner required.
      </Callout>

      <H2 id="home">Your Home page</H2>
      <P>
        Home is a fixed overview of your most useful widgets. Each widget shows the
        logo of where its numbers come from (Quantalog, Google Search Console or
        Google Analytics) and has its own refresh button. To build your own layout,
        create a <A href="/docs/dashboards">dashboard</A>.
      </P>
      <Ul>
        <Li>
          <b>Online right now</b> shows how many people are on your sites and which
          pages they are reading. It is always on Home.
        </Li>
        <Li>
          <b>Countries</b> shows where your visitors are on a world map. Click a
          country to filter your analytics.
        </Li>
        <Li>
          Your Quantalog numbers sit next to Google Search Console, Google Analytics
          and SEO health. Widgets for a source you haven&apos;t connected show a
          button that opens its setup in Apps.
        </Li>
      </Ul>
      <P>On tablets the grid uses two columns, and on phones one.</P>

      <H2 id="next">Where to next</H2>
      <Ul>
        <Li>
          <A href="/docs/tracking">Install the tracker</A> — HTML, React, Next.js
          and Vue.
        </Li>
        <Li>
          <A href="/docs/custom-events">Custom events</A> — track signups,
          purchases, and conversions.
        </Li>
        <Li>
          <A href="/docs/platform-api">Platform API</A> — embed analytics into your
          own product.
        </Li>
      </Ul>
    </>
  );
}

export const overview: Doc = {
  slug: "overview",
  title: "Overview",
  description:
    "What Quantalog is, the core concepts, and a 60-second quickstart.",
  category: "Getting started",
  order: 1,
  Body,
};
