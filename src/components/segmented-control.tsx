import type { ReactNode } from "react";

export type SegmentOption<T extends string> = { value: T; label: ReactNode };

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  label,
  className = "",
}: {
  options: readonly SegmentOption<T>[];
  value: T;
  onChange: (value: T) => void;
  label: string;
  className?: string;
}) {
  return (
    <div
      className={`flex gap-0.5 rounded-[12px] bg-bg-subtle p-0.5 ring-1 ring-inset ring-hairline ${className}`}
      role="group"
      aria-label={label}
    >
      {options.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            className={`inline-flex h-8 shrink-0 items-center gap-2 whitespace-nowrap rounded-[10px] px-3.5 text-[13px] transition-all duration-200 ${
              active
                ? "bg-surface font-medium text-fg shadow-soft ring-1 ring-border dark:bg-surface-raised"
                : "text-fg-muted hover:text-fg"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
