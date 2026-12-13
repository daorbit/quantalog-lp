"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { IconArrowRight, IconChevronRight } from "@tabler/icons-react";
import { nav, productNav, site } from "@/lib/site";
import { track } from "@/lib/track";
import { isActivePath } from "@/lib/active-path";
import { ProviderSignup } from "../provider-signup";
import { ThemeToggle } from "../theme-toggle";

export function MobileMenu({ onClose }: { onClose: () => void }) {
  const pathname = usePathname();
  return (
    <div id="mobile-menu" className="mobile-menu">
      <nav className="mobile-menu__body" aria-label="Mobile">
        <ul>
          {nav.map((item, i) => (
            <li key={item.href} className={`rise v-d${i + 1}`}>
              <Link
                href={item.href}
                onClick={onClose}
                aria-current={isActivePath(pathname, item.href) ? "page" : undefined}
                className="mobile-menu__link"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="rise v-d6 mt-10">
          <p className="mobile-menu__label">Product</p>
          <ul className="mobile-menu__products">
            {productNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={onClose} className="mobile-menu__product">
                  <span className="min-w-0 truncate">{item.label}</span>
                  <IconChevronRight className="h-4 w-4 shrink-0 text-fg-faint" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <ProviderSignup location="mobile_menu" align="start" className="rise v-d6 mt-10" />

        <div className="mobile-menu__row rise v-d6 mt-10">
          <p className="mobile-menu__label">Appearance</p>
          <ThemeToggle />
        </div>
      </nav>

      <div className="mobile-menu__actions">
        <a
          href={`${site.app}/login`}
          onClick={() => track("sign_in", { location: "mobile_menu" })}
          className="mobile-menu__btn mobile-menu__btn--ghost"
        >
          Sign in
        </a>
        <a
          href={`${site.app}/signup`}
          onClick={() => track("cta_start_free", { location: "mobile_menu" })}
          className="mobile-menu__btn mobile-menu__btn--solid"
        >
          Start free
          <IconArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
