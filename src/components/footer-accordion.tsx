import Link from "next/link";
import { IconChevronDown } from "@tabler/icons-react";

type FooterColumn = { title: string; links: readonly { href: string; label: string }[] };

export function FooterAccordion({ columns }: { columns: readonly FooterColumn[] }) {
  return (
    <div className="divide-y divide-border border-y border-border lg:hidden">
      {columns.map((col) => (
        <details key={col.title} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between py-3.5 text-[14px] font-semibold text-fg [&::-webkit-details-marker]:hidden">
            {col.title}
            <IconChevronDown
              className="h-4 w-4 text-fg-faint transition-transform duration-200 group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 pb-4">
            {col.links.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="text-[13px] text-fg-muted transition-colors hover:text-fg">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </details>
      ))}
    </div>
  );
}
