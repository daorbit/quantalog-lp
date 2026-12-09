"use client";

import { useInView } from "../use-in-view";
import { useCountTo } from "../use-count-to";
import { SEARCH_QUERIES, SEARCH_TOTALS, type SearchQueryRow } from "./google-data-sample";

const TOTALS = [
  { label: "Clicks", value: SEARCH_TOTALS.clicks, suffix: "" },
  { label: "Impressions", value: SEARCH_TOTALS.impressions, suffix: "" },
  { label: "CTR", value: SEARCH_TOTALS.ctr, suffix: "%" },
] as const;

function Total({ label, value, suffix, shown }: { label: string; value: number; suffix: string; shown: boolean }) {
  const whole = Number.isInteger(value);
  const counted = useCountTo(shown ? (whole ? value : value * 10) : 0, 1200);
  const shownValue = whole ? counted.toLocaleString("en-US") : (counted / 10).toFixed(1);

  return (
    <li>
      <p className="text-[12px] text-fg-muted">{label}</p>
      <p className="mt-1 text-[1.5rem] font-semibold leading-none tracking-[-0.04em] tabular-nums text-fg">
        {shownValue}
        {suffix}
      </p>
    </li>
  );
}

function QueryRow({ row }: { row: SearchQueryRow }) {
  return (
    <li className="grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-4 py-2.5 text-[13px]">
      <span className="truncate text-fg">{row.query}</span>
      <span className="w-12 text-right tabular-nums text-fg">{row.clicks}</span>
      <span className={`w-10 text-right tabular-nums ${row.position <= 3 ? "font-semibold text-accent" : "text-fg-muted"}`}>
        {row.position.toFixed(1)}
      </span>
    </li>
  );
}

export function SearchQueries() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3);

  return (
    <div ref={ref}>
      <ul className="grid grid-cols-3 gap-4">
        {TOTALS.map((t) => (
          <Total key={t.label} {...t} shown={inView} />
        ))}
      </ul>

      <div className="mt-6 grid grid-cols-[minmax(0,1fr)_auto_auto] gap-4 border-t border-border pt-4 text-[12px] font-medium text-fg-muted">
        <span>Top queries</span>
        <span className="w-12 text-right">Clicks</span>
        <span className="w-10 text-right">Pos.</span>
      </div>
      <ul className="stagger-in mt-1 divide-y divide-border" data-active={inView || undefined}>
        {SEARCH_QUERIES.map((row) => (
          <QueryRow key={row.query} row={row} />
        ))}
      </ul>
    </div>
  );
}
