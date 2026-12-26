import type { Guide } from "./types";

const PUBLISHED = "2026-12-11";

const NOT_SUPPORTED =
  "E-invoicing (IRN and QR from the GST portal), e-way bills and filing returns are not supported yet. Businesses that must e-invoice still need the portal for those B2B invoices.";

export const invoicingGuides: Guide[] = [
  {
    slug: "gst-billing-software-for-small-business",
    category: "invoicing",
    name: "GST billing software",
    title: "Free online GST invoice and billing software for India",
    headline: "GST bills that are right the first time.",
    description:
      "Free GST invoice and billing software for small businesses: CGST, SGST and IGST worked out, HSN codes, UPI QR, quotations and a GSTR-1-ready export.",
    answer:
      "Quantalog Invoicing is free online GST invoice and billing software for small businesses in India. Save your GSTIN once and every invoice is titled Tax invoice, carries an HSN or SAC code and GST rate on each line, works out the place of supply from the customer's GSTIN or state, and splits tax into CGST and SGST within your state or IGST across states. Rupee invoices get a UPI QR code for the amount due, and the Reports tab exports a GST summary laid out like GSTR-1.",
    keywords: [
      "GST billing software",
      "free GST billing software",
      "GST billing software for small business",
      "online GST billing software",
      "free GST invoice software",
      "free online GST invoice software",
      "free GST software",
      "GST quotation software",
      "GST invoice software India",
      "billing software with UPI QR",
      "GSTR-1 export",
      "gst bill kaise banaye online",
      "billing software for small business hindi",
      "जीएसटी बिल कैसे बनाएं",
      "बिलिंग सॉफ्टवेयर",
    ],
    published: PUBLISHED,
    promises: ["Free in every workspace", "CGST, SGST and IGST worked out", "UPI QR on every rupee invoice"],
    steps: [
      {
        title: "Turn on Invoicing",
        body: "In a Quantalog workspace, open Apps and turn on Invoicing. It is free and off until you turn it on.",
      },
      {
        title: "Add your business details",
        body: "Enter your business name, address, GSTIN, logo, currency, number prefixes, payment terms and UPI ID once. Quantalog checks the GSTIN format and refuses a number that can't be valid.",
      },
      {
        title: "Create and send the invoice",
        body: "Pick or add the customer, add items with HSN or SAC codes and GST rates, and send it by email or share link, or download an A4 PDF.",
      },
    ],
    sections: [
      {
        heading: "What every GST invoice gets",
        paragraphs: [
          "Once your GSTIN is saved: the heading Tax invoice, your GSTIN and your customer's when they are registered, an HSN or SAC code, unit and GST rate on every line, the place of supply, and tax split into CGST and SGST or IGST. Reverse charge and exports under a Letter of Undertaking are covered too.",
          "Not registered for GST? Leave the GSTIN empty and the same editor makes a plain invoice with a simple tax line.",
        ],
      },
      {
        heading: "Getting paid, and keeping count",
        paragraphs: [
          "Add a UPI ID and every rupee invoice shows a QR code for the amount due, which the customer can pay from any UPI app. Share links show how many times the invoice was opened and when.",
          "Customers and items are saved, numbering keeps count, and each customer has a statement of what they still owe. Orbit can draft an invoice from a sentence, a photo or a PDF, and suggest HSN and SAC codes for you to check.",
        ],
      },
      {
        heading: "What it doesn't do yet",
        paragraphs: [NOT_SUPPORTED, "Check the GSTR-1 export with your accountant before you file."],
      },
    ],
    checklist: {
      eyebrow: "Included",
      title: "Everything a small GST business uses.",
      items: [
        "Quotations that become invoices in one click",
        "HSN and SAC codes with GST rates per item",
        "CGST and SGST or IGST from the place of supply",
        "UPI QR code for the amount due",
        "Saved customers, items and statements",
        "GST summary and a GSTR-1-style export",
      ],
    },
    faqs: [
      {
        q: "Is Quantalog's GST billing software free?",
        a: "Yes. Invoicing is free in every Quantalog workspace, on every plan. Orbit drafting uses the workspace's AI question allowance.",
      },
      {
        q: "Can it make GST quotations too?",
        a: "Yes. Quotations are part of Invoicing, and an accepted quotation becomes an invoice in one click. For a single quotation or invoice without an account, use the free generators on this site.",
      },
      {
        q: "Does it split GST into CGST, SGST and IGST?",
        a: "Yes. The place of supply comes from the customer's GSTIN or state. Within your state the tax is split into CGST and SGST; to another state it is charged as IGST.",
      },
      {
        q: "Can it make e-invoices with an IRN?",
        a: NOT_SUPPORTED,
      },
      {
        q: "Gst bill kaise banaye online?",
        a: "Quantalog me Invoicing app on kijiye, apna GSTIN aur business details ek baar bhariye, phir New invoice se customer aur items (HSN/SAC code aur GST rate ke saath) jodiye. CGST, SGST ya IGST apne aap lag jaata hai, aur invoice ko PDF, email ya link se bhej sakte hain.",
      },
      {
        q: "Can I bill in other currencies?",
        a: "Yes. Choose a default currency and change it on a single document for a client abroad. Reports convert every invoice into the currency you pick to view.",
      },
    ],
    docs: { label: "Read the Invoicing docs", href: "/docs/quantalog-invoicing" },
    related: ["/invoicing", "/forms", "/analytics"],
  },
  {
    slug: "convert-quotation-to-invoice",
    category: "invoicing",
    name: "Quotation to invoice",
    title: "How to convert a quotation into an invoice in one click",
    headline: "From yes to invoice, without retyping.",
    description:
      "Send a quotation your customer can accept online, then turn it into a GST invoice in one click with the same customer, items, tax and terms.",
    answer:
      "In Quantalog Invoicing, open the menu on a quotation and choose Convert to invoice. The new invoice copies the quotation's customer, items, currency, tax, discount and shipping, and takes the quotation's payment terms as its terms. The quotation is marked Accepted and the invoice opens for you to check before sending. Customers can also accept or decline a quotation themselves from its share link.",
    keywords: [
      "convert quotation to invoice",
      "quotation to invoice",
      "estimate to invoice",
      "quote to invoice software",
      "online quotation acceptance",
      "quotation se invoice kaise banaye",
      "कोटेशन से इनवॉइस",
    ],
    published: PUBLISHED,
    promises: ["One click", "Customer accepts online", "Win rate tracked"],
    steps: [
      {
        title: "Send the quotation",
        body: "Create a quotation with a valid-until date and send it by email or share link. The link shows how many times it was opened.",
      },
      {
        title: "Let the customer answer",
        body: "From the link, the customer can accept or decline with their name and a note, and the status changes for you. A sent quotation shows as Expired the day after its valid-until date.",
      },
      {
        title: "Convert to invoice",
        body: "Open the quotation's menu and choose Convert to invoice. Check the new invoice and send it.",
      },
    ],
    sections: [
      {
        heading: "What carries over",
        paragraphs: [
          "The customer, every item, the currency, tax, discount and shipping, and the payment terms. The quotation is marked Accepted, and it converts only once, so the same quote can't be billed twice.",
        ],
      },
      {
        heading: "Seeing which quotes win",
        paragraphs: [
          "The Quotations page shows how many quotations are still open, a bar of accepted, open and declined quotations, and your win rate: accepted out of every quotation that got an answer.",
          "If the quote started from a form on your site, the whole path is in one workspace: the visit, the lead, the quotation and the paid invoice.",
        ],
      },
    ],
    checklist: {
      eyebrow: "Quotation statuses",
      title: "Always know where a quote stands.",
      items: [
        "Draft, while you are still preparing it",
        "Sent, waiting for the customer's answer",
        "Accepted, by the customer from the link or by converting it",
        "Rejected, when the customer says no",
        "Expired, the day after the valid-until date",
        "Open quotations and your win rate on the Quotations page",
      ],
    },
    faqs: [
      {
        q: "Can the customer accept a quotation online?",
        a: "Yes. The share link lets them accept or decline a Draft or Sent quotation with their name and a note, and the status updates for you.",
      },
      {
        q: "Can I convert the same quotation twice?",
        a: "No. A quotation converts once, so it can't turn into two invoices by mistake.",
      },
      {
        q: "Quotation se invoice kaise banaye?",
        a: "Quotation ke ⋯ menu me Convert to invoice chuniye. Customer, items, GST, discount aur terms sab naye invoice me aa jaate hain, aur quotation Accepted ho jaata hai.",
      },
      {
        q: "Is there a free quotation maker without signup?",
        a: "Yes. The free quotation generator makes a GST quotation in the browser and downloads it as a PDF, with no account. Invoicing adds saved customers, numbering and conversion.",
      },
    ],
    docs: { label: "Read the Invoicing docs", href: "/docs/quantalog-invoicing#convert" },
    related: ["/invoicing", "/forms", "/reports"],
  },
];
