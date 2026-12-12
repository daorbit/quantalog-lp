import { IconChartBar, IconCalendarTime, IconFileSearch, IconLayoutGrid, IconMail, IconLayoutSidebarRight, IconPlug, IconSignRight, IconTrendingUp } from "@tabler/icons-react";
import { OrbitIcon } from "../orbit/orbit-icon";
import { site } from "@/lib/site";
import { LiveVisual } from "./visuals/live-visual";
import { ScoreVisual } from "./visuals/score-visual";
import { RankVisual } from "./visuals/rank-visual";
import { FieldVisual } from "./visuals/field-visual";
import { OrbitVisual } from "./visuals/orbit-visual";
import { ApiVisual } from "./visuals/api-visual";
import { ReportVisual } from "./visuals/report-visual";
import { SocialVisual } from "./visuals/social-visual";
import { ExtensionVisual } from "./visuals/extension-visual";
import { SourceVisual } from "./visuals/source-visual";

type Link = { label: string; href: string };

export type ExploreTone = "teal" | "blue" | "violet" | "amber" | "rose" | "slate" | "indigo";

export type ExploreItem = {
  tone: ExploreTone;
  icon: (props: { className?: string }) => React.ReactNode;
  label: string;
  title: string;
  body: string;
  primary: Link;
  secondary: Link;
  Visual: () => React.ReactNode;
};

const items: ExploreItem[] = [
  {
    icon: IconChartBar,
    tone: "teal",
    label: "Analytics",
    title: "See who is on your site right now.",
    body: "The live view lists the pages people are reading at this moment.",
    primary: { label: "Learn more", href: "/analytics" },
    secondary: { label: "Install guide", href: "/docs/tracking" },
    Visual: LiveVisual,
  },
  {
    icon: IconLayoutGrid,
    tone: "amber",
    label: "Forms",
    title: "Find the field that loses them.",
    body: "See how many people quit at each question, so you know which one to cut.",
    primary: { label: "Learn more", href: "/forms" },
    secondary: { label: "Docs", href: "/docs/lead-capture" },
    Visual: FieldVisual,
  },
  {
    icon: IconSignRight,
    tone: "violet",
    label: "Lead sources",
    title: "Know which ads pay off.",
    body: "Every lead carries its source and campaign, and you mark it won or lost.",
    primary: { label: "Learn more", href: "/forms" },
    secondary: { label: "Docs", href: "/docs/forms-settings-and-analytics#lead-sources" },
    Visual: SourceVisual,
  },
  {
    icon: IconMail,
    tone: "blue",
    label: "Reports",
    title: "Monday’s numbers, in their inbox.",
    body: "Schedule an email report for your team or your client, with a spreadsheet attached.",
    primary: { label: "Learn more", href: "/reports" },
    secondary: { label: "Docs", href: "/docs/email-reports" },
    Visual: ReportVisual,
  },
  {
    icon: IconCalendarTime,
    tone: "violet",
    label: "Social posts",
    title: "Plan a week of posts in one sitting.",
    body: "Orbit drafts the post, you edit it, and Quantalog publishes it at the time you set.",
    primary: { label: "Learn more", href: "/social" },
    secondary: { label: "Docs", href: "/docs/scheduled-posts" },
    Visual: SocialVisual,
  },
  {
    icon: IconFileSearch,
    tone: "blue",
    label: "SEO audits",
    title: "Prove the fix worked.",
    body: "Every Lighthouse audit is kept, so you can show the score before and after.",
    primary: { label: "Learn more", href: "/seo-audits" },
    secondary: { label: "Docs", href: "/docs/seo" },
    Visual: ScoreVisual,
  },
  {
    icon: IconTrendingUp,
    tone: "violet",
    label: "Search visibility",
    title: "See the searches that bring people in.",
    body: "Search Console clicks, queries and positions, beside the rest of your traffic.",
    primary: { label: "Learn more", href: "/search-visibility" },
    secondary: { label: "Docs", href: "/docs/search-visibility" },
    Visual: RankVisual,
  },
  {
    icon: OrbitIcon,
    tone: "rose",
    label: "Orbit AI",
    title: "Stuck on a setting? Ask Orbit.",
    body: "It knows every screen in Quantalog and tells you where to click.",
    primary: { label: "Learn more", href: "/docs/orbit-ai" },
    secondary: { label: "Start free", href: `${site.app}/signup` },
    Visual: OrbitVisual,
  },
  {
    icon: IconPlug,
    tone: "indigo",
    label: "Platform API",
    title: "Analytics inside your own product.",
    body: "One key provisions a project for every customer, and reads their stats back over REST.",
    primary: { label: "Learn more", href: "/platform-api" },
    secondary: { label: "API reference", href: "/docs/api-reference" },
    Visual: ApiVisual,
  },
  {
    icon: IconLayoutSidebarRight,
    tone: "teal",
    label: "Orbit AI for Chrome",
    title: "Ask about the page you’re reading.",
    body: "Orbit sits in Chrome’s side panel and works on any site you have open.",
    primary: { label: "Add to Chrome", href: site.orbitExtension },
    secondary: { label: "How it works", href: "/docs/orbit-ai" },
    Visual: ExtensionVisual,
  },
];

const pick = (...labels: string[]) => labels.map((label) => items.find((item) => item.label === label)!);

export const measureItems = pick("Analytics", "Forms", "Lead sources", "Reports", "SEO audits", "Search visibility");
export const aiItems = pick("Orbit AI", "Social posts", "Orbit AI for Chrome", "Platform API");
