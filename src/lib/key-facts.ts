import { site } from "@/lib/site";

export type KeyFact = { label: string; value: string };

// export const KEY_FACTS_SUMMARY = `${site.name} is a growth workspace for small businesses, agencies and SaaS teams: cookieless web analytics, Google Analytics 4 and Search Console reports, SEO audits, lead forms with payments and bookings, scheduled reports, LinkedIn posting, GST-ready invoicing, and an MCP connector for Claude, ChatGPT and AI coding tools.`;
export const KEY_FACTS_SUMMARY = `${site.name} is a growth workspace for small businesses, agencies and SaaS teams: cookieless web analytics, Google Analytics 4 and Search Console reports, SEO audits, lead forms with payments and bookings, scheduled reports, LinkedIn posting, and an MCP connector for Claude, ChatGPT and AI coding tools.`;

export const KEY_FACTS: KeyFact[] = [
  {
    label: "Price",
    value: "Free plan forever for one site and 10,000 events a month, with 7 days of history. Paid Starter and Pro plans add history, forms, reports and limits; prices are in INR and USD.",
  },
  {
    label: "Privacy",
    value: "No cookies and nothing written to localStorage. Visitors are a salted hash of IP, user agent and site key that rotates weekly; IP addresses are not stored. No cookie banner is needed for its analytics.",
  },
  {
    label: "Tracking script",
    value: "About 8 KB gzipped, loaded async and sent with sendBeacon. Single-page apps (React, Next.js, Vue) are tracked on route change with no extra code.",
  },
  {
    label: "Google data",
    value: "Connects Google Analytics 4 and Google Search Console through a read-only service account. No Google sign-in, and nothing is written to Google.",
  },
  {
    label: "AI assistants (MCP)",
    value: `A remote MCP server at ${site.api}/mcp/<client> with OAuth 2.1 sign-in. Works with Claude, ChatGPT, Claude Code, Codex, Gemini CLI, Cursor, VS Code and Windsurf. Reads analytics, GA4, Search Console, forms, leads and bookings; can create and update tasks and notes; cannot delete anything.`,
  },
  {
    label: "Forms and payments",
    value: "Multi-step forms with conditional logic, file uploads, Google Calendar bookings and Google Sheets sync. Payments through the customer's own Razorpay, Cashfree or PayU account; Quantalog takes no cut.",
  },
  // {
  //   label: "Invoicing",
  //   value: "Quotations and GST-ready invoices (CGST, SGST, IGST, HSN and SAC) with UPI QR codes, free in every workspace. A free GST invoice generator and quotation generator work without signup.",
  // },
  {
    label: "Made by",
    value: `${site.legalName}, India. Support at ${site.email}.`,
  },
];
