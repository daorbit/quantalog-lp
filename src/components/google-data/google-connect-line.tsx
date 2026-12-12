import Link from "next/link";
import { IconArrowRight } from "@tabler/icons-react";
import { GA4_LOGO, SEARCH_CONSOLE_LOGO } from "./google-logos";
import { GOOGLE_DATA_PATH } from "./google-data-path";

export function GoogleConnectLine({ className = "" }: { className?: string }) {
  return (
    <Link
      href={GOOGLE_DATA_PATH}
      className={`group inline-flex items-center gap-2.5 text-[13px] text-fg-muted transition-colors hover:text-fg ${className}`}
    >
      <span className="flex items-center gap-1.5">
        <img src={GA4_LOGO} alt="Google Analytics 4" width={18} height={18} className="h-4.5 w-4.5" />
        <img src={SEARCH_CONSOLE_LOGO} alt="Google Search Console" width={18} height={18} className="h-4.5 w-4.5" />
      </span>
      <span>
        Works with <span className="font-medium text-fg">Google Analytics 4</span> and{" "}
        <span className="font-medium text-fg">Search Console</span>, read-only
      </span>
      <IconArrowRight className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
    </Link>
  );
}
