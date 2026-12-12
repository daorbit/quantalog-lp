import { IconArrowRight } from "@tabler/icons-react";
import { Button } from "../ui";
import { ProviderSignup } from "../provider-signup";
import { site } from "@/lib/site";

export function Cta({
  title = (
    <>
      Your first pageview is
      <br className="hidden sm:block" /> two minutes away.
    </>
  ),
  body = "The Free plan covers one site and 10,000 events a month, and stays free. Sign up without a card.",
  secondary = { label: "Read the docs", href: site.docs },
  location = "footer_cta",
}: {
  title?: React.ReactNode;
  body?: string;
  secondary?: { label: string; href: string };
  location?: string;
}) {
  return (
    <section className="px-3 pb-16 sm:px-6 sm:pb-24">
      <div className="stage mx-auto max-w-7xl px-4 py-16 text-center sm:py-24 lg:py-28">
        <h2 className="text-balance text-h2 font-semibold leading-[1.1] tracking-display">{title}</h2>
        <p className="mx-auto mt-5 max-w-lg text-pretty text-lead leading-normal text-fg-muted">{body}</p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          <Button
            href={`${site.app}/signup`}
            size="lg"
            track="cta_start_free"
            trackProps={{ location }}
          >
            Start free
            <IconArrowRight className="h-4 w-4" />
          </Button>
          <Button
            href={secondary.href}
            variant="secondary"
            size="lg"
            track="read_docs"
            trackProps={{ location }}
          >
            {secondary.label}
          </Button>
        </div>

        <ProviderSignup location={location} className="mt-6" />
      </div>
    </section>
  );
}
