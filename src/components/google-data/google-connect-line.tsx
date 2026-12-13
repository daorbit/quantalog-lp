import Link from "next/link";
import { IconArrowRight } from "@tabler/icons-react";
import { GA4_LOGO, SEARCH_CONSOLE_LOGO } from "./google-logos";
import { GOOGLE_DATA_PATH } from "./google-data-path";

export function GoogleConnectLine({ className = "" }: { className?: string }) {
  return (
    <Link
      href={GOOGLE_DATA_PATH}
      className={`group inline-flex max-w-full flex-col items-center gap-2 text-center text-[13px] text-fg-muted transition-colors hover:text-fg sm:flex-row sm:gap-2.5 sm:text-left ${className}`}
    >
      <span className="flex shrink-0 items-center gap-1.5">
        <img src={GA4_LOGO} alt="Google Analytics 4" width={18} height={18} className="h-4.5 w-4.5" />
        <img src={SEARCH_CONSOLE_LOGO} alt="Google Search Console" width={18} height={18} className="h-4.5 w-4.5" />
      </span>
      <span>
        Works with <span className="font-medium text-fg">Google Analytics 4</span> and{" "}
        <span className="font-medium text-fg">Search Console</span>, read-only
        <IconArrowRight className="ml-1 inline-block h-3.5 w-3.5 align-[-2px] text-accent" aria-hidden="true" />
      </span>
    </Link>
  );
}
