import Link from "next/link";
import { IconArrowRight } from "@tabler/icons-react";
import { guidePath, type Guide } from "@/lib/guides";

export function GuideCard({ guide }: { guide: Guide }) {
  return (
    <Link href={guidePath(guide.slug)} className="tile group flex h-full flex-col p-6 sm:p-8">
      <span className="block text-[13px] text-fg-muted">{guide.name}</span>
      <span className="mt-2 block text-balance text-[1.125rem] font-semibold tracking-tight text-fg sm:text-[1.25rem]">
        {guide.headline}
      </span>
      <span className="mt-3 block text-pretty text-[14px] leading-relaxed text-fg-muted">{guide.description}</span>
      <span className="mt-auto inline-flex items-center gap-1 pt-6 text-[15px] font-medium text-accent">
        Read the guide
        <IconArrowRight className="h-4 w-4" />
      </span>
    </Link>
  );
}
