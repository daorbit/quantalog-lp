import type { Guide } from "./types";
import { auditRunStep, searchConsoleConnectStep, seoPlanItems } from "./shared";

const PUBLISHED = "2026-12-11";

export const seoAuditGuides: Guide[] = [
  {
    slug: "how-to-do-an-seo-audit",
    category: "seo",
    name: "How to do an SEO audit",
    title: "How to do an SEO audit of your website, step by step",
    headline: "An SEO audit in under a minute, and what to fix first.",
    description:
      "Audit a page for Lighthouse scores, meta tags, headings, broken links, structured data and Core Web Vitals, then crawl the site for orphaned pages and broken internal links.",
    answer:
      "An SEO audit checks whether search engines can crawl, understand and rank a page. Quantalog fetches the page the way a crawler reads it and runs Google Lighthouse on the mobile profile: you get SEO, performance, accessibility and best-practice scores, meta tags measured against the lengths results display, headings and readability, image alt text, every link checked, JSON-LD validated against schema.org, and Core Web Vitals for mobile and desktop. A site crawl of up to 30 pages adds orphaned pages, broken internal links and page depth.",
    keywords: [
      "how to do an SEO audit",
      "SEO audit checklist",
      "free SEO audit",
      "website SEO checker",
      "SEO score checker",
      "technical SEO audit",
      "Lighthouse SEO report",
      "website ka seo kaise check kare",
      "वेबसाइट का SEO कैसे चेक करें",
    ],
    published: PUBLISHED,
    promises: ["Lighthouse built in", "Fixes ranked first", "Every run kept"],
    steps: [
      {
        title: "Add your site",
        body: "Create a free Quantalog workspace and add your website. Audits run on pages of sites in your workspace, so the URL must be on that domain.",
      },
      auditRunStep,
      {
        title: "Start with Overview",
        body: "The Overview shows the score, issues by severity and area, the trend across runs and the fixes worth doing first. Fix, deploy, then press Re-run audit.",
      },
    ],
    sections: [
      {
        heading: "What the audit checks",
        paragraphs: [
          "Meta tags: title and description against the lengths results display, a results-page preview, canonical, Open Graph and Twitter Card tags. Content: word count, heading structure, keyword density with common words filtered out, readability and image alt text. Technical: HTTPS, viewport, structured data, status code and response time, robots.txt and sitemap.",
          "Links: every link on the page checked for a live response, so broken links, redirect chains and timeouts show up before visitors find them. Schema: your JSON-LD validated against schema.org. Suggestions: each failed Lighthouse audit with a plain-language fix and the files responsible.",
        ],
      },
      {
        heading: "Audit versus what Google actually did",
        paragraphs: [
          "An audit is Quantalog requesting your page itself. It tells you what a search engine would find today, not what Google already crawled or indexed. For that, connect Search Console and read the two side by side.",
          "Lighthouse scores vary a few points between runs on the same page. Judge trends across several runs rather than one-point differences.",
        ],
      },
    ],
    checklist: {
      eyebrow: "Plans",
      title: "Audits on every plan.",
      items: seoPlanItems,
    },
    faqs: [
      {
        q: "Is the SEO audit free?",
        a: "Yes. The Free plan includes 3 page audits and 1 site crawl a month. Starter includes 10 of each and Pro 50.",
      },
      {
        q: "What do the scores mean?",
        a: "The four Lighthouse rings use Lighthouse's thresholds: 90 and above is good, 50 to 89 needs work, below 50 is failing. The Overall ring is half Lighthouse and half the on-page issues the audit finds.",
      },
      {
        q: "Can I audit a competitor's site?",
        a: "Audits are for sites in your workspace. To compare a page against competitor URLs on the on-page signals, turn on the Quantalog Compare app.",
      },
      {
        q: "Website ka SEO kaise check kare?",
        a: "Quantalog me free account banaiye, website add kijiye aur SEO me page ka path (jaise /) daal kar Run audit dabaiye. Lighthouse score, meta tags, headings, broken links aur Core Web Vitals ek minute ke andar mil jaate hain, aur sabse zaroori fixes upar dikhte hain.",
      },
      {
        q: "Can I send the audit to a client?",
        a: "Yes. With the SEO Reports app on, each audited page has a link anyone can open, with the sections you choose. Or use Export report and save it as a PDF.",
      },
    ],
    docs: { label: "Read the SEO audit docs", href: "/docs/seo" },
    related: ["/seo-audits", "/search-visibility", "/reports"],
  },
  {
    slug: "find-broken-links",
    category: "seo",
    name: "Find broken links",
    title: "How to find broken links and redirect chains on your website",
    headline: "Find the broken links before your visitors do.",
    description:
      "Check every link on a page for 404s, redirect chains and timeouts, then crawl up to 30 pages for broken internal links and orphaned pages.",
    answer:
      "To find broken links, request every link on the page and record the response. Quantalog's SEO audit does that for each page you audit, showing broken links, redirect chains and timeouts, with problems shown first. A site crawl follows links from a page outward across up to 30 pages to find broken internal links, orphaned pages and pages buried too deep.",
    keywords: [
      "broken link checker",
      "find broken links on website",
      "404 checker",
      "redirect chain checker",
      "internal link checker",
      "orphan pages SEO",
      "broken link kaise check kare",
    ],
    published: PUBLISHED,
    promises: ["Every link requested", "Redirect chains shown", "Site crawl included"],
    steps: [
      auditRunStep,
      {
        title: "Open the Links tab",
        body: "Every link on the page with its response. It shows only the problems by default: broken targets, redirect chains and timeouts.",
      },
      {
        title: "Crawl the site",
        body: "The Crawl tab follows links from the page outward for site-wide problems: broken internal links, orphaned pages and how deep pages sit.",
      },
    ],
    sections: [
      {
        heading: "Why broken links matter",
        paragraphs: [
          "A broken internal link wastes the visit and the crawl: the visitor hits a dead end, and search engines spend their time on a page that isn't there. Redirect chains slow every click and dilute the signal passed along.",
        ],
      },
      {
        heading: "Read some results with judgement",
        paragraphs: [
          "Sites behind bot protection answer 403 to any automated request, including ours, while working fine in a browser. Open an outbound link yourself before treating it as broken.",
          "One crawl covers at most 30 pages. On a larger site the summary says how many of your sitemap URLs it covered, so a clean result for 30 pages isn't a clean result for the whole site.",
        ],
      },
    ],
    checklist: {
      eyebrow: "What the check finds",
      title: "Every kind of dead end.",
      items: [
        "Links to pages that return 404 or other errors",
        "Redirect chains with more than one hop",
        "Links that time out",
        "Broken internal links across the crawled pages",
        "Orphaned pages that nothing links to",
        "Pages buried many clicks deep",
      ],
    },
    faqs: [
      {
        q: "Is the broken link checker free?",
        a: "Yes. Link checks are part of every page audit, and the Free plan includes 3 audits and 1 site crawl a month.",
      },
      {
        q: "Why does a working link show as broken?",
        a: "Some sites block automated requests and answer 403 even though they work in a browser. Open the link yourself before changing it.",
      },
      {
        q: "How many pages does a crawl cover?",
        a: "Up to 30 pages per crawl, starting from the audited page. The summary says how many of your sitemap URLs that covered.",
      },
    ],
    docs: { label: "Read the SEO audit docs", href: "/docs/seo#tabs" },
    related: ["/seo-audits", "/search-visibility", "/analytics"],
  },
  {
    slug: "check-core-web-vitals",
    category: "seo",
    name: "Check Core Web Vitals",
    title: "How to check Core Web Vitals for your site and pages",
    headline: "See whether real visitors find your site fast.",
    description:
      "Check LCP, INP and CLS from the Chrome UX Report for mobile and desktop, see whether your site passes, track 40 weeks of history, and fix the slow pages.",
    answer:
      "Core Web Vitals measure loading (LCP), responsiveness (INP) and visual stability (CLS) for real Chrome visitors. A site passes when each is good for at least 75% of visits. Quantalog's Search visibility shows them from the Chrome UX Report, the data behind Search Console's Core Web Vitals report, for mobile, desktop and all devices, with four-week change, up to 40 weeks of history and your 10 pages with the most Google clicks. An SEO audit adds Lighthouse's lab measurements and the files slowing a page down.",
    keywords: [
      "check Core Web Vitals",
      "Core Web Vitals test",
      "LCP INP CLS",
      "page speed checker",
      "Core Web Vitals monitoring",
      "website ki speed kaise check kare",
      "वेबसाइट स्पीड चेक",
    ],
    published: PUBLISHED,
    promises: ["Real Chrome visitors", "Mobile and desktop", "40 weeks of history"],
    steps: [
      searchConsoleConnectStep,
      {
        title: "Open Web vitals",
        body: "In Search visibility, open Web vitals and switch between mobile, desktop and all devices to see whether your site passes and how each vital changed over four weeks.",
      },
      {
        title: "Fix the slow pages",
        body: "Audit a failing page. Its Performance tab and Suggestions list what slows it down, with estimated savings and the files responsible.",
      },
    ],
    sections: [
      {
        heading: "Field data and lab data",
        paragraphs: [
          "The Web vitals tab is field data: what real Chrome visitors experienced over 28 days, updated weekly by Google. It is what Google uses. An audit is lab data: one Lighthouse run on a simulated mobile device, useful for finding causes and checking a fix right away.",
          "Google only reports sites and pages with enough Chrome visits. When yours has too few, the tab shows the vitals measured by your own visitors instead.",
        ],
      },
      {
        heading: "The usual fixes",
        paragraphs: [
          "Slow LCP: a large hero image or a slow server response; serve the image in a modern format at the right size and preload it. Poor INP: long JavaScript tasks after a tap; split or defer heavy scripts. High CLS: images, embeds or banners without reserved space; give them dimensions.",
        ],
      },
    ],
    checklist: {
      eyebrow: "Passing",
      title: "What good looks like.",
      items: [
        "LCP good for at least 75% of visits",
        "INP good for at least 75% of visits, where Google has it",
        "CLS good for at least 75% of visits",
        "Checked separately for mobile and desktop",
        "Your top 10 pages by Google clicks checked too",
        "Every plan includes the Web vitals tab",
      ],
    },
    faqs: [
      {
        q: "Where does the Core Web Vitals data come from?",
        a: "From the Chrome UX Report, the same data behind the Core Web Vitals report in Search Console. Each figure covers 28 days of visits and Google updates it weekly.",
      },
      {
        q: "Why does my Lighthouse score disagree with Web vitals?",
        a: "Lighthouse is one lab run on a simulated device; Web vitals is what real visitors experienced over 28 days. Use the field data to judge, and the lab data to find causes.",
      },
      {
        q: "Website ki speed kaise check kare?",
        a: "Quantalog me SEO audit chalaiye: Lighthouse Performance score aur mobile aur desktop ke Core Web Vitals milte hain. Search Console jodne par Web vitals tab asli visitors ka 28 din ka data dikhata hai.",
      },
    ],
    docs: { label: "Web vitals in the docs", href: "/docs/search-visibility#web-vitals" },
    related: ["/seo-audits", "/search-visibility", "/analytics"],
  },
  {
    slug: "validate-structured-data",
    category: "seo",
    name: "Validate structured data",
    title: "How to check and fix structured data (schema markup)",
    headline: "Schema markup that actually earns rich results.",
    description:
      "Validate your JSON-LD against schema.org: which types you declare, what breaks a rich result, and the optional properties that would make one stronger.",
    answer:
      "Structured data is JSON-LD in your page that tells search engines and AI assistants what the page is about: a product, an article, an organisation, an FAQ. Quantalog's SEO audit validates it against schema.org on the Schema tab, listing the types you declare, what breaks a rich result outright, and the optional properties that would make one stronger. Search visibility's Appearance tab shows which rich results Google already gives your pages.",
    keywords: [
      "structured data validator",
      "schema markup checker",
      "JSON-LD validator",
      "rich results test",
      "schema.org validator",
      "fix structured data errors",
    ],
    published: PUBLISHED,
    promises: ["Validated against schema.org", "Errors and improvements", "Rich results in Google"],
    steps: [
      auditRunStep,
      {
        title: "Open the Schema tab",
        body: "See every type the page declares, the errors that break a rich result, and the optional properties worth adding.",
      },
      {
        title: "Check what Google shows",
        body: "With Search Console connected, the Appearance tab lists the result types Google shows your pages in. Click one to see the pages behind it.",
      },
    ],
    sections: [
      {
        heading: "Why it matters beyond Google",
        paragraphs: [
          "Rich results such as product snippets, reviews and videos take more space on the results page. Structured data also gives AI assistants and answer engines clear facts they can quote: what the product is, what it costs and who makes it.",
        ],
      },
      {
        heading: "Common mistakes",
        paragraphs: [
          "Missing required properties, such as an offer without a price. Markup describing content that isn't visible on the page. Several disconnected blocks where one connected graph would do. The audit flags the first; check the others by reading the markup beside the page.",
        ],
      },
    ],
    checklist: {
      eyebrow: "Worth having",
      title: "Types most sites should declare.",
      items: [
        "Organization, with logo and profiles",
        "WebSite on the homepage",
        "BreadcrumbList on inner pages",
        "Article on posts, with dates and author",
        "Product or SoftwareApplication with an Offer",
        "FAQPage where the page answers questions",
      ],
    },
    faqs: [
      {
        q: "Does FAQ markup still show in Google?",
        a: "Google now shows FAQ rich results for very few sites, but the markup still describes your content clearly for other search engines and AI assistants.",
      },
      {
        q: "Does Quantalog check structured data on many pages?",
        a: "Each page audit validates that page. With Search Console connected and index checks on your plan, the Indexing tab also groups structured data found on checked pages by type, with any issues.",
      },
      {
        q: "Is it free?",
        a: "Yes. The Schema tab is part of every page audit, and the Free plan includes 3 audits a month.",
      },
    ],
    docs: { label: "Read the SEO audit docs", href: "/docs/seo#tabs" },
    related: ["/seo-audits", "/search-visibility", "/orbit-ai"],
  },
];
