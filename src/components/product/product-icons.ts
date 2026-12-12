import type { ComponentType } from "react";
import { IconChartBar, IconCalendarTime, IconFileSearch, IconLayoutGrid, IconMail, IconPlug, IconReceipt, IconCategory, IconTrendingUp } from "@tabler/icons-react";
import { OrbitIcon } from "../orbit/orbit-icon";

export const PRODUCT_ICONS: Record<string, ComponentType<{ className?: string }>> = {
  "/analytics": IconChartBar,
  "/seo-audits": IconFileSearch,
  "/search-visibility": IconTrendingUp,
  "/google-analytics-search-console": IconChartBar,
  "/reports": IconMail,
  "/orbit-ai": OrbitIcon,
  "/social": IconCalendarTime,
  "/forms": IconLayoutGrid,
  "/invoicing": IconReceipt,
  "/platform-api": IconPlug,
  "/apps": IconCategory,
};
