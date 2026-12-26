export type Ga4Metric = { label: string; value: number; suffix?: string; change: number };

export type SearchQueryRow = { query: string; clicks: number; position: number };

export const GA4_METRICS: readonly Ga4Metric[] = [
  { label: "Users", value: 12480, change: 18 },
  { label: "Sessions", value: 17920, change: 14 },
  { label: "Engagement rate", value: 63, suffix: "%", change: 4 },
  { label: "Key events", value: 412, change: 22 },
];

export const GA4_CHANNELS = [
  { name: "Organic Search", share: 46 },
  { name: "Direct", share: 24 },
  { name: "Referral", share: 17 },
  { name: "Organic Social", share: 13 },
] as const;

export const SEARCH_QUERIES: readonly SearchQueryRow[] = [
  { query: "cookieless analytics", clicks: 842, position: 2.4 },
  // { query: "gst invoice generator", clicks: 615, position: 3.1 },
  { query: "website traffic checker", clicks: 615, position: 3.1 },
  { query: "lead capture form builder", clicks: 388, position: 5.7 },
  { query: "search console dashboard", clicks: 214, position: 8.2 },
];

export const SEARCH_TOTALS = { clicks: 2059, impressions: 48200, ctr: 4.3 } as const;
