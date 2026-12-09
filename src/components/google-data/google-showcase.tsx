import { GooglePanel } from "./google-panel";
import { Ga4Metrics } from "./ga4-metrics";
import { SearchQueries } from "./search-queries";
import { GA4_LOGO, SEARCH_CONSOLE_LOGO } from "./google-logos";

export function Ga4Panel() {
  return (
    <GooglePanel logo={GA4_LOGO} title="Google Analytics 4" meta="Last 28 days">
      <Ga4Metrics />
    </GooglePanel>
  );
}

export function SearchConsolePanel() {
  return (
    <GooglePanel logo={SEARCH_CONSOLE_LOGO} title="Search Console" meta="Last 28 days">
      <SearchQueries />
    </GooglePanel>
  );
}

export function GoogleShowcase() {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <Ga4Panel />
      <SearchConsolePanel />
    </div>
  );
}
