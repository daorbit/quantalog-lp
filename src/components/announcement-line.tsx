"use client";

import { IconArrowRight } from "@tabler/icons-react";
import { track } from "@/lib/track";

export function AnnouncementLine({
  href,
  label,
  children,
  event,
  className = "",
}: {
  href: string;
  label: string;
  children: React.ReactNode;
  event: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      onClick={() => track(event, { location: "hero_line" })}
      className={`group inline-flex max-w-full items-center gap-2 text-[13px] text-fg-muted sm:text-[14px] transition-colors duration-200 hover:text-fg ${className}`}
    >
      <span className="shrink-0 font-semibold text-accent">{label}</span>
      <span className="h-3.5 w-px shrink-0 bg-border-strong" aria-hidden="true" />
      <span className="min-w-0 truncate">{children}</span>
      <IconArrowRight className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
    </a>
  );
}
