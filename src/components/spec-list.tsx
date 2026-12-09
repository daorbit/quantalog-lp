import type { ComponentType } from "react";

export type Spec = { icon: ComponentType<{ className?: string }>; title: string; body: string };

export function SpecList({ items }: { items: readonly Spec[] }) {
  return (
    <ul className="mt-12 grid grid-cols-2 gap-x-5 gap-y-8 border-t border-border pt-8 sm:mt-16 sm:gap-8 sm:pt-10 lg:grid-cols-4 lg:gap-0">
      {items.map(({ icon: Icon, title, body }) => (
        <li key={title} className="bm-spec">
          <span className="bm-spec-icon">
            <Icon className="h-4.5 w-4.5" />
          </span>
          <p className="mt-3 text-[14px] font-semibold tracking-[-0.01em] sm:mt-4 sm:text-[15px]">{title}</p>
          <p className="mt-1 text-[13px] leading-relaxed text-fg-muted sm:mt-1.5 sm:text-[14px]">{body}</p>
        </li>
      ))}
    </ul>
  );
}
