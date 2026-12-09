import Link from "next/link";
import { ArrowRight, Bot, LayoutGrid, ListChecks, ShieldCheck } from "lucide-react";
import { site } from "@/lib/site";
import { Button, SectionHeading } from "../ui";
import { GoogleShowcase } from "../google-data/google-showcase";
import { GOOGLE_DATA_PATH } from "../google-data/google-data-path";
import { SpecList } from "../spec-list";

const FEATURES = [
  { icon: LayoutGrid, title: "GA4 on your Home", body: "Users, sessions, channels, top pages and key events as widgets and boards." },
  { icon: ListChecks, title: "Search Console, ranked", body: "Clicks, queries, pages and positions, with what to fix first." },
  { icon: Bot, title: "Ask your AI", body: "Claude, ChatGPT and Cursor read the same GA4 and Search Console numbers." },
  { icon: ShieldCheck, title: "Read-only access", body: "Add Quantalog's email as a Viewer. No Google sign-in, nothing changed." },
];

export function GoogleData() {
  return (
    <section id="google" className="border-t border-border section-y">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Google Analytics & Search Console"
          title="Your Google data, next to your own."
          body="Connect a GA4 property and a Search Console site, and read them beside your cookieless traffic, leads and invoices. One dashboard instead of three tabs."
          centered
        />
        <div className="mt-8 flex justify-center gap-2 sm:gap-3">
          <Button
            href={`${site.app}/signup`}
            size="lg"
            className="max-sm:px-4"
            track="cta_start_free"
            trackProps={{ location: "google_data" }}
          >
            Connect Google
            <ArrowRight className="h-4 w-4" />
          </Button>
          <Button href={GOOGLE_DATA_PATH} variant="secondary" size="lg" className="max-sm:px-4">
            How it works
          </Button>
        </div>

        <div className="mt-14 sm:mt-20">
          <GoogleShowcase />
        </div>

        <SpecList items={FEATURES} />

        <p className="mx-auto mt-10 max-w-2xl text-pretty text-center text-[13px] leading-relaxed text-fg-faint">
          Included on every plan. Read the setup guides for{" "}
          <Link href="/docs/google-analytics" className="underline underline-offset-2 hover:text-fg">
            Google Analytics
          </Link>{" "}
          and{" "}
          <Link href="/docs/search-visibility" className="underline underline-offset-2 hover:text-fg">
            Search Console
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
