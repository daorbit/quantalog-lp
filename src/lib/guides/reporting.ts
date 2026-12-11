import type { Guide } from "./types";

const PUBLISHED = "2026-12-11";

export const reportingGuides: Guide[] = [
  {
    slug: "whatsapp-website-report",
    category: "reporting",
    name: "Website report on WhatsApp",
    title: "How to send an automatic website report on WhatsApp",
    headline: "Your website numbers, on WhatsApp, every morning.",
    description:
      "Send a scheduled traffic and SEO report to WhatsApp daily, weekly or monthly: headline numbers, top SEO movers and a dashboard link, to up to 10 verified numbers.",
    answer:
      "To get a website report on WhatsApp automatically, connect WhatsApp in Quantalog's Apps page, verify each number with the 6-digit code Quantalog sends, and turn on WhatsApp in a scheduled report's delivery settings. The report arrives daily, weekly or monthly with the headline numbers, the top three SEO movers and a link to the dashboard. Up to 10 numbers per workspace; WhatsApp delivery is part of the Pro plan.",
    keywords: [
      "WhatsApp website report",
      "website analytics report on WhatsApp",
      "automated WhatsApp report",
      "send analytics report to WhatsApp",
      "daily website traffic report WhatsApp",
      "client report on WhatsApp",
      "whatsapp par website report",
      "website report whatsapp par kaise bheje",
      "वेबसाइट रिपोर्ट व्हाट्सएप पर",
    ],
    published: PUBLISHED,
    promises: ["Daily, weekly or monthly", "Up to 10 numbers", "Verified numbers only"],
    steps: [
      {
        title: "Connect WhatsApp",
        body: "Open Apps, then WhatsApp, turn it on and add each number that should get reports. Quantalog sends a 6-digit code to that WhatsApp; enter it to verify the number.",
      },
      {
        title: "Create a scheduled report",
        body: "In Reports, choose New report, pick the sites and how often it goes out: daily, weekly or monthly. Reports are sent in the morning, UTC.",
      },
      {
        title: "Turn on WhatsApp delivery",
        body: "In the report's Delivery settings, turn on WhatsApp and tick the numbers. Add email too if you want the full report with the spreadsheet attached.",
      },
    ],
    sections: [
      {
        heading: "What the WhatsApp message carries",
        paragraphs: [
          "The headline numbers for the period, the three SEO movers that matter most, and a link to the live dashboard. It is written to be read on a phone in ten seconds.",
          "There is no attachment on purpose: a spreadsheet in a chat thread is rarely opened. The email version of the same report carries the full summary, the SEO table and the spreadsheet.",
        ],
      },
      {
        heading: "For agencies and their clients",
        paragraphs: [
          "Many clients read WhatsApp long before email. Send them the short version on WhatsApp and the full one by email, and put your own number on the list so you see what the client just read before they reply.",
          "Every number confirms a code before it gets anything, because messages come from Quantalog's shared WhatsApp number. Remove a number in Apps and it stops at once.",
        ],
      },
    ],
    checklist: {
      eyebrow: "Plans",
      title: "How often, and to how many.",
      items: [
        "Free: a monthly email report to 1 recipient",
        "Starter: weekly or monthly email reports, up to 5 recipients",
        "Pro: daily, weekly or monthly, up to 20 recipients",
        "Pro: WhatsApp delivery to up to 10 verified numbers",
        "Telegram delivery to your own chat or a group",
        "A test copy to yourself before the first send",
      ],
    },
    faqs: [
      {
        q: "Can I get my website traffic report on WhatsApp?",
        a: "Yes. Connect WhatsApp in Quantalog's Apps page, verify your number, and turn on WhatsApp in a scheduled report. It arrives daily, weekly or monthly with your headline numbers and a dashboard link.",
      },
      {
        q: "Which plan includes WhatsApp reports?",
        a: "WhatsApp delivery is part of the Pro plan. Email reports are on every plan, including Free.",
      },
      {
        q: "Does the WhatsApp report include the spreadsheet?",
        a: "No. WhatsApp gets the headline numbers, the top three SEO movers and the dashboard link. Add email to the same report for the full summary with the spreadsheet attached.",
      },
      {
        q: "Whatsapp par website report kaise bheje?",
        a: "Quantalog me Apps → WhatsApp kholiye, number add kijiye aur WhatsApp par aaya 6 digit code daal kar verify kijiye. Phir Reports me report banaiye aur Delivery me WhatsApp on karke number tick kijiye. Report roz, har hafte ya har mahine apne aap aayega.",
      },
      {
        q: "Can form leads also go to WhatsApp?",
        a: "Yes. The same WhatsApp connection can send an alert for each new form response to the numbers that have form alerts turned on.",
      },
    ],
    docs: { label: "Read the reports docs", href: "/docs/email-reports" },
    related: ["/reports", "/analytics", "/seo-audits"],
  },
  {
    slug: "client-reporting-without-login",
    category: "reporting",
    name: "Client reports without a login",
    title: "Automated client reports your clients don't have to log in for",
    headline: "Reports clients read, without another password.",
    description:
      "Send clients scheduled traffic and SEO reports by email, WhatsApp or Telegram, plus a read-only live dashboard and shareable SEO audit links that need no account.",
    answer:
      "Quantalog gives clients three ways to see results without an account: a scheduled report by email, WhatsApp or Telegram that opens with a plain-language AI summary, a read-only public dashboard at a link where you choose which panels show, and a live link for each SEO audit. Anything you switch off is removed on the server, never just hidden, and replacing a link revokes the old one at once.",
    keywords: [
      "client reporting tool",
      "automated client reports",
      "client reporting tool for agencies",
      "no-login client dashboard",
      "shareable analytics dashboard",
      "SEO report for clients",
      "AgencyAnalytics alternative",
      "क्लाइंट रिपोर्ट कैसे बनाएं",
    ],
    published: PUBLISHED,
    promises: ["No client logins", "Email, WhatsApp, Telegram", "Free plan included"],
    steps: [
      {
        title: "Schedule the report",
        body: "In Reports, create a report for the client's site, pick daily, weekly or monthly, add their email and send yourself a test copy first.",
      },
      {
        title: "Publish a live dashboard",
        body: "Turn on the Public Dashboard app, choose which panels are visible, and share the link. It works without an account and updates as traffic comes in.",
      },
      {
        title: "Share the SEO audit",
        body: "With the SEO Reports app on, every audited page has a live link. Choose the panels readers see once, and re-audits keep the same URL.",
      },
    ],
    sections: [
      {
        heading: "What the client receives",
        paragraphs: [
          "The scheduled report opens with a short AI read of the period in plain language, then the headline numbers and an SEO summary. By email it carries the spreadsheet; on WhatsApp and Telegram it is the short version with a link to the dashboard.",
          "The public dashboard is the always-on version: a read-only page for a client, an office screen or open stats. Your site keys, settings, team and raw events are never part of it.",
        ],
      },
      {
        heading: "Links you stay in control of",
        paragraphs: [
          "If a link ever reaches the wrong person, replace it and the old one stops working immediately. Turning the Public Dashboard or SEO Reports app off pauses its links until you turn it back on.",
        ],
      },
    ],
    checklist: {
      eyebrow: "What's never shared",
      title: "Clients see results, not your setup.",
      items: [
        "Site keys and tracking settings",
        "Your team and their roles",
        "Raw events and visitor-level data",
        "Panels you switched off, removed on the server",
        "Other sites and other audits in the workspace",
        "Old links, once you replace them",
      ],
    },
    faqs: [
      {
        q: "Do my clients need a Quantalog account?",
        a: "No. Scheduled reports arrive by email, WhatsApp or Telegram, and the public dashboard and SEO audit links open without signing in.",
      },
      {
        q: "Can I choose what the client sees?",
        a: "Yes. You pick the panels on the public dashboard and on shared SEO reports. Anything switched off is never sent to that page, not just hidden.",
      },
      {
        q: "Are scheduled reports free?",
        a: "Yes. Every plan includes scheduled reports: Free sends a monthly email to one recipient, Starter adds weekly reports and 5 recipients, and Pro adds daily reports, 20 recipients and WhatsApp.",
      },
      {
        q: "Can I include Search Console and GA4 data?",
        a: "Reports cover your Quantalog traffic and SEO. Connect Search Console and GA4 to the workspace to read them beside it on the dashboard.",
      },
    ],
    docs: { label: "Read the reports docs", href: "/docs/email-reports" },
    related: ["/reports", "/seo-audits", "/google-analytics-search-console"],
  },
];
