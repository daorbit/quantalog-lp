import { BUILD_DATE } from "@/lib/build-date";
import { article, breadcrumbs, graph, ORG_ID, SITE_ID } from "@/lib/schema";
import { faqPage } from "@/lib/quantalog-apps/schema";
import { site } from "@/lib/site";
import { guidePath, type Guide } from "./index";

export function guideJsonLd(guide: Guide) {
  const path = guidePath(guide.slug);
  const url = `${site.url}${path}`;
  return graph(
    {
      "@type": "WebPage",
      "@id": `${url}#page`,
      name: guide.title,
      description: guide.description,
      url,
      isPartOf: { "@id": SITE_ID },
      publisher: { "@id": ORG_ID },
      inLanguage: "en",
      speakable: { "@type": "SpeakableSpecification", cssSelector: ["#guide-answer"] },
    },
    article({ path, headline: guide.title, description: guide.description, published: guide.published, modified: BUILD_DATE }),
    {
      "@type": "HowTo",
      "@id": `${url}#howto`,
      name: guide.headline,
      description: guide.answer,
      step: guide.steps.map((s, i) => ({
        "@type": "HowToStep",
        position: i + 1,
        name: s.title,
        text: s.body,
      })),
    },
    faqPage(path, guide.faqs),
    breadcrumbs([
      { name: "Home", path: "/" },
      { name: "Guides", path: "/guides" },
      { name: guide.name, path },
    ])
  );
}
