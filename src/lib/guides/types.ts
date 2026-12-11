import type { Faq } from "@/lib/faqs";

export type GuideCategory = "ai-agents" | "analytics" | "search" | "seo" | "reporting" | "invoicing" | "growth";

export type GuideSection = { heading: string; paragraphs: string[] };

export type GuideCode = { label: string; code: string };

export type Guide = {
  slug: string;
  category: GuideCategory;
  name: string;
  title: string;
  headline: string;
  description: string;
  answer: string;
  keywords: string[];
  published: string;
  promises: string[];
  steps: { title: string; body: string }[];
  code?: GuideCode[];
  sections: GuideSection[];
  checklist: { eyebrow: string; title: string; items: string[] };
  faqs: Faq[];
  docs: { label: string; href: string };
  related: string[];
};
