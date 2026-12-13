"use client";

import { useEffect } from "react";
import { faqCategories } from "@/lib/faqs";

const FAQ_HASH = /^#faq-(.+)-(\d+)$/;

function faqFromHash(hash: string): { category: string; key: string } | null {
  const match = FAQ_HASH.exec(hash);
  if (!match) return null;
  const [, category, index] = match;
  const found = faqCategories.find((c) => c.id === category);
  if (!found || Number(index) >= found.items.length) return null;
  return { category, key: `${category}-${index}` };
}

export function useFaqHash(onMatch: (category: string, key: string) => void) {
  useEffect(() => {
    const apply = () => {
      const target = faqFromHash(window.location.hash);
      if (!target) return;
      onMatch(target.category, target.key);
      window.requestAnimationFrame(() => {
        document.getElementById(`faq-${target.key}`)?.scrollIntoView({ block: "center" });
      });
    };
    apply();
    window.addEventListener("hashchange", apply);
    return () => window.removeEventListener("hashchange", apply);
  }, [onMatch]);
}
