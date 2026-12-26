import { site } from "@/lib/site";
import { FaqBrowser } from "../faq-browser";

export function Faq() {
  return (
    <section id="faq">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 section-y">
        <FaqBrowser
          intro={
            <>
              <h2 className="text-h2 font-semibold leading-[1.1] tracking-display">
                Got questions
                <br />
                about <span className="text-accent">{site.name}</span>?
              </h2>
              {/* <p className="mt-5 max-w-xs text-lead leading-snug text-fg-muted">
                Pricing, privacy, setup and invoicing, answered in plain words.
              </p> */}
              <p className="mt-5 max-w-xs text-lead leading-snug text-fg-muted">
                Pricing, privacy and setup, answered in plain words.
              </p>
              <p className="mt-4 text-[14px] text-fg-muted">
                Still stuck?{" "}
                <a
                  href={`mailto:${site.email}`}
                  className="font-medium text-fg underline underline-offset-4 hover:text-fg-muted"
                >
                  Email us
                </a>{" "}
                and a person on the team will reply.
              </p>
            </>
          }
        />
      </div>
    </section>
  );
}
