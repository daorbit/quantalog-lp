import { CURRENCIES, type Currency } from "@/lib/plans";
import { SegmentedControl } from "../segmented-control";

type Cycle = "monthly" | "yearly";

const CYCLES = [
  { value: "monthly", label: "Monthly" },
  {
    value: "yearly",
    label: (
      <>
        Yearly <span className="text-accent">· 2 months free</span>
      </>
    ),
  },
] as const;

const CURRENCY_OPTIONS = CURRENCIES.map((c) => ({ value: c, label: c }));

export function BillingControls({
  currency,
  onCurrency,
  yearly,
  onYearly,
}: {
  currency: Currency;
  onCurrency: (c: Currency) => void;
  yearly: boolean;
  onYearly: (v: boolean) => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <SegmentedControl<Cycle>
        label="Billing cycle"
        options={CYCLES}
        value={yearly ? "yearly" : "monthly"}
        onChange={(cycle) => onYearly(cycle === "yearly")}
      />
      <SegmentedControl<Currency> label="Currency" options={CURRENCY_OPTIONS} value={currency} onChange={onCurrency} />
    </div>
  );
}
