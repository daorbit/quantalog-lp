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
      className={`group inline-flex items-center gap-2 text-[14px] text-fg-muted transition-colors duration-200 hover:text-fg ${className}`}
    >
      <span className="font-semibold text-accent">{label}</span>
      <span className="h-3.5 w-px bg-border-strong" aria-hidden="true" />
      {children}
      <IconArrowRight className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
    </a>
  );
}
