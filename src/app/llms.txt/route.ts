import { site, productNav } from "@/lib/site";
import { getDocNav } from "@/lib/docs";
import { getAllPosts } from "@/lib/blog";
import { getAllComparisons } from "@/lib/comparisons";
import { APP_PAGES, appPath } from "@/lib/quantalog-apps";
import { GUIDE_CATEGORIES, guidePath, guidesIn } from "@/lib/guides";
import { KEY_FACTS, KEY_FACTS_SUMMARY } from "@/lib/key-facts";

export const dynamic = "force-static";

function link(title: string, path: string, description: string): string {
  return `- [${title}](${site.url}${path}): ${description}`;
}

export async function GET(): Promise<Response> {
  const sections: string[] = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",

    KEY_FACTS_SUMMARY,
    "",
    "## Key facts",
    "",
    ...KEY_FACTS.map((f) => `- ${f.label}: ${f.value}`),
    "",
    "## Product",
    "",
    link("Home", "/", site.tagline),
    ...productNav.map((n) => link(n.label, n.href, n.blurb)),
    link("Pricing", "/plans", "Plans and limits, including the free tier"),
    "",
    // "## Free tools",
    // "",
    // link(
    //   "GST invoice generator",
    //   "/tools/gst-invoice-generator",
    //   "Make a GST invoice in the browser with CGST, SGST or IGST, HSN and SAC codes and a UPI QR, then download it as a PDF. No signup."
    // ),
    // link(
    //   "Quotation generator",
    //   "/tools/quotation-generator",
    //   "Make a GST quotation in the browser with a valid-until date and a line for the customer to accept, then download it as a PDF. No signup."
    // ),
    // "",
    ...GUIDE_CATEGORIES.flatMap((category) => [
      `## Guides — ${category.label}`,
      "",
      ...guidesIn(category.id).map((g) => link(g.title, guidePath(g.slug), g.description)),
      "",
    ]),
    "## Quantalog Apps",
    "",
    link("Quantalog Apps", "/apps", "Every official Quantalog app and every integration, and how to set them up"),
    ...APP_PAGES.map((app) => link(app.name, appPath(app.slug), app.metaDescription)),
    "",
  ];

  for (const group of getDocNav()) {
    sections.push(`## Docs — ${group.category}`, "");
    sections.push(
      ...group.docs.map((d) => link(d.title, `/docs/${d.slug}`, d.description))
    );
    sections.push("");
  }

  const posts = await getAllPosts();
  if (posts.length) {
    sections.push("## Blog", "");
    sections.push(
      ...posts.map((p) => link(p.title, `/blog/${p.slug}`, p.description))
    );
    sections.push("");
  }

  const comparisons = getAllComparisons();
  if (comparisons.length) {
    sections.push("## Comparisons", "");
    sections.push(
      ...comparisons.map((c) =>
        link(`${site.name} vs ${c.rival}`, `/compare/${c.slug}`, c.description)
      )
    );
    sections.push("");
  }

  sections.push(
    "## About",
    "",
    link("About", "/about", `Who builds ${site.name}`),
    link("Contact", "/contact", "Support and sales enquiries"),
    link("Privacy", "/privacy", "What is collected, and what is not"),
    link("Terms", "/terms", "Terms of service"),
    ""
  );

  return new Response(sections.join("\n"), {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
