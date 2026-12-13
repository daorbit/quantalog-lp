import Link from "next/link";
import { IconArrowRight, IconChartBar, IconFileText, IconQrcode, IconReceipt } from "@tabler/icons-react";
import { site } from "@/lib/site";
import { Button, SectionHeading } from "../ui";
import { InvoiceShowcase } from "../invoice-showcase/invoice-showcase";
import { InvoiceCompact } from "../invoice-showcase/invoice-compact";
import { SpecList } from "../spec-list";

const FEATURES = [
  { icon: IconFileText, title: "Quote to invoice", body: "An accepted quotation becomes an invoice in one click." },
  { icon: IconReceipt, title: "GST-ready", body: "HSN and SAC codes, CGST and SGST or IGST, worked out per line." },
  { icon: IconQrcode, title: "UPI QR on every bill", body: "Rupee invoices carry a scan-to-pay code for the amount due." },
  { icon: IconChartBar, title: "Know who owes you", body: "Receivables by how late they are, and a GSTR-1 style export." },
];

export function Invoicing() {
  return (
    <section id="invoicing" className="section-y">
      <div className="mx-auto max-w-360 px-4 sm:px-6">
        <SectionHeading
          eyebrow="Invoicing"
          title="Turn the lead into a paid invoice."
          body="Send a quotation to the people your forms bring in. They accept it on a link, it becomes an invoice in one click, and they pay by UPI."
          centered
        />
        <div className="mt-8 flex justify-center gap-2 sm:gap-3">
          <Button
            href={`${site.app}/signup`}
            size="lg"
            className="max-sm:px-4"
            track="cta_start_free"
            trackProps={{ location: "invoicing" }}
          >
            Send an invoice
            <IconArrowRight className="h-4 w-4" />
          </Button>
          <Button href="/invoicing" variant="secondary" size="lg" className="max-sm:px-4">
            How it works
          </Button>
        </div>

        <div className="mx-auto mt-10 max-w-md md:hidden">
          <InvoiceCompact />
        </div>
        <div className="mt-20 hidden md:block">
          <InvoiceShowcase />
        </div>

        <SpecList items={FEATURES} />

        <p className="mx-auto mt-10 max-w-2xl text-pretty text-center text-[13px] leading-relaxed text-fg-faint">
          Invoicing is a free Quantalog app in every workspace. The money goes straight to your bank or UPI
          account; {site.name} never handles it.{" "}
          <Link href="/docs/quantalog-invoicing" className="underline underline-offset-2 hover:text-fg">
            Read the invoicing docs
          </Link>
        </p>
      </div>
    </section>
  );
}
