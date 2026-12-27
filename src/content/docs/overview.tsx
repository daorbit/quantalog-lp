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
        Sign up, name your workspace and add your website. Then pick where your
        numbers come from. One is enough to start, and you can add the others later
        from Home.
      </P>
      <Ul>
        <Li>
          <b>Google Analytics</b> — add our email to your GA4 property as a Viewer and
          paste the property ID. <A href="/docs/google-analytics#connecting">See how</A>.
        </Li>
        <Li>
          <b>Google Search Console</b> — add our email as a user, and we find your
          property. <A href="/docs/search-visibility#connecting">See how</A>.
        </Li>
        <Li>
          <b>The Quantalog script</b> — paste one script tag into your{" "}
          <Code>&lt;head&gt;</Code>. Real-time numbers appear within seconds.
        </Li>
      </Ul>
      <P>
        Each one is checked before you move on. You can also skip this step: forms,
        invoices, tasks and scheduled posts work without any of them.
      </P>
      <Pre label="index.html">{`<script async
  src="${site.api}/tracker.js"
  data-site="YOUR_SITE_ID"></script>`}</Pre>

      <Callout>
        The tracker is about 8&nbsp;KB gzipped, sets no cookies, and reports SPA route
        changes automatically. No consent banner required.
      </Callout>

      <H2 id="home">Your Home page</H2>
      <P>
        Home follows what you connected. With only Google Analytics or Search
        Console, it shows those numbers for the last 7 or 30 days, and a link to add
        the next source. With nothing connected yet, the map shows zeros and the cards
        below it show a blurred sample of what you will see. Each card has a
        button for the source that fills it, and <b>Connect data</b> at the top opens
        the full list.
      </P>
      <P>
        Once the Quantalog script is on your site, Home shows today&apos;s visitors on
        a live world map, with this week&apos;s numbers below it. It covers every site
        in your workspace. To build your own layout, create a{" "}
        <A href="/docs/dashboards">dashboard</A>.
      </P>
      <Ul>
        <Li>
          <b>The map</b> starts with today&apos;s visitors. Switch it to Google clicks or
          GA4 users, click a country to zoom in, or click <b>online now</b> at the top
          to see who is on your sites this minute.
        </Li>
        <Li>
          <b>Replay</b> plays today back hour by hour on the map. <b>Today by hour</b>{" "}
          lists when people arrived; click an hour to see the map at that time.
        </Li>
        <Li>
          <b>This week</b> compares visitors, pageviews, visit time, bounce rate and
          Google results with the 7 days before.
        </Li>
        <Li>
          <b>Pages, Sources and Google searches</b> show what people read, where they
          came from and what they searched for. Latest visitors sits beside them;
          click a visit to see it on the map.
        </Li>
        <Li>
          <b>Busy hours, devices and Google rankings</b> cover the last 7 days. If
          Google Search Console or Google Analytics isn&apos;t connected yet, admins
          see a link to set it up.
        </Li>
      </Ul>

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
