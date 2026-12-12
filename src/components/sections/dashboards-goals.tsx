import { IconArrowRight } from "@tabler/icons-react";
import { Button } from "../ui";
import { TileSection } from "../explore/tile-section";
import { dashboardItems } from "../dashboards/dashboard-items";
import { site } from "@/lib/site";

export function DashboardsGoals() {
  return (
    <TileSection
      id="dashboards"
      eyebrow="Dashboards & goals"
      title="Put this month’s target where everyone can see it."
      body="Build a dashboard for each job, from a client report to the screen your sales team checks every morning. Set a monthly or quarterly goal and Quantalog shows whether you’re ahead or behind pace."
      items={dashboardItems}
    >
      <div className="mt-10 flex flex-col items-center gap-4 px-4 text-center sm:mt-14">
        <p className="text-[15px] text-fg-muted">Free to start. No card needed.</p>
        <Button href={`${site.app}/signup`} track="cta_start_free" trackProps={{ location: "dashboards" }}>
          Build your first dashboard
          <IconArrowRight className="h-3.5 w-3.5" />
        </Button>
      </div>
    </TileSection>
  );
}
