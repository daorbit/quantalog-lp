import { IconLayoutDashboard, IconTarget } from "@tabler/icons-react";
import type { ExploreItem } from "../explore/explore-items";
import { DashboardVisual } from "./dashboard-visual";
import { GoalsVisual } from "./goals-visual";

export const dashboardItems: ExploreItem[] = [
  {
    icon: IconLayoutDashboard,
    tone: "indigo",
    label: "Dashboards",
    title: "Start from a template, change anything.",
    body: "Pick one of 20 templates, then add, move or remove widgets.",
    primary: { label: "Learn more", href: "/analytics" },
    secondary: { label: "Docs", href: "/docs/dashboards" },
    Visual: DashboardVisual,
  },
  {
    icon: IconTarget,
    tone: "teal",
    label: "Goals",
    title: "Know by the 10th if the month is slipping.",
    body: "Set a monthly or quarterly target and Quantalog compares it with your pace so far.",
    primary: { label: "Learn more", href: "/analytics" },
    secondary: { label: "Docs", href: "/docs/goals" },
    Visual: GoalsVisual,
  },
];
