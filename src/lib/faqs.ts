export type Faq = { q: string; a: string };

export type FaqCategory = { id: string; label: string; items: Faq[] };

export const faqCategories: FaqCategory[] = [
  {
    id: "getting-started",
    label: "Getting started",
    items: [
      {
        q: "Can I try it without signing up?",
        a: "Yes. The login page has a live demo. One click opens a workspace filled with a month of sample traffic, a full SEO audit with its history, and every screen in the product. It's read-only, the sample data is made in your browser, and you don't need an account or a card.",
      },
      {
        q: "Will it work with my React, Next.js or Vue app?",
        a: "Yes. The tracker listens for client-side route changes (history.pushState and popstate) and records each one as a pageview. Add the script to your root layout and you're done.",
      },
      {
        q: "Does the script slow my site down?",
        a: "The script is about 8 KB gzipped and loads with async. It sends events with navigator.sendBeacon, so it doesn't block rendering or slow down navigation.",
      },
      {
        q: "Is there a referral program?",
        a: "Yes, on every plan, Free included. Your invite link is under Billing, on the Refer & earn tab. When someone signs up through it, a single-use discount coupon for your next plan or add-on appears in your account. The tab shows the current discount and how long the coupon lasts.",
      },
    ],
  },
  {
    id: "privacy",
    label: "Privacy & consent",
    items: [
      {
        q: "Do I need a cookie consent banner?",
        a: "Not for Quantalog. It sets no cookies and writes nothing to localStorage. Each visitor is counted as a salted hash of their IP address, browser and your site key, and the salt changes every week, so nobody can be followed from one week to the next or from one site to another. The IP address itself is never stored.",
      },
      {
        q: "How is this different from Google Analytics?",
        a: "Quantalog shows complete, unsampled numbers as visits happen, while GA4 can take up to a day to process data. It sets no cookies, so you don't need a consent banner, and your data never goes to an ad network. It also has fewer reports than GA4, which is why most of what you need fits on one screen.",
      },
    ],
  },
  {
    id: "features",
    label: "SEO & Orbit",
    items: [
      {
        q: "What do the SEO audits actually check?",
        a: "Quantalog fetches a page you track the way a search crawler does and runs Google Lighthouse on it. You get the four Lighthouse scores, titles and descriptions checked against the length Google shows, heading structure and readability, images without alt text, structured data checked against schema.org, every link followed to find broken ones and redirect chains, and Core Web Vitals for mobile and desktop. A site crawl finds problems that only show up across pages. Every run is saved, so you can show that a fix moved the score.",
      },
      {
        q: "Can I send an SEO report to a client?",
        a: "Yes, in two ways. Publish it at a link anyone can open and choose which sections to show. Anything you switch off is removed on the server, so it never reaches the page. Or export a print-ready page and save it as a PDF. Each report is shared on its own, so publishing one audit doesn't reveal the site's other audits.",
      },
      {
        q: "Can Quantalog post to LinkedIn for me?",
        a: "Yes. Connect your LinkedIn account once. Then write a post in the dashboard, or describe it to Orbit in a sentence and let it draft the text and suggest a time. Schedule it once or on a repeating slot, and Quantalog publishes it for you. Nothing goes out until you confirm it, and every post is logged with a link to what was published.",
      },
    ],
  },
  {
    id: "sharing",
    label: "Sharing & API",
    items: [
      {
        q: "What exactly is the Platform API for?",
        a: "It's for companies whose customers each run their own site, such as app builders, hosting platforms and agencies. With one API key you create a project for each customer, register their sites, add the tracker automatically, and read their stats back to show inside your own product.",
      },
      {
        q: "Can I share a dashboard with a client?",
        a: "Yes. Turn on the Public Dashboard app and your workspace gets a read-only page that opens without an account, for a client, an office screen or public stats. You pick which of the fourteen panels to show, and the rest is never sent to that page. Site keys, settings, team members and raw events stay private. If a link reaches the wrong person, replace it and the old one stops working straight away.",
      },
    ],
  },
];

export const faqs: Faq[] = faqCategories.flatMap((c) => c.items);
