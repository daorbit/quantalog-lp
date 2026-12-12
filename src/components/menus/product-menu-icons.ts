import { IconBook, IconInfoCircle, IconMessageCircle, IconMovie, IconNews, IconScale, IconTag, IconUserPlus, type TablerIcon } from "@tabler/icons-react";
import type { AppMarkSpec } from "../apps-carousel/app-marks";

export const PRODUCT_MARKS: Record<string, AppMarkSpec> = {
  "/analytics": { kind: "product", file: "quantalog-analytics.svg" },
  "/seo-audits": { kind: "product", file: "quantalog-seo-audits.svg" },
  "/search-visibility": { kind: "product", file: "quantalog-search-visibility.svg" },
  "/google-analytics-search-console": { kind: "logo", file: "google-analytics" },
  "/reports": { kind: "product", file: "quantalog-reports.svg" },
  "/orbit-ai": { kind: "product", file: "quantalog-orbit.svg" },
  "/social": { kind: "product", file: "quantalog-social-posts.svg" },
  "/forms": { kind: "product", file: "quantalog-forms.svg" },
  "/invoicing": { kind: "quantalog", id: "invoicing", file: "quantalog-invoicing.png" },
  "/platform-api": { kind: "product", file: "quantalog-platform-api.svg" },
};

export const MENU_LINK_ICONS: Record<string, TablerIcon> = {
  "Start free": IconUserPlus,
  "Try the live demo": IconMovie,
  Pricing: IconTag,
  "Talk to us": IconMessageCircle,
  Documentation: IconBook,
  Blog: IconNews,
  Comparisons: IconScale,
  About: IconInfoCircle,
};
