import type { Guide } from "@/lib/guides";
import { GuideCard } from "./guide-card";

export function GuideGrid({ guides }: { guides: readonly Guide[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
      {guides.map((g) => (
        <li key={g.slug}>
          <GuideCard guide={g} />
        </li>
      ))}
    </ul>
  );
}
