"use client";

import { IconArrowUpRight } from "@tabler/icons-react";
import { useCycle } from "../use-cycle";
import { useCountTo } from "../use-count-to";
import { GA4_LOGO, SEARCH_CONSOLE_LOGO } from "./google-logos";

const FIGURES = [
  { logo: GA4_LOGO, source: "Google Analytics 4", label: "users in the last 28 days", value: 12480, change: 18 },
  { logo: SEARCH_CONSOLE_LOGO, source: "Search Console", label: "Google clicks in the last 28 days", value: 2059, change: 26 },
  { logo: GA4_LOGO, source: "Google Analytics 4", label: "key events in the last 28 days", value: 412, change: 22 },
] as const;

export function GoogleHeroVisual() {
  const { ref, index, inView } = useCycle<HTMLDivElement>(FIGURES.length, 3400);
  const figure = FIGURES[index];
  const value = useCountTo(inView ? figure.value : 0, 1100);

  return (
    <div ref={ref} className="text-center">
      <p
        key={`s${index}`}
        className="chat-in inline-flex items-center gap-2 rounded-full bg-surface px-4 py-2 text-[14px] text-fg shadow-soft ring-1 ring-border dark:bg-bg-subtle"
      >
        <img src={figure.logo} alt="" width={16} height={16} className="h-4 w-4" />
        {figure.source}
      </p>
      <p className="mt-5 text-[4.5rem] font-semibold leading-none tracking-[-0.06em] tabular-nums text-fg sm:text-[7.5rem]">
        {value.toLocaleString("en-US")}
      </p>
      <p key={`c${index}`} className="chat-in mt-4 flex items-center justify-center gap-2 text-[15px] text-fg-muted">
        {figure.label}
        <span className="inline-flex items-center gap-0.5 font-medium text-green">
          <IconArrowUpRight className="h-4 w-4" aria-hidden="true" />
          {figure.change}%
        </span>
      </p>
    </div>
  );
}
