import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuideView } from "@/components/guides/guide-view";
import { BUILD_DATE } from "@/lib/build-date";
import { GUIDES, getGuide, guidePath } from "@/lib/guides";
import { toolPageMetadata } from "@/lib/tool-page-schema";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return { title: "Not found" };

  return toolPageMetadata({
    path: guidePath(guide.slug),
    name: guide.name,
    title: guide.title,
    description: guide.description,
    keywords: guide.keywords,
    published: guide.published,
    modified: BUILD_DATE,
  });
}

export default async function GuidePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  return <GuideView guide={guide} />;
}
