import type { Guide } from "./types";
import { searchConsoleConnectStep } from "./shared";

const PUBLISHED = "2026-12-11";

export const searchConsoleGuides: Guide[] = [
  {
    slug: "search-console-quick-wins",
    category: "search",
    name: "Search Console quick wins",
    title: "Find keywords close to page one in Google Search Console",
    headline: "The keywords one push away from page one.",
    description:
      "Find the queries ranking in positions 4 to 20 with real impressions, the pages that could rank higher, and the ones losing clicks, ranked by estimated impact.",
    answer:
      "Quick wins are queries where you already rank in positions 4 to 20 and get impressions, so a better title, more complete content or a few internal links can move them onto page one. Quantalog's Search visibility Insights tab finds them from your Search Console data automatically and ranks them by estimated impact, next to page-one results earning fewer clicks than their position usually gets and pages or queries losing clicks.",
    keywords: [
      "Search Console quick wins",
      "keywords on page 2 of Google",
      "find keywords close to page one",
      "striking distance keywords",
      "Search Console keyword opportunities",
      "how to rank higher on Google",
      "keyword ranking kaise check kare",
      "google par website ki ranking kaise dekhe",
    ],
    published: PUBLISHED,
    promises: ["Ranked by impact", "Positions 4 to 20", "No spreadsheet work"],
    steps: [
      searchConsoleConnectStep,
      {
        title: "Open Insights",
        body: "In Search visibility, open the Insights tab. Each item shows the query or page, the numbers behind it and an estimated impact.",
      },
      {
        title: "Fix the top few, then re-check",
        body: "Improve the page that ranks for each query, then come back after Google's two to three day delay and compare the period against the one before.",
      },
    ],
    sections: [
      {
        heading: "Why positions 4 to 20",
        paragraphs: [
          "Most clicks go to the first few results. A query at position 12 with thousands of impressions earns almost nothing today, but Google already thinks the page is relevant, so it is far easier to lift than a query you don't rank for at all.",
          "Doing this by hand means exporting queries, filtering by position and impressions, and matching them to pages. Insights does that on every visit.",
        ],
      },
      {
        heading: "What to change on the page",
        paragraphs: [
          "Open the query's side panel to see every page that ranks for it. Put the query, in the searcher's words, into the title and the first heading of the best page, answer it fully near the top, and link to that page from your related pages with descriptive anchor text.",
          "If two of your pages rank for the same query, pick one and point the other at it, so they stop splitting the clicks.",
        ],
      },
    ],
    checklist: {
      eyebrow: "Insights finds",
      title: "Four kinds of opportunity.",
      items: [
        "Queries in positions 4 to 20 that could reach page one",
        "Page-one results earning fewer clicks than their position usually gets",
        "Pages losing clicks against the previous period",
        "Queries losing clicks against the previous period",
        "The biggest gains and losses in the Top movers chart",
        "An estimated impact on every item",
      ],
    },
    faqs: [
      {
        q: "What are quick wins in Search Console?",
        a: "Queries your site already ranks for in positions 4 to 20 with meaningful impressions. They are the easiest to move onto page one because Google already sees the page as relevant.",
      },
      {
        q: "Which plan includes search insights?",
        a: "Starter shows the top 5 per insight with up to 3 months of history. Pro shows full insights and up to 16 months. Free connects Search Console with the last 7 days and the top 10 queries and pages.",
      },
      {
        q: "Keyword ranking kaise check kare?",
        a: "Google Search Console ko Quantalog se jodiye. Search visibility ke Queries tab me har keyword ki average position, clicks aur impressions dikhte hain, aur Insights tab bataata hai kaun se keyword page one ke paas hain.",
      },
      {
        q: "How soon will a change show up?",
        a: "Google publishes Search Console data with a delay of about two to three days, and rankings often take longer to settle. Compare a few weeks after the change against the weeks before it.",
      },
    ],
    docs: { label: "Read the Search visibility docs", href: "/docs/search-visibility#reports" },
    related: ["/search-visibility", "/seo-audits", "/google-analytics-search-console"],
  },
  {
    slug: "check-if-page-is-indexed",
    category: "search",
    name: "Check if a page is indexed",
    title: "How to check if a page is indexed by Google, and why it isn't",
    headline: "Is your page on Google? Ask Google directly.",
    description:
      "Check whether a page is indexed with Google's URL Inspection API: on Google, not on Google or blocked, Google's own reason, and when it was last crawled.",
    answer:
      "To check if a page is indexed, ask Google's URL Inspection API, which is what Quantalog does from a page's detail view in Search visibility. It returns whether the page is on Google, not on Google, or blocked by robots.txt or noindex, Google's own reason such as \"Crawled, currently not indexed\", and when Google last crawled it. The Indexing tab checks pages from your sitemap in batches of 10, 25 or 50 and groups the ones missing by Google's reason.",
    keywords: [
      "check if page is indexed",
      "Google index status checker",
      "URL inspection tool",
      "crawled currently not indexed",
      "discovered currently not indexed",
      "why is my page not indexed",
      "website google me index kaise kare",
      "वेबसाइट गूगल में इंडेक्स कैसे करें",
    ],
    published: PUBLISHED,
    promises: ["Google's own answer", "Grouped by reason", "Results kept 90 days"],
    steps: [
      searchConsoleConnectStep,
      {
        title: "Check one page or a batch",
        body: "Open any page for its index status card, or open the Indexing tab and press Check pages to ask Google about the next 10, 25 or 50. Pages missing from your top results are checked first.",
      },
      {
        title: "Fix by reason",
        body: "Click a reason to see its pages. Remove a stray noindex or robots.txt block, improve thin pages, and submit your sitemap again so Google comes back.",
      },
    ],
    sections: [
      {
        heading: "What the common reasons mean",
        paragraphs: [
          "Crawled, currently not indexed: Google fetched the page and decided not to include it yet. It usually means the page adds little beyond pages Google already has, so make it more useful and link to it from pages that rank.",
          "Discovered, currently not indexed: Google knows the address but hasn't fetched it. On a small site that often means weak internal links; link to the page from your navigation or related pages.",
          "Blocked by robots.txt or excluded by noindex: something on your side is telling Google to stay away. Check the robots.txt rule or the page's meta robots tag.",
        ],
      },
      {
        heading: "Why the numbers differ from Search Console's report",
        paragraphs: [
          "Google doesn't share its full Page indexing report through the API, so Quantalog covers the pages you check, up to 500 listed from your sitemap and Google results. Each check uses one of your plan's monthly index checks, and results are kept for 90 days.",
        ],
      },
    ],
    checklist: {
      eyebrow: "Each check returns",
      title: "Straight from Google.",
      items: [
        "On Google, not on Google, or blocked",
        "Google's own reason for the status",
        "When Google last crawled the page",
        "Whether that fetch succeeded",
        "Structured data found, grouped by type with issues",
        "Missing pages grouped by reason",
      ],
    },
    faqs: [
      {
        q: "How do I check if Google has indexed my page?",
        a: "Connect Search Console to Quantalog and open the page in Search visibility. The index status card asks Google's URL Inspection API and shows whether the page is on Google, Google's reason and the last crawl date.",
      },
      {
        q: "Which plans include index checks?",
        a: "Starter includes 100 index checks a month and Pro 1,000. They reset with each billing period. The Free plan doesn't include index checks.",
      },
      {
        q: "Website google me index kaise kare?",
        a: "Pehle site ko Google Search Console me verify kijiye aur sitemap submit kijiye. Phir Quantalog me page ka index status dekhiye; agar Google kehta hai not indexed, to wajah ke hisaab se page ko behtar banaiye, internal links jodiye aur sitemap dobara submit kijiye.",
      },
      {
        q: "Does checking a page ask Google to index it?",
        a: "No. URL Inspection only reports the status. Submitting or resubmitting your sitemap is what asks Google to read your pages again.",
      },
    ],
    docs: { label: "Indexing in the docs", href: "/docs/search-visibility#indexing" },
    related: ["/search-visibility", "/seo-audits", "/analytics"],
  },
  {
    slug: "submit-sitemap-to-google",
    category: "search",
    name: "Submit a sitemap to Google",
    title: "How to submit a sitemap to Google Search Console",
    headline: "Tell Google about every page you publish.",
    description:
      "Submit a sitemap to Google Search Console, read its status, errors and last read date, and resubmit it after you publish, without leaving Quantalog.",
    answer:
      "To submit a sitemap to Google, enter its full address, such as https://example.com/sitemap.xml, in Search Console's Sitemaps report and press Submit. In Quantalog you do the same from the Sitemaps tab of Search visibility. Google queues it and reads it within a few hours to a few days, showing Pending until then. Submitting a sitemap that is already listed asks Google to read it again.",
    keywords: [
      "submit sitemap to Google",
      "how to submit sitemap to Google Search Console",
      "sitemap couldn't fetch",
      "resubmit sitemap",
      "how to update sitemap in Google Search Console",
      "sitemap status Search Console",
      "sitemap kaise submit kare",
    ],
    published: PUBLISHED,
    promises: ["Status and errors", "Resubmit in one click", "Last read date"],
    steps: [
      {
        title: "Give Quantalog Full access",
        body: "In Search Console, add Quantalog's service account email with Full permission, then link the property in Apps. Submitting needs admin access in the Quantalog workspace.",
      },
      {
        title: "Enter the sitemap address",
        body: "On the Sitemaps tab, enter the full address, such as https://example.com/sitemap.xml, and press Submit. It must sit inside the linked property.",
      },
      {
        title: "Watch the status",
        body: "The row shows Pending until Google reads it, then its status, errors, warnings and when Google last read it.",
      },
    ],
    sections: [
      {
        heading: "When to resubmit",
        paragraphs: [
          "After you publish a batch of new pages, change many URLs, or fix the errors Google reported. Submitting a sitemap that is already listed asks Google to read it again; it doesn't make Google index every page in it.",
        ],
      },
      {
        heading: "Removing a sitemap",
        paragraphs: [
          "Remove a row to stop Google reading that sitemap, for example after a migration. The pages it listed stay in Google until they change or disappear.",
        ],
      },
    ],
    checklist: {
      eyebrow: "A healthy sitemap",
      title: "What Google expects.",
      items: [
        "Only pages you want indexed, with a 200 status",
        "Canonical addresses, not redirects or duplicates",
        "No pages blocked by robots.txt or noindex",
        "Inside the property you submit it to",
        "Linked from robots.txt with a Sitemap line",
        "Updated when you publish or remove pages",
      ],
    },
    faqs: [
      {
        q: "How long does Google take to read a sitemap?",
        a: "From a few hours to a few days. It shows as Pending until Google has read it.",
      },
      {
        q: "How do I update a sitemap in Google Search Console?",
        a: "Update the file at the same address and Google picks up the change the next time it reads it. To ask for a new read sooner, submit the same address again. If the address changed, submit the new one and remove the old one.",
      },
      {
        q: "Does submitting a sitemap get my pages indexed?",
        a: "It tells Google about them, which helps it find and crawl them sooner. Google still decides which pages to index; check the reasons on the Indexing tab.",
      },
      {
        q: "Why can't Quantalog submit my sitemap?",
        a: "Quantalog's service account needs Full permission on the property, not Restricted. If you raised it, link the property again in Apps so Quantalog picks up the change. You also need admin access in the workspace.",
      },
    ],
    docs: { label: "Sitemaps in the docs", href: "/docs/search-visibility#submitting-sitemaps" },
    related: ["/search-visibility", "/seo-audits", "/google-analytics-search-console"],
  },
  {
    slug: "improve-search-click-through-rate",
    category: "search",
    name: "Improve search CTR",
    title: "How to improve click-through rate from Google search",
    headline: "Rank on page one, and still get the click.",
    description:
      "Find page-one results earning fewer clicks than their position usually gets, see the queries behind them, and fix the titles and descriptions searchers skip.",
    answer:
      "A low click-through rate means people see your result and pick another. Quantalog's Search visibility Insights tab flags page-one results earning fewer clicks than their position usually gets. Open one to see the queries behind it, then rewrite the title and meta description to match those words and promise what the searcher wants, and check whether Google shows a rich result your page could earn too.",
    keywords: [
      "improve click-through rate Google",
      "low CTR pages",
      "Search Console CTR",
      "increase organic CTR",
      "title tag optimization",
      "meta description CTR",
    ],
    published: PUBLISHED,
    promises: ["Flagged by position", "Queries behind each page", "Before and after"],
    steps: [
      searchConsoleConnectStep,
      {
        title: "Open the flagged pages",
        body: "In Insights, open the page-one results earning fewer clicks than expected. The page detail shows its queries, CTR and position.",
      },
      {
        title: "Rewrite and measure",
        body: "Run an SEO audit on the page to see how the title and description read on a results page, rewrite them, then compare CTR against the previous period after a few weeks.",
      },
    ],
    sections: [
      {
        heading: "What usually fixes it",
        paragraphs: [
          "A title that uses the searcher's words and says what they get. A description that answers the query rather than repeating the title. Both within the lengths results actually display, which the audit's Meta tags tab measures.",
          "Rich results take space and attention. The Appearance tab shows which result types Google already gives your pages, and the audit's Schema tab shows which structured data would make one possible.",
        ],
      },
      {
        heading: "When CTR is low for a good reason",
        paragraphs: [
          "Some queries are answered on the results page, or are only loosely related to your page. If the queries behind a page don't match what it is about, a better page for those queries beats a better title.",
        ],
      },
    ],
    checklist: {
      eyebrow: "Title and description",
      title: "A quick checklist.",
      items: [
        "The main query near the start of the title",
        "A specific promise: a number, a result or a format",
        "Within the length search results display",
        "A description that answers the query",
        "Structured data for the rich results you qualify for",
        "One page per query, not two splitting the clicks",
      ],
    },
    faqs: [
      {
        q: "What is a good click-through rate?",
        a: "It depends on position and on what else Google shows for the query. Compare a page against what its position usually earns, which is what Quantalog's Insights do, rather than against one fixed number.",
      },
      {
        q: "Will a new title change my ranking?",
        a: "It can, in either direction, so keep the main query in it. Judge the result on clicks over a few weeks, not on position alone.",
      },
      {
        q: "Which plan shows these insights?",
        a: "Search insights are on Starter (top 5 per insight) and Pro (full). Every plan shows CTR and position for your top queries and pages.",
      },
    ],
    docs: { label: "Read the Search visibility docs", href: "/docs/search-visibility#reports" },
    related: ["/search-visibility", "/seo-audits", "/orbit-ai"],
  },
];
