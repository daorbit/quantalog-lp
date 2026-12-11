import { KEY_FACTS, KEY_FACTS_SUMMARY } from "@/lib/key-facts";
import { site } from "@/lib/site";

export function KeyFacts() {
  return (
    <section aria-labelledby="key-facts-title" className="border-t border-border">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 section-y">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-16">
          <div>
            <p className="text-[15px] font-semibold text-accent sm:text-[17px]">At a glance</p>
            <h2 id="key-facts-title" className="mt-3 text-balance text-h2 font-semibold leading-[1.1] tracking-display">
              What {site.name} is.
            </h2>
            <p className="mt-5 text-pretty text-[15px] leading-relaxed text-fg-muted">{KEY_FACTS_SUMMARY}</p>
          </div>

          <dl className="divide-y divide-border border-y border-border">
            {KEY_FACTS.map((f) => (
              <div key={f.label} className="grid gap-1 py-4 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6">
                <dt className="text-[14px] font-medium text-fg">{f.label}</dt>
                <dd className="text-pretty text-[14px] leading-relaxed text-fg-muted">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
