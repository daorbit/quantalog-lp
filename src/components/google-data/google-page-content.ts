import { IconActivity, IconRobot, IconFileSearch, IconLayoutGrid, IconListCheck, IconLock, IconClick, IconSearch } from "@tabler/icons-react";

export const GOOGLE_STATS = [
  { value: "2", label: "Google sources, one dashboard" },
  { value: "16", unit: "mo", label: "Of Search Console history" },
  { value: "20+", label: "GA4 reports to add as widgets" },
  { value: "0", label: "Google sign-ins needed" },
] as const;

export const GOOGLE_FEATURES = [
  {
    icon: IconLayoutGrid,
    title: "GA4 widgets on Home",
    body: "Users, new users, sessions, views, engagement rate, average session and key events, each compared with the period before.",
  },
  {
    icon: IconActivity,
    title: "A Google Analytics board",
    body: "Channels, source / medium, pages, landing pages, events, countries, devices and more, as tables, bars, donuts or columns you arrange.",
  },
  {
    icon: IconSearch,
    title: "Every query and every page",
    body: "Search Console clicks, impressions, click-through and position for up to 25,000 queries and pages per report.",
  },
  {
    icon: IconListCheck,
    title: "What to fix first",
    body: "Queries one push from page one, page-one results with weak click-through, and pages losing clicks, ranked by impact.",
  },
  {
    icon: IconFileSearch,
    title: "Index status and sitemaps",
    body: "Whether Google indexed a page, when it last crawled it, and every submitted sitemap with its errors.",
  },
  {
    icon: IconClick,
    title: "Google beside your own data",
    // body: "GA4 sessions and Search Console clicks next to Quantalog's cookieless visits, form leads and invoices.",
    body: "GA4 sessions and Search Console clicks next to Quantalog's cookieless visits, form leads and payments.",
  },
  {
    icon: IconRobot,
    title: "Ask Claude or ChatGPT",
    body: "The Quantalog connector gives Claude, ChatGPT, Cursor and other AI tools read-only access to the same GA4 and Search Console numbers.",
  },
  {
    icon: IconLock,
    title: "Read-only by design",
    body: "Quantalog reads your reports through its own Google email. It cannot change your GA4 property or your Search Console settings.",
  },
] as const;

export const GOOGLE_STEPS = [
  {
    title: "Copy Quantalog's email",
    body: "Open Apps in Quantalog, pick Google Analytics or Google Search Console, and copy the email under Give Quantalog access.",
  },
  {
    title: "Add it in Google",
    body: "In GA4, add it as a Viewer under Property access management. In Search Console, add it as a Restricted user.",
  },
  {
    title: "Paste the property and read",
    body: "Paste your GA4 property ID or link your Search Console property. Widgets, reports and insights load straight away.",
  },
] as const;

export const GOOGLE_PRIVACY = [
  "No Google sign-in: you share access with Quantalog's email and can remove it at any time",
  "GA4 Viewer and Search Console Restricted access are read-only",
  "Only workspace admins can connect or change a property",
  "Each workspace connects its own GA4 property and Search Console sites",
  "Disconnecting deletes the Google data Quantalog stored",
  "AI assistants only read the workspaces and data you approve",
] as const;

export const GOOGLE_FAQS = [
  {
    q: "Do I need to sign in with Google?",
    a: "No. Quantalog reads GA4 and Search Console through its own Google email. You add that email to your GA4 property as a Viewer and to your Search Console property as a Restricted user, and remove it whenever you want to stop access.",
  },
  {
    q: "Is it included on the free plan?",
    a: "Yes. Every plan can connect Google Analytics and Search Console. Higher plans go further back in Search Console history, show every query and page, and add search insights and more index checks.",
  },
  {
    q: "Can Quantalog change my Google Analytics or Search Console?",
    a: "No. Viewer access in GA4 and Restricted access in Search Console only let Quantalog read reports. It cannot edit your property, events, users or sitemaps.",
  },
  {
    q: "Why use Quantalog if I already have GA4?",
    // a: "GA4 misses visitors who decline cookies, and it knows nothing about your leads or invoices. Quantalog's cookieless analytics counts every visit, and the GA4 and Search Console numbers sit next to it, so you compare them in one place.",
    a: "GA4 misses visitors who decline cookies, and it knows nothing about your leads or payments. Quantalog's cookieless analytics counts every visit, and the GA4 and Search Console numbers sit next to it, so you compare them in one place.",
  },
  {
    q: "How fresh is the data?",
    a: "GA4 widgets show full days ending yesterday, like GA4's own reports, and refresh about once an hour. Search Console data arrives with Google's usual two to three day delay.",
  },
  {
    q: "Can Claude or ChatGPT read my GA4 and Search Console data?",
    a: "Yes. Connect the Quantalog connector to Claude, ChatGPT, Claude Code, Cursor or another AI tool and approve the Google Analytics and Search Console permissions. It reads reports for the workspaces you choose and cannot change anything in Google.",
  },
] as const;
