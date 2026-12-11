import type { Guide } from "./types";
import { invoicingSetupStep } from "./shared";

const PUBLISHED = "2026-12-11";

export const invoicingPaymentGuides: Guide[] = [
  {
    slug: "invoice-with-upi-qr-code",
    category: "invoicing",
    name: "Invoice with UPI QR code",
    title: "How to add a UPI QR code to your invoices",
    headline: "Invoices your customers can pay by scanning.",
    description:
      "Put a scan-to-pay UPI QR code for the exact amount due on every rupee invoice, with the invoice number as the payment note, on the PDF and on the shared link.",
    answer:
      "Add your business UPI ID in Quantalog Invoicing's payment details and every invoice in Indian rupees gets a scan-to-pay QR code for the amount due. The QR carries the invoice number as the payment note, so payments are easy to match, and it appears on the PDF and on the invoice's share link, where the customer can pay from any UPI app. Bank name, account number and IFSC print in the same Payment details box.",
    keywords: [
      "invoice with UPI QR code",
      "UPI QR code on invoice",
      "invoice generator with UPI",
      "scan to pay invoice",
      "billing software with UPI QR",
      "invoice par UPI QR code kaise lagaye",
      "यूपीआई क्यूआर कोड इनवॉइस",
    ],
    published: PUBLISHED,
    promises: ["Exact amount due", "Invoice number as note", "On PDF and link"],
    steps: [
      invoicingSetupStep,
      {
        title: "Add your UPI ID",
        body: "In your business details, under Payment details, enter your business UPI address, such as acme@okhdfcbank. Add bank name, account name, account number and IFSC too if you want them printed.",
      },
      {
        title: "Send the invoice",
        body: "Every new rupee invoice shows the QR for the amount due. Share it by email, link, WhatsApp or Telegram, or download a QR for the link to show at the counter.",
      },
    ],
    sections: [
      {
        heading: "Why a QR for the exact amount",
        paragraphs: [
          "A plain UPI ID makes the customer type the amount and leaves you guessing which invoice a payment was for. The QR fills in both: the amount due, and the invoice number as the note.",
          "If part of the invoice is already paid, enter it under Already paid and the invoice shows a balance due, which is what the QR asks for.",
        ],
      },
      {
        heading: "Things to know",
        paragraphs: [
          "Payment details are copied onto each invoice when it is created, so if you change bank accounts, invoices already sent keep the old details. The QR is added to invoices, not quotations, and only to invoices in Indian rupees.",
        ],
      },
    ],
    checklist: {
      eyebrow: "Payment details",
      title: "Everything a customer needs to pay.",
      items: [
        "UPI ID with a scan-to-pay QR code",
        "Bank name and account name",
        "Account number and IFSC for NEFT, RTGS and IMPS",
        "Balance due after any advance",
        "Pay from the shared link, not just the PDF",
        "A link QR code for printouts and counters",
      ],
    },
    faqs: [
      {
        q: "Is the UPI QR code free?",
        a: "Yes. Invoicing is free in every Quantalog workspace, and the QR is added to every rupee invoice once your UPI ID is saved.",
      },
      {
        q: "Does Quantalog receive the money?",
        a: "No. The QR pays your own UPI ID directly. Mark the invoice paid when the money arrives.",
      },
      {
        q: "Invoice par UPI QR code kaise lagaye?",
        a: "Quantalog Invoicing me business details ke Payment details me apna UPI ID daaliye. Uske baad har rupee invoice par baaki amount ka scan-to-pay QR code apne aap aa jaata hai, jisme invoice number note ke roop me hota hai.",
      },
      {
        q: "Can a customer pay a quotation by QR?",
        a: "No. The QR appears on invoices only. Convert an accepted quotation into an invoice and it gets the QR.",
      },
    ],
    docs: { label: "Payment details in the docs", href: "/docs/quantalog-invoicing#payment-details" },
    related: ["/invoicing", "/forms", "/reports"],
  },
  {
    slug: "gstr-1-export",
    category: "invoicing",
    name: "GSTR-1 export",
    title: "How to get a GSTR-1-ready GST report from your invoices",
    headline: "Your GST summary, ready for GSTR-1.",
    description:
      "See taxable value, IGST, CGST and SGST by rate, B2B against B2C and every invoice's place of supply, then export it in the order GSTR-1 asks for.",
    answer:
      "Quantalog Invoicing's Reports tab has a GST report for GST-registered businesses: taxable value, IGST, CGST and SGST by rate, B2B against B2C, and every invoice with its place of supply. Pick a period such as this quarter or the last financial year, and Export for GSTR-1 downloads it in the order the return asks for. Drafts and cancelled invoices are left out. Check the export with your accountant before you file; Quantalog doesn't file returns.",
    keywords: [
      "GSTR-1 export",
      "GST report from invoices",
      "GSTR-1 format Excel",
      "B2B B2C GST summary",
      "GST billing software with reports",
      "gstr 1 kaise bhare",
    ],
    published: PUBLISHED,
    promises: ["By rate and by invoice", "B2B and B2C split", "Financial-year periods"],
    steps: [
      invoicingSetupStep,
      {
        title: "Open Reports, then GST",
        body: "Pick the period at the top: this month, last month, this quarter, this or last financial year (April to March), the last 12 months, or a custom range.",
      },
      {
        title: "Export for GSTR-1",
        body: "Download the export and hand it to your accountant or use it to fill the return. Every other report table has its own Export CSV.",
      },
    ],
    sections: [
      {
        heading: "What the GST report includes",
        paragraphs: [
          "Taxable value and the IGST, CGST and SGST collected at each rate, split between registered customers (B2B) and everyone else (B2C), with every invoice listed alongside its place of supply.",
          "Drafts and cancelled invoices are left out, and documents in other currencies are left out of the totals.",
        ],
      },
      {
        heading: "The rest of the Reports tab",
        paragraphs: [
          "Overview shows invoiced, collected, outstanding and overdue with a month-by-month chart. Receivables shows who owes you, by how long it is past due. Sales breaks invoicing down by customer or item, and Payments shows how long each invoice took to pay.",
        ],
      },
    ],
    checklist: {
      eyebrow: "Not supported yet",
      title: "What to do elsewhere.",
      items: [
        "Filing returns on the GST portal",
        "E-invoicing with an IRN for businesses that must",
        "E-way bills for goods in transit",
        "Reconciliation against GSTR-2B",
        "A final check of the export by your accountant",
        "Invoices in other currencies, which are left out of totals",
      ],
    },
    faqs: [
      {
        q: "Can Quantalog file my GSTR-1?",
        a: "No. It prepares the data in the order the return asks for; filing still happens on the GST portal or through your accountant.",
      },
      {
        q: "Are cancelled invoices included?",
        a: "No. Drafts and cancelled invoices are left out of every report.",
      },
      {
        q: "Can I pick a financial year?",
        a: "Yes. Periods include this and last financial year (April to March), this quarter, the last 12 months and a custom range.",
      },
    ],
    docs: { label: "Invoicing reports in the docs", href: "/docs/quantalog-invoicing#reports" },
    related: ["/invoicing", "/reports", "/analytics"],
  },
  {
    slug: "export-invoice-under-lut",
    category: "invoicing",
    name: "Export invoice under LUT",
    title: "How to make an export invoice without GST under LUT",
    headline: "Invoices for clients abroad, in their currency.",
    description:
      "Bill foreign clients in their currency with a zero-rated export invoice under a Letter of Undertaking, so no GST is charged and the invoice says so.",
    answer:
      "For a zero-rated export of services or goods under a Letter of Undertaking (LUT), turn on Export under LUT on the invoice in Quantalog Invoicing. No GST is charged and the invoice says so. Change the document's currency to bill the client in theirs, such as USD; your default currency stays the same for other documents.",
    keywords: [
      "export invoice under LUT",
      "export invoice without GST",
      "zero rated invoice",
      "invoice for foreign client India",
      "invoice in USD from India",
      "LUT invoice format",
    ],
    published: PUBLISHED,
    promises: ["Zero-rated under LUT", "Any document currency", "Same numbering"],
    steps: [
      invoicingSetupStep,
      {
        title: "Set the client and currency",
        body: "Create the invoice for the foreign client and change the document's Currency, for example to USD. It starts as your default and changes only for this document.",
      },
      {
        title: "Turn on Export under LUT",
        body: "Under tax and discounts, turn on Export under LUT. No GST is charged and the invoice says so.",
      },
    ],
    sections: [
      {
        heading: "Before you invoice",
        paragraphs: [
          "An LUT is filed each financial year on the GST portal and lets you export without paying IGST up front. Without one, exports are invoiced with IGST and refunded later; ask your accountant which applies to you.",
        ],
      },
      {
        heading: "Getting paid",
        paragraphs: [
          "Your bank details print on every invoice. The UPI QR code appears only on invoices in Indian rupees, so foreign clients pay by bank transfer or the method you agree.",
        ],
      },
    ],
    checklist: {
      eyebrow: "Also on every invoice",
      title: "Options you might need.",
      items: [
        "Export under LUT, with no GST charged",
        "Reverse charge, when the buyer pays the GST",
        "Prices that include tax, worked out backwards",
        "Discount before tax and shipping after it",
        "Advance received and balance due",
        "Round off for rupee documents",
      ],
    },
    faqs: [
      {
        q: "Can I invoice in US dollars?",
        a: "Yes. Change the currency on the document. Your default currency stays the same for other documents.",
      },
      {
        q: "Does the invoice mention the LUT?",
        a: "Yes. With Export under LUT on, no GST is charged and the invoice says so.",
      },
      {
        q: "Do export invoices appear in my reports?",
        a: "The Reports tab totals in your default currency and leaves documents in other currencies out. The Invoices page panel can switch currency and convert every invoice into the one you pick.",
      },
    ],
    docs: { label: "Tax options in the docs", href: "/docs/quantalog-invoicing#pricing" },
    related: ["/invoicing", "/reports", "/analytics"],
  },
];
