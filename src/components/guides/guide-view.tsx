import { ToolPageHeader } from "@/components/tool-page-header";
import { ProductSection } from "@/components/product/product-section";
import { ProductSteps } from "@/components/product/product-steps";
import { ProductChecklist } from "@/components/product/product-checklist";
import { ProductFaq } from "@/components/product/product-faq";
import { RelatedProducts } from "@/components/product/related-products";
import { SplitStory } from "@/components/split-story";
import { Cta } from "@/components/sections/cta";
import { JsonLd } from "@/components/json-ld";
import { PageDate } from "@/components/page-date";
import { BUILD_DATE } from "@/lib/build-date";
import { GUIDE_CATEGORIES, moreGuides, type Guide } from "@/lib/guides";
import { guideJsonLd } from "@/lib/guides/schema";
import { mcpSafetyItems } from "@/lib/guides/shared";
import { GuideAnswer } from "./guide-answer";
import { GuideCode } from "./guide-code";
import { GuideGrid } from "./guide-grid";

export function GuideView({ guide }: { guide: Guide }) {
  const category = GUIDE_CATEGORIES.find((c) => c.id === guide.category)?.label ?? "Guide";

  return (
    <>
      <JsonLd data={guideJsonLd(guide)} />

      <ToolPageHeader eyebrow={category} title={guide.title} lead={guide.description} promises={guide.promises} />

      <GuideAnswer answer={guide.answer} />

      <ProductSection eyebrow="How to set it up" title={guide.headline} link={guide.docs}>
        <ProductSteps steps={guide.steps} />
        {guide.code && (
          <div className="mt-10 sm:mt-14">
            <GuideCode blocks={guide.code} />
          </div>
        )}
      </ProductSection>

      {guide.sections.map((section) => (
        <div key={section.heading} className="border-t border-border">
          <SplitStory eyebrow={guide.name} title={section.heading}>
            {section.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </SplitStory>
        </div>
      ))}

      <ProductSection eyebrow={guide.checklist.eyebrow} title={guide.checklist.title} bordered>
        <ProductChecklist items={guide.checklist.items} />
      </ProductSection>

      {guide.category === "ai-agents" && (
        <ProductSection eyebrow="Security" title="Read-only by default, and yours to revoke." bordered>
          <ProductChecklist items={mcpSafetyItems} />
        </ProductSection>
      )}

      <ProductFaq faqs={guide.faqs} idPrefix={`guide-${guide.slug}`} />

      <RelatedProducts hrefs={guide.related} />

      <ProductSection eyebrow="Keep reading" title="More guides." bordered link={{ label: "All guides", href: "/guides" }}>
        <GuideGrid guides={moreGuides(guide)} />
      </ProductSection>

      <Cta location={`guide_${guide.slug}_cta`} secondary={guide.docs} />

      <PageDate published={guide.published} modified={BUILD_DATE} />
    </>
  );
}
