import { IconChevronRight, IconCornerDownRight, IconMessage, type TablerIcon } from "@tabler/icons-react";

export function OrbitSuggestion({
  question,
  onPick,
  variant = "starter",
  icon,
}: {
  question: string;
  onPick: (q: string) => void;
  variant?: "starter" | "follow-up";
  icon?: TablerIcon;
}) {
  const Icon = icon ?? (variant === "starter" ? IconMessage : IconCornerDownRight);
  return (
    <button type="button" className="orbit-suggestion" onClick={() => onPick(question)}>
      <Icon size={14} className="orbit-suggestion__icon" aria-hidden="true" />
      <span className="orbit-suggestion__text">{question}</span>
      <IconChevronRight size={16} className="orbit-suggestion__arrow" aria-hidden="true" />
    </button>
  );
}
