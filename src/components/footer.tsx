import Image from "next/image";
import Link from "next/link";
import { Logo } from "./logo";
import { FooterAccordion } from "./footer-accordion";
import { ThemeToggle } from "./theme-toggle";
import { SocialLinks } from "./social-links";
import { site } from "@/lib/site";

const columns = [
  {
    title: "Product",
    links: [
      { href: "/#features", label: "Features" },
      { href: "/seo-audits", label: "SEO audits" },
      { href: "/search-visibility", label: "Search visibility" },
      { href: "/google-analytics-search-console", label: "GA4 & Search Console" },
      { href: "/reports", label: "Reports" },
      // { href: "/invoicing", label: "Invoicing" },
      { href: "/platform-api", label: "Platform API" },
      { href: "/apps", label: "Q Apps" },
      { href: "/social", label: "Scheduled posts" },
      { href: "/plans", label: "Pricing" },
    ],
  },
  {
    title: "Why Quantalog",
    links: [
      { href: "/#consent-gap", label: "The consent gap" },
      { href: "/orbit-ai", label: "Orbit AI" },
      { href: site.orbitExtension, label: "Orbit for Chrome" },
      { href: "/compare", label: "Comparisons" },
      { href: "/#compare", label: "Quantalog vs GA4" },
      { href: `${site.app}/login`, label: "Live demo" },
    ],
  },
  {
    title: "Learn",
    links: [
      { href: "/docs", label: "Documentation" },
      { href: "/blog", label: "Blog" },
      { href: "/guides", label: "Guides" },
      // { href: "/tools/gst-invoice-generator", label: "GST invoice generator" },
      // { href: "/tools/quotation-generator", label: "Quotation generator" },
      // { href: "/guides/gst-billing-software-for-small-business", label: "GST billing software" },
      { href: "/blog/best-google-analytics-alternatives", label: "Google Analytics alternatives" },
      { href: site.pexlora, label: "Pexlora metadata remover" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/why-quantalog", label: "Why Quantalog" },
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
      { href: "/status", label: "System status" },
      { href: `${site.app}/login`, label: "Sign in" },
    ],
  },
];

const legal = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
  { href: "/dpa", label: "Data Processing Addendum" },
  { href: "/contact", label: "Contact" },
  { href: "/status", label: "Status" },
  { href: "/docs", label: "Docs" },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="mx-auto max-w-7xl px-5 pt-10 sm:px-6 sm:pt-16 lg:px-10">
        <div className="lg:hidden">
          <Logo />
          <p className="mt-3 max-w-sm text-[13.5px] leading-relaxed text-fg-muted">
            {site.description}
          </p>
          <div className="mt-6">
            <FooterAccordion columns={columns} />
          </div>
        </div>

        <div className="hidden lg:grid lg:grid-cols-6 lg:gap-x-6">
          <div className="col-span-2">
            <Logo />
            <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-fg-muted">
              {site.description}
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h2 className="text-[13px] font-semibold text-fg">{col.title}</h2>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[13px] text-fg-muted transition-colors hover:text-fg"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="footer-wordmark mt-8 sm:mt-20" aria-hidden="true">
          <Image src="/favicon-rounded.png" alt="" width={256} height={256} className="footer-wordmark__mark" />
          <span>uantalog</span>
          <span className="footer-wordmark__dot" />
        </p>

        <div className="flex flex-col gap-4 border-t border-border py-5 lg:flex-row lg:items-center lg:justify-between lg:gap-6 lg:py-8">
          <nav aria-label="Legal" className="lg:order-2">
            <ul className="flex flex-wrap items-center gap-x-4 gap-y-1.5 lg:justify-center lg:gap-x-8">
              {legal.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[13px] text-fg transition-colors hover:text-fg-muted lg:text-[14px]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center justify-between gap-4 lg:contents">
            <p className="text-[13px] text-fg-muted lg:order-1 lg:text-[14px]">
              © {new Date().getFullYear()} {site.name}. All rights reserved.
            </p>
            <div className="flex items-center gap-3 lg:order-3">
              <SocialLinks />
              <ThemeToggle />
            </div>
          </div>
        </div>

        <p className="mx-auto max-w-4xl pb-6 text-[11px] leading-relaxed text-fg-faint sm:pb-10 sm:text-center">
          {site.name} is operated by {site.legalName}. Our analytics sets no
          cookies, does no cross-site tracking and stores no IP addresses.
          Account, form, booking and connected Google data is handled as set
          out in our{" "}
          <Link href="/privacy" className="underline underline-offset-2 hover:text-fg">
            Privacy Policy
          </Link>
          . For questions about the company or the service, contact{" "}
          <a href={`mailto:${site.email}`} className="underline underline-offset-2 hover:text-fg">
            {site.email}
          </a>
          .
        </p>
      </div>
    </footer>
  );
}
