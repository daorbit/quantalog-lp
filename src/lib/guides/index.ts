import { aiAgentGuides } from "./ai-agents";
import { analyticsGuides } from "./analytics";
import { searchConsoleGuides } from "./search-console";
import { seoAuditGuides } from "./seo-audits";
import { reportingGuides } from "./reporting";
// import { invoicingGuides } from "./invoicing";
// import { invoicingPaymentGuides } from "./invoicing-payments";
// import { quotationGuides } from "./quotations";
import { growthGuides } from "./growth";
import { formsGuides } from "./forms";
import type { Guide, GuideCategory } from "./types";

export type { Guide, GuideCategory } from "./types";

export const GUIDES: Guide[] = [
  ...aiAgentGuides,
  ...analyticsGuides,
  ...searchConsoleGuides,
  ...seoAuditGuides,
  ...reportingGuides,
  // ...invoicingGuides,
  // ...quotationGuides,
  // ...invoicingPaymentGuides,
  ...formsGuides,
  ...growthGuides,
];

export const GUIDE_CATEGORIES: { id: GuideCategory; label: string }[] = [
  { id: "ai-agents", label: "AI assistants and agents" },
  { id: "analytics", label: "Website analytics" },
  { id: "search", label: "Google Search Console" },
  { id: "seo", label: "SEO audits" },
  { id: "reporting", label: "Client reporting" },
  // { id: "invoicing", label: "Invoices and quotations" },
  { id: "growth", label: "Forms, bookings and payments" },
];

export const guidePath = (slug: string) => `/guides/${slug}`;

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}

export function guidesIn(category: GuideCategory): Guide[] {
  return GUIDES.filter((g) => g.category === category);
}

export function moreGuides(guide: Guide, count = 3): Guide[] {
  const same = GUIDES.filter((g) => g.slug !== guide.slug && g.category === guide.category);
  const rest = GUIDES.filter((g) => g.slug !== guide.slug && g.category !== guide.category);
  return [...same, ...rest].slice(0, count);
}
