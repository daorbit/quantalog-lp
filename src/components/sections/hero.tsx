import { ArrowRight } from "lucide-react";
import { site } from "@/lib/site";
import { AnnouncementPill } from "../announcement-pill";
import { Button } from "../ui";
import { Words } from "../words";
import { BookDemoButton } from "../book-demo-button";
import { ProviderSignup } from "../provider-signup";
import { TrustChips } from "../trust-chips";
import { HeroVisual } from "../hero-visual";
import { GoogleConnectLine } from "../google-data/google-connect-line";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="mx-auto grid w-full max-w-360 items-center gap-10 px-4 pb-16 pt-14 sm:px-6 sm:pb-20 sm:pt-20 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-10 lg:py-20">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <AnnouncementPill
            href="/invoicing"
            label="New"
            event="cta_invoicing_pill"
            external={false}
            className="rise rise-1"
          >
            Quotations and invoices are here
          </AnnouncementPill>

          <h1 className="word-rise mt-7 text-balance text-[2.5rem] font-bold leading-[1.2] tracking-[-0.035em] sm:text-[3.25rem] xl:text-[3.5rem]">
            <Words text="Turn visitors into leads," />{" "}
            <Words text="and leads into" offset={4} />{" "}
            <Words
              text="paid invoices."
              offset={7}
              className="font-serif text-[1.12em] font-normal italic tracking-[-0.01em] text-accent"
            />
          </h1>

          <p className="rise rise-3 mt-6 max-w-lg text-pretty text-[1.0625rem] leading-[1.65] text-fg-muted sm:text-[1.1875rem] [&_strong]:font-medium [&_strong]:text-fg">
            <strong>Cookieless analytics</strong> shows where every visitor came from.{" "}
            <strong>Forms and bookings</strong> turn them into leads. <strong>GST-ready invoices</strong> get
            you paid by UPI.
          </p>

          <div className="rise rise-4 mt-9 flex flex-wrap items-center justify-center gap-2.5 lg:justify-start">
            <Button
              href={`${site.app}/signup`}
              size="lg"
              track="cta_start_free"
              trackProps={{ location: "hero" }}
            >
              Start free
              <ArrowRight className="h-4 w-4" />
            </Button>
            <BookDemoButton location="hero" />
          </div>

          <ProviderSignup location="hero" align="responsiveLg" className="rise rise-5 mt-7" />

          <GoogleConnectLine className="rise rise-5 mt-8" />

          <TrustChips className="rise rise-5 mt-4 justify-center lg:justify-start" />
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}
