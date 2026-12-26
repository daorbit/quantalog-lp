import type { Metadata } from "next";
import { site } from "@/lib/site";

const MAX_TITLE_LENGTH = 60;

export const BRAND_SUFFIX = ` — ${site.name}`;

export function withoutBrand(title: string): string {
  return title.replace(/\s+[|—–-]\s+Quantalog\s*$/i, "").trim();
}

export function pageTitle(title: string): NonNullable<Metadata["title"]> {
  const plain = withoutBrand(title);
  const fitsWithBrand = plain.length + BRAND_SUFFIX.length <= MAX_TITLE_LENGTH;
  return fitsWithBrand && !plain.includes(site.name) ? plain : { absolute: plain };
}
