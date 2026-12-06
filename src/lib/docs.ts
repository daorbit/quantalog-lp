import type { ComponentType } from "react";
import { overview } from "@/content/docs/overview";
import { tracking } from "@/content/docs/tracking";
import { mobileTracking } from "@/content/docs/mobile-tracking";
import { scriptOptions } from "@/content/docs/script-options";
import { customEvents } from "@/content/docs/custom-events";
import { filters } from "@/content/docs/filters";
import { comparisons } from "@/content/docs/comparisons";
import { funnels } from "@/content/docs/funnels";
import { channels } from "@/content/docs/channels";
import { conversions } from "@/content/docs/conversions";
import { goals } from "@/content/docs/goals";
import { dashboards } from "@/content/docs/dashboards";
import { outbound } from "@/content/docs/outbound";
import { errorTracking } from "@/content/docs/error-tracking";
import { exporting } from "@/content/docs/exporting";
import { publicDashboards } from "@/content/docs/public-dashboards";
import { emailReports } from "@/content/docs/email-reports";
import { scheduledPosts } from "@/content/docs/scheduled-posts";
import { leadCapture } from "@/content/docs/lead-capture";
import { formsAiAndTheming } from "@/content/docs/forms-ai-and-theming";
import { formsEntriesAndLinks } from "@/content/docs/forms-entries-and-links";
import { formsAdvancedFields } from "@/content/docs/forms-advanced-fields";
import { formsBooking } from "@/content/docs/forms-booking";
import { formsLogic } from "@/content/docs/forms-logic";
import { formsNotificationsAndApps } from "@/content/docs/forms-notifications-and-apps";
import { formsGoogleSheets } from "@/content/docs/forms-google-sheets";
import { formsSettingsAndAnalytics } from "@/content/docs/forms-settings-and-analytics";
import { seo } from "@/content/docs/seo";
import { quantalogCompare } from "@/content/docs/quantalog-compare";
import { quantalogNotes } from "@/content/docs/quantalog-notes";
import { quantalogTasks } from "@/content/docs/quantalog-tasks";
// import { quantalogInsights } from "@/content/docs/quantalog-insights";
import { quantalogLinks } from "@/content/docs/quantalog-links";
import { quantalogAlerts } from "@/content/docs/quantalog-alerts";
import { quantalogGrowthRadar } from "@/content/docs/quantalog-growth-radar";
// import { quantalogPopups } from "@/content/docs/quantalog-popups";
// import { quantalogExperiments } from "@/content/docs/quantalog-experiments";
// import { quantalogBio } from "@/content/docs/quantalog-bio";
import { quantalogSeoReports } from "@/content/docs/quantalog-seo-reports";
import { quantalogInvoicing } from "@/content/docs/quantalog-invoicing";
import { quantalogCampaigns } from "@/content/docs/quantalog-campaigns";
import { searchVisibility } from "@/content/docs/search-visibility";
import { googleAnalytics } from "@/content/docs/google-analytics";
import { retention } from "@/content/docs/retention";
import { platformApi } from "@/content/docs/platform-api";
import { apiReference } from "@/content/docs/api-reference";
import { privacy } from "@/content/docs/privacy";
import { demo } from "@/content/docs/demo";
import { billing } from "@/content/docs/billing";
import { referrals } from "@/content/docs/referrals";
import { orbitAi } from "@/content/docs/orbit-ai";
import { aiAssistants } from "@/content/docs/ai-assistants";
import { segmentsMarkers } from "@/content/docs/segments-markers";
import { branding } from "@/content/docs/branding";
import { mediaLibrary } from "@/content/docs/media-library";
import { reviews } from "@/content/docs/reviews";
import { workspaceMembers } from "@/content/docs/workspace-members";

export type DocCategory = "Getting started" | "Tracking" | "Workspace" | "Platform API";

export type DocMeta = {
  slug: string;
  title: string;
  description: string;
  category: DocCategory;

  order: number;
};

export type Doc = DocMeta & {
  Body: ComponentType;
};

const DOCS: Doc[] = [
  overview,
  demo,
  billing,
  referrals,
  tracking,
  mobileTracking,
  scriptOptions,
  customEvents,
  filters,
  comparisons,
  funnels,
  retention,
  channels,
  conversions,
  goals,
  outbound,
  errorTracking,
  exporting,
  dashboards,
  publicDashboards,
  quantalogSeoReports,
  seo,
  quantalogCompare,
  quantalogNotes,
  quantalogTasks,
  // quantalogInsights,
  quantalogLinks,
  quantalogAlerts,
  quantalogGrowthRadar,
  // quantalogPopups,
  // quantalogExperiments,
  // quantalogBio,
  quantalogInvoicing,
  quantalogCampaigns,
  searchVisibility,
  googleAnalytics,
  emailReports,
  scheduledPosts,
  leadCapture,
  formsAiAndTheming,
  formsEntriesAndLinks,
  formsLogic,
  formsAdvancedFields,
  formsBooking,
  formsNotificationsAndApps,
  formsGoogleSheets,
  formsSettingsAndAnalytics,
  segmentsMarkers,
  orbitAi,
  aiAssistants,
  workspaceMembers,
  branding,
  mediaLibrary,
  reviews,
  platformApi,
  apiReference,
  privacy,
];

const CATEGORY_ORDER: DocCategory[] = [
  "Getting started",
  "Tracking",
  "Workspace",
  "Platform API",
];

export function getDocSlugs(): string[] {
  return DOCS.map((d) => d.slug);
}

export function getDoc(slug: string): Doc | undefined {
  return DOCS.find((d) => d.slug === slug);
}

export function getAllDocs(): DocMeta[] {
  return DOCS.map(({ Body: _Body, ...meta }) => meta);
}

export type DocNavGroup = { category: DocCategory; docs: DocMeta[] };

export function getDocNav(): DocNavGroup[] {
  return CATEGORY_ORDER.map((category) => ({
    category,
    docs: getAllDocs()
      .filter((d) => d.category === category)
      .sort((a, b) => a.order - b.order),
  })).filter((group) => group.docs.length > 0);
}

export function getDocSiblings(slug: string): {
  prev: DocMeta | null;
  next: DocMeta | null;
} {
  const flat = getDocNav().flatMap((g) => g.docs);
  const i = flat.findIndex((d) => d.slug === slug);
  return {
    prev: i > 0 ? flat[i - 1] : null,
    next: i >= 0 && i < flat.length - 1 ? flat[i + 1] : null,
  };
}
