import { site } from "@/lib/site";
import type { Guide } from "./types";

const PUBLISHED = "2026-12-11";

const SNIPPET = `<script async src="${site.api}/tracker.js" data-site="YOUR_SITE_ID"></script>`;

export const analyticsGuides: Guide[] = [
  {
    slug: "analytics-without-cookie-banner",
    category: "analytics",
    name: "Analytics without a cookie banner",
    title: "Analytics without a cookie banner: how it works",
    headline: "Count every visitor without a cookie banner.",
    description:
      "How cookieless analytics counts visitors with no cookies, no localStorage and no stored IP, so you can drop the consent banner for analytics.",
    answer:
      "Cookieless analytics counts visits without storing anything on the visitor's device. Quantalog sets no cookies and writes nothing to localStorage; a visitor is a salted hash of IP address, user agent and site key that rotates every week, and the IP address itself is never kept. Because nothing is stored on or read from the device, analytics doesn't need a consent banner, and visitors who would have clicked \"reject\" are still counted.",
    keywords: [
      "analytics without cookie banner",
      "cookieless analytics",
      "cookieless web analytics",
      "analytics without cookies",
      "GDPR compliant analytics without consent",
      "do I need a cookie banner for analytics",
      "cookie consent analytics data loss",
      "privacy-friendly Google Analytics alternative",
    ],
    published: PUBLISHED,
    promises: ["No cookies or localStorage", "No stored IP address", "8 KB script"],
    steps: [
      {
        title: "Add the script",
        body: "Paste one async script tag into your site's head. It is about 8 KB gzipped and sends events with sendBeacon, so it never blocks rendering.",
      },
      {
        title: "Remove analytics from the banner",
        body: "If analytics was the only reason for your consent banner, you can drop it. Keep a banner for any other tool that still sets cookies, such as ad pixels.",
      },
      {
        title: "Read the full numbers",
        body: "Visitors who would have rejected cookies are counted too, so your traffic, sources and conversions stop undercounting.",
      },
    ],
    code: [{ label: "index.html", code: SNIPPET }],
    sections: [
      {
        heading: "Why the banner costs you data",
        paragraphs: [
          "Under the ePrivacy rules, storing or reading anything on a visitor's device needs consent unless it is strictly necessary. Google Analytics sets cookies, so it needs a banner, and every visitor who rejects or ignores it disappears from your reports.",
          "That gap isn't random. It grows on mobile, in privacy-minded audiences and in the EU, so the traffic you can't see is often the traffic you most want to understand.",
        ],
      },
      {
        heading: "How visitors are counted without a cookie",
        paragraphs: [
          "Each pageview carries a hash made from the IP address, the user agent, the site key and a salt. The salt changes every week, so the same person can't be recognised the following week or across any other site, and the raw IP is never written to storage.",
          "Single-page apps are covered too: the tracker follows history changes, so route changes in React, Next.js or Vue count as pageviews without extra code.",
        ],
      },
      {
        heading: "What you give up",
        paragraphs: [
          "Without a lasting identifier, a returning visitor after the weekly reset counts as new, and nobody is followed across devices or sites. For most sites that is the trade worth making; if you need user-level journeys, send your own signed-in user id as a custom event.",
        ],
      },
    ],
    checklist: {
      eyebrow: "What is and isn't stored",
      title: "Nothing that identifies a person.",
      items: [
        "No cookies, of any kind",
        "Nothing written to localStorage or sessionStorage",
        "No IP address kept after the hash is made",
        "A salt that rotates weekly, so visitors can't be linked over time",
        "No data sent to an ad network",
        "Bots filtered before they reach your numbers",
      ],
    },
    faqs: [
      {
        q: "Do I need a cookie banner for analytics?",
        a: "You need consent to store or read information on a visitor's device, which is why cookie-based tools like Google Analytics need a banner. Quantalog stores nothing on the device and keeps no IP address, so its analytics doesn't. Check your own setup for other tools that do set cookies.",
      },
      {
        q: "Is cookieless analytics GDPR compliant?",
        a: "Quantalog is built to need no consent: no cookies, no device storage, no stored IP, and an identifier that rotates every week. A Data Processing Addendum is available for your records. Your own obligations depend on everything else your site collects.",
      },
      {
        q: "Will my numbers be lower than in Google Analytics?",
        a: "Usually higher. Visitors who reject the banner, and many blocked by consent tools, are missing from Google Analytics but counted by cookieless analytics.",
      },
      {
        q: "Can I still track goals and funnels?",
        a: "Yes. Pageviews, custom events, goals, funnels, UTM campaigns and retention all work without cookies.",
      },
    ],
    docs: { label: "How privacy works in Quantalog", href: "/docs/privacy" },
    related: ["/analytics", "/google-analytics-search-console", "/reports"],
  },
  {
    slug: "how-to-check-website-traffic",
    category: "analytics",
    name: "How to check website traffic",
    title: "How to check website traffic per day, free",
    headline: "See who visits your website, live.",
    description:
      "Check your website's daily visitors, pageviews, sources and countries, live and free, with one script. Works with WordPress, Shopify, Next.js and plain HTML.",
    answer:
      "To check your website traffic, add an analytics script to every page and open its dashboard. With Quantalog you paste one script tag into your site's head, and within a minute you see live visitors, pageviews, top pages, referrers, countries and devices. The Free plan covers one site and 10,000 events a month, with no card and no cookie banner.",
    keywords: [
      "how to check website traffic",
      "check website traffic free",
      "how to check daily traffic of a website",
      "how to check website visits per day",
      "web traffic monitor",
      "website visitor counter",
      "see who visits my website",
      "real-time website visitors",
      "website traffic checker",
      "website traffic kaise check kare",
      "website par kitne visitor aaye kaise dekhe",
      "वेबसाइट ट्रैफिक कैसे चेक करें",
    ],
    published: PUBLISHED,
    promises: ["Free for one site", "Live in seconds", "Any website builder"],
    steps: [
      {
        title: "Create a free account",
        body: "Sign up with Google, LinkedIn, GitHub or email and add your website's address. Quantalog gives you a site id and a ready-made script tag.",
      },
      {
        title: "Paste the script",
        body: "Put the tag inside the <head> of every page. On WordPress, Shopify, Webflow or Wix use the custom code or header scripts setting; on React, Next.js or Vue add it to the root layout.",
      },
      {
        title: "Open your site and watch it count",
        body: "Visit your own site and the live counter on Quantalog's Home picks you up within half a minute. From there, read pages, sources, countries and devices for any range your plan covers.",
      },
    ],
    code: [{ label: "Paste inside <head>", code: SNIPPET }],
    sections: [
      {
        heading: "What you can see",
        paragraphs: [
          "Live visitors and the pages they are on right now. Visitors, pageviews, sessions, bounce rate and time on site, compared with the previous period. Top pages, referrers and channels, UTM campaigns, countries, devices and browsers.",
          "Add Google Search Console to see the searches that brought people in, and GA4 if you already use it, in the same workspace.",
        ],
      },
      {
        heading: "Checking traffic per day",
        paragraphs: [
          "Choose the last 24 hours or the last 7 days to see visitors, pageviews and sessions for that time, with the change from the period before.",
          "Traffic follows the week, so compare a Monday with the Monday before it, not with Sunday. One unusual day is often a campaign, a holiday or a bot; a change that lasts a week is worth looking into.",
        ],
      },
      {
        heading: "Checking a site you don't own",
        paragraphs: [
          "Exact traffic for someone else's site is only visible to its owner. Tools that estimate competitor traffic model it from panels and search rankings, so treat their numbers as rough ranges, not counts.",
        ],
      },
    ],
    checklist: {
      eyebrow: "On the Free plan",
      title: "Enough for a small site.",
      items: [
        "One site and 10,000 events a month",
        "Live visitors and 7 days of history with comparison",
        "Top pages, sources, countries and devices",
        "Google Search Console, last 7 days",
        "A monthly email report",
        "Orbit AI: 10 questions a month",
      ],
    },
    faqs: [
      {
        q: "Can I check website traffic for free?",
        a: "Yes. Quantalog's Free plan tracks one site with up to 10,000 events a month and keeps 7 days of history, with no card and no time limit.",
      },
      {
        q: "Does it work with WordPress, Shopify or Wix?",
        a: "Yes. Any builder that lets you add a script to the page head works. Single-page apps built with React, Next.js or Vue are tracked automatically as routes change.",
      },
      {
        q: "Website traffic kaise check kare?",
        a: "Quantalog par free account banaiye, apni website add kijiye aur jo script tag milta hai use website ke <head> me paste kijiye. Ek minute ke andar live visitors, pages, countries aur devices dashboard par dikhne lagenge.",
      },
      {
        q: "Website par kitne visitor aaye, kaise dekhe?",
        a: "Quantalog ke Home par live visitors aur chune hue samay ke visitors, pageviews aur sessions dikhte hain, pichhle period ke comparison ke saath. Free plan me 7 din ka data milta hai.",
      },
      {
        q: "Does checking traffic slow my site down?",
        a: "No. The script is about 8 KB gzipped, loads asynchronously and sends data with sendBeacon, so it never blocks the page.",
      },
    ],
    docs: { label: "Install the tracking script", href: "/docs/tracking" },
    related: ["/analytics", "/search-visibility", "/reports"],
  },
];
