import { Pre } from "@/components/prose";
import type { GuideCode as GuideCodeBlock } from "@/lib/guides/types";

export function GuideCode({ blocks }: { blocks: readonly GuideCodeBlock[] }) {
  return (
    <div className="mx-auto grid max-w-4xl gap-4">
      {blocks.map((block) => (
        <Pre key={block.label} label={block.label}>
          {block.code}
        </Pre>
      ))}
    </div>
  );
}
