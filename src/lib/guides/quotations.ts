import type { Guide } from "./types";
import { invoicingSetupStep } from "./shared";

const PUBLISHED = "2026-12-11";

export const quotationGuides: Guide[] = [
  {
    slug: "how-to-make-a-quotation",
    category: "invoicing",
    name: "How to make a quotation",
    title: "How to make a quotation with GST that customers can accept online",
    headline: "A quotation that gets a yes, and becomes the invoice.",
    description:
      "Write a GST quotation with items, HSN and SAC codes, a valid-until date and payment terms, send it by email or link, and let the customer accept or decline it online.",
    answer:
      "A quotation is a price you offer before the work starts, with the items, tax, total, payment terms and the date the price is valid until. In Quantalog Invoicing, choose New quotation, add the customer and items with HSN or SAC codes and GST rates, set a valid-until date and payment terms, and send it by email or share link. The customer can accept or decline it on the page with their name and a note, and an accepted quotation becomes an invoice in one click. For a one-off quote, the free quotation generator makes a PDF without signup.",
    keywords: [
      "how to make a quotation",
      "quotation format",
      "GST quotation format",
      "quotation with GST",
      "online quotation maker",
      "quotation software",
      "quotation kaise banaye",
      "quotation kaise likhte hain",
      "कोटेशन कैसे बनाएं",
    ],
    published: PUBLISHED,
    promises: ["Accept online", "Valid-until date", "One click to invoice"],
    steps: [
      invoicingSetupStep,
      {
        title: "Write the quotation",
        body: "Choose New quotation, pick or add the customer, add items with HSN or SAC codes and GST rates, and set the valid-until date and payment terms. Add your own reference, such as a project name.",
      },
      {
        title: "Send and follow up",
        body: "Send it by email now or on a schedule, or share the link on WhatsApp. The link shows when it was opened, and the customer can accept or decline it there.",
      },
    ],
    sections: [
      {
        heading: "What a good quotation shows",
        paragraphs: [
          "Who it is from and to, with GSTINs where registered. Every item with its quantity, rate, HSN or SAC code and GST rate. The tax split as CGST and SGST or IGST, the total, the payment terms, and the date the price stands until.",
          "A sent quotation shows as Expired the day after its valid-until date, and the customer can no longer answer it from the link.",
        ],
      },
      {
        heading: "Free generator or Invoicing?",
        paragraphs: [
          "The free quotation generator makes one GST quotation in the browser and downloads it as a PDF, with no account. Invoicing keeps your numbering, saved customers and items, tracks opens and answers, shows your win rate and converts accepted quotations into invoices. Both are free.",
        ],
      },
    ],
    checklist: {
      eyebrow: "Every quotation can carry",
      title: "All the details a buyer asks for.",
      items: [
        "Your logo, business details and GSTIN",
        "Items with HSN or SAC codes and GST rates",
        "Discount before tax, shipping after it",
        "Valid-until date and payment terms",
        "A reference such as a project or PO",
        "Accept and decline buttons on the shared link",
      ],
    },
    faqs: [
      {
        q: "Is a quotation the same as an estimate?",
        a: "Yes. Quote, quotation and estimate all mean a price offered before the work, which the customer can accept or decline. It isn't a tax invoice and doesn't ask for payment.",
      },
      {
        q: "Can the customer accept the quotation online?",
        a: "Yes. On the share link, a Draft or Sent quotation can be accepted or declined with the customer's name and a note, and its status changes for you.",
      },
      {
        q: "Quotation kaise banaye?",
        a: "Quantalog Invoicing me New quotation dabaiye, customer aur items (HSN/SAC code aur GST rate ke saath) jodiye, valid until date aur payment terms daaliye, aur email ya link se bhejiye. Customer link par hi accept kar sakta hai, aur accept hone par ek click me invoice ban jaata hai.",
      },
      {
        q: "Can I make a quotation without signing up?",
        a: "Yes. The free quotation generator at /tools/quotation-generator makes a GST quotation PDF in your browser with no account.",
      },
    ],
    docs: { label: "Read the Invoicing docs", href: "/docs/quantalog-invoicing#what-is-a-quotation" },
    related: ["/invoicing", "/forms", "/analytics"],
  },
  {
    slug: "ai-invoice-from-photo-or-pdf",
    category: "invoicing",
    name: "AI invoice from a photo or PDF",
    title: "Create an invoice from a sentence, a photo or a PDF with AI",
    headline: "Describe the invoice. Orbit fills it in.",
    description:
      "Draft invoices and quotations from one sentence, a photo of a purchase order or a PDF, edit them by asking, and get HSN and SAC suggestions, while the totals stay exact.",
    answer:
      "Quantalog's Orbit drafts invoices and quotations with AI. Type a sentence such as \"Invoice Acme for 3 days of consulting at 8,000 a day, 18% GST, due in 15 days\", or attach a photo or a PDF up to 3 MB of a purchase order, quote or old invoice, and Orbit fills in the client, items, tax and due date beside a live preview. Edit by asking, such as \"give 10% off\", and ask it to suggest HSN or SAC codes and GST rates. Orbit never sends anything and never calculates totals; those come from the same calculator as the editor.",
    keywords: [
      "AI invoice generator",
      "create invoice from photo",
      "convert PDF to invoice",
      "purchase order to invoice",
      "AI quotation maker",
      "HSN code finder AI",
    ],
    published: PUBLISHED,
    promises: ["From a sentence, photo or PDF", "Edit by asking", "Totals never guessed"],
    steps: [
      invoicingSetupStep,
      {
        title: "Press Draft with Orbit",
        body: "On the Invoices or Quotations page, press Draft with Orbit. Type what the invoice is for, or attach a photo or PDF with the paperclip or by dragging it in.",
      },
      {
        title: "Check, then use it",
        body: "Orbit fills in the preview and matches your saved customers and items. Nothing reaches the document until you press Use this invoice or Apply changes.",
      },
    ],
    sections: [
      {
        heading: "What you can ask",
        paragraphs: [
          "Draft from a sentence, with amounts, tax and due date in plain words. Read a purchase order, quote or old invoice from a photo or PDF. Edit by asking: add a line, change the due date, apply a discount, or write payment terms for a 50% advance. Undo steps back one change at a time.",
          "Check GST and HSN codes: Orbit suggests an HSN or SAC code and a GST rate for each item, then lists anything still missing, such as a place of supply or a client GSTIN. Check the suggestions before you send.",
        ],
      },
      {
        heading: "What Orbit doesn't do",
        paragraphs: [
          "It never sends a document and never works out the tax, discount or amount due; the editor's calculator does. A scanned PDF has no text to read, so attach a photo of it instead. Each answer uses one of the workspace's AI questions, the same allowance as Orbit chat.",
        ],
      },
    ],
    checklist: {
      eyebrow: "Try asking",
      title: "Things Orbit handles.",
      items: [
        "Invoice Acme for 3 days of consulting at 8,000 a day, 18% GST",
        "Make a quotation from this purchase order photo",
        "Give 10% off and make it due on the 30th",
        "Add 2 hours of support at 1,500",
        "Write payment terms for a 50% advance",
        "Suggest HSN and SAC codes for these items",
      ],
    },
    faqs: [
      {
        q: "Can AI make an invoice from a PDF?",
        a: "Yes, from a PDF with text up to 3 MB, or from a photo. Orbit reads the client and every line item. For a scanned PDF, attach a photo of it instead.",
      },
      {
        q: "Will the AI get my totals wrong?",
        a: "It doesn't calculate them. Tax, discount and the amount due come from the same calculator as the rest of the editor.",
      },
      {
        q: "Does it cost extra?",
        a: "Invoicing is free. Each Orbit answer uses one of the workspace's AI questions, which every plan includes.",
      },
    ],
    docs: { label: "Orbit in Invoicing", href: "/docs/quantalog-invoicing#orbit" },
    related: ["/invoicing", "/orbit-ai", "/forms"],
  },
];
