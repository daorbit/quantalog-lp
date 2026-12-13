import { IconCheck } from "@tabler/icons-react";

const chips = ["No cookies set", "No IP addresses stored", "8 KB tracker", "No consent banner"];

export function TrustChips({ className = "justify-center lg:justify-start" }: { className?: string }) {
  return (
    <ul className={`flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13px] text-fg-muted ${className}`}>
      {chips.map((label) => (
        <li key={label} className="flex items-center gap-1.5 whitespace-nowrap">
          <IconCheck className="h-3.5 w-3.5 shrink-0 text-accent" stroke={2.25} aria-hidden="true" />
          {label}
        </li>
      ))}
    </ul>
  );
}
