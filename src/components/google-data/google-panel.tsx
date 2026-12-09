import type { ReactNode } from "react";

export function GooglePanel({
  logo,
  title,
  meta,
  children,
}: {
  logo: string;
  title: string;
  meta: string;
  children: ReactNode;
}) {
  return (
    <div className="min-w-0 rounded-lg border border-border bg-surface dark:bg-bg-subtle">
      <div className="flex items-center gap-2.5 border-b border-border px-5 py-3.5">
        <img src={logo} alt="" width={20} height={20} className="h-5 w-5" />
        <span className="text-[14px] font-semibold text-fg">{title}</span>
        <span className="ml-auto text-[12px] text-fg-faint">{meta}</span>
      </div>
      <div className="px-5 py-5">{children}</div>
    </div>
  );
}
