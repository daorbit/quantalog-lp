import { IconCheck, IconLock } from "@tabler/icons-react";
import { CLIENT, INVOICE_NUMBER, ITEMS, SELLER, SHARE_URL, TOTAL, TOTALS } from "./invoice-data";

export function InvoiceCompact() {
  return (
    <div className="bm-window">
      <div className="bm-window-bar">
        <span className="bm-url">
          <IconLock className="h-3 w-3 shrink-0" />
          <span className="truncate">{SHARE_URL}</span>
        </span>
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[13px] text-fg-muted">{SELLER.name}</p>
            <p className="mt-0.5 text-[19px] font-semibold tracking-[-0.02em]">{INVOICE_NUMBER}</p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 text-[12.5px] font-semibold text-green">
            <IconCheck className="h-3.5 w-3.5" stroke={2.5} />
            Paid
          </span>
        </div>
        <p className="mt-1 truncate text-[13px] text-fg-faint">
          Billed to {CLIENT.company}
        </p>
        <ul className="mt-4 divide-y divide-border border-y border-border text-[13px]">
          {ITEMS.map((item) => (
            <li key={item.name} className="flex justify-between gap-3 py-2.5">
              <span className="min-w-0 truncate">{item.name}</span>
              <span className="shrink-0 tabular-nums">₹{item.amount}</span>
            </li>
          ))}
        </ul>
        <dl className="mt-3 space-y-1.5 text-[12.5px] text-fg-muted">
          {TOTALS.map((row) => (
            <div key={row.label} className="flex justify-between gap-3">
              <dt>{row.label}</dt>
              <dd className="tabular-nums">{row.value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-3 flex items-baseline justify-between border-t border-border pt-3">
          <span className="text-[13px] font-semibold">Total</span>
          <span className="text-[19px] font-semibold tabular-nums text-green">{TOTAL}</span>
        </div>
        <p className="mt-3 text-center text-[12px] text-fg-faint">Paid by UPI · GSTIN {SELLER.gstin}</p>
      </div>
    </div>
  );
}
