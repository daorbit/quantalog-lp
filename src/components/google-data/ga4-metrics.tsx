"use client";

import type { CSSProperties } from "react";
import { IconArrowUpRight } from "@tabler/icons-react";
import { useInView } from "../use-in-view";
import { useCountTo } from "../use-count-to";
import { GA4_CHANNELS, GA4_METRICS, type Ga4Metric } from "./google-data-sample";

function MetricTile({ metric, shown }: { metric: Ga4Metric; shown: boolean }) {
  const value = useCountTo(shown ? metric.value : 0, 1200);

  return (
    <li className="py-1">
      <p className="text-[12px] text-fg-muted">{metric.label}</p>
      <p className="mt-1 text-[1.5rem] font-semibold leading-none tracking-[-0.04em] tabular-nums text-fg">
        {value.toLocaleString("en-US")}
        {metric.suffix}
      </p>
      <p className="mt-1.5 inline-flex items-center gap-0.5 text-[12px] font-medium text-green">
        <IconArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        {metric.change}%
      </p>
    </li>
  );
}

export function Ga4Metrics() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3);

  return (
    <div ref={ref}>
      <ul className="grid grid-cols-2 gap-x-6 gap-y-4">
        {GA4_METRICS.map((m) => (
          <MetricTile key={m.label} metric={m} shown={inView} />
        ))}
      </ul>

      <p className="mt-6 border-t border-border pt-4 text-[12px] font-medium text-fg-muted">Sessions by channel</p>
      <ul className="mt-3 space-y-2.5">
        {GA4_CHANNELS.map((c) => (
          <li key={c.name} className="flex items-center gap-3 text-[13px]">
            <span className="w-28 shrink-0 truncate text-fg">{c.name}</span>
            <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-bg-subtle dark:bg-surface-raised">
              <span
                className="block h-full w-[var(--w)] rounded-full bg-accent transition-[width] duration-1000 ease-out"
                style={{ "--w": `${inView ? c.share * 2 : 0}%` } as CSSProperties}
              />
            </span>
            <span className="w-9 text-right tabular-nums text-fg-muted">{c.share}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
