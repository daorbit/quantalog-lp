import { IconCookie, IconShieldCheck } from "@tabler/icons-react";
import { SectionHeading } from "../ui";
import { ConsentTile } from "../consent/consent-tile";
import { ConsentFacts } from "../consent/consent-facts";

const LOST = [1, 3, 6, 8, 10, 13, 15, 16, 19];

export function ConsentGap() {
  return (
    <section id="consent-gap">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 section-y">
        <SectionHeading
          eyebrow="The consent gap"
          title="Up to half your traffic never makes it into the report."
          body="Cookie-based analytics record a visit only after someone clicks Accept. The people who decline tend to be the careful, technical visitors you most want to understand."
          centered
        />

        <div className="mt-10 grid gap-2 sm:mt-16 lg:grid-cols-2">
          <div>
            <ConsentTile
              tone="slate"
              label="Cookie-based analytics"
              title="Counts only who clicks Accept."
              lost={LOST}
              legend
              caption="of visitors recorded. Decline, ignore the banner or block the script, and you disappear."
              badge={
                <div className="inline-flex items-center gap-3 rounded-full bg-surface py-1.5 pl-4 pr-1.5 text-[13px] text-fg shadow-soft ring-1 ring-border dark:bg-bg-subtle">
                  <IconCookie className="h-4 w-4 text-accent" aria-hidden="true" />
                  Accept cookies?
                  <span className="rounded-full px-3 py-1 font-medium ring-1 ring-border-strong">Decline</span>
                  <span className="rounded-full bg-cta px-3 py-1 font-medium text-cta-fg">Accept</span>
                </div>
              }
            />
          </div>
          <div>
            <ConsentTile
              tone="teal"
              label="Quantalog"
              title="Counts every visitor."
              lost={[]}
              caption="of visitors recorded. No cookies are set, so nobody is asked and nobody goes missing."
              badge={
                <div className="inline-flex items-center gap-2 rounded-full bg-surface px-4 py-2.5 text-[13px] font-medium text-fg shadow-soft ring-1 ring-border dark:bg-bg-subtle">
                  <IconShieldCheck className="h-4 w-4 text-accent" aria-hidden="true" />
                  No banner. Nothing to accept.
                </div>
              }
            />
          </div>
        </div>

        <div className="mt-12 sm:mt-24">
          <ConsentFacts />
        </div>

        <p className="mx-auto mt-12 max-w-2xl text-center text-[12px] sm:mt-16 leading-relaxed text-fg-faint">
          Consent rates vary by region and audience; published figures commonly
          fall between 40% and 80%. Quantalog sets no cookies, so it needs no
          banner and keeps those visits.
        </p>
      </div>
    </section>
  );
}
