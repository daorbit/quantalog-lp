import type { Guide } from "./types";

const PUBLISHED = "2026-12-11";

export const growthGuides: Guide[] = [
  {
    slug: "payment-form-with-upi",
    category: "growth",
    name: "Payment form with UPI",
    title: "How to make a registration form with UPI payment",
    headline: "A registration form that takes UPI payments.",
    description:
      "Build a registration or booking form that collects UPI, card and netbanking payments through your own Razorpay, Cashfree or PayU account. Money goes straight to you.",
    answer:
      "To take UPI payments in a form, add a payment field and connect your own payment gateway. In Quantalog you connect Razorpay, Cashfree or PayU once per workspace, add a payment field with a fixed amount, an amount that follows an earlier answer, or one the respondent chooses, and publish. The gateway's checkout shows the methods your account has enabled, which in India usually includes UPI. A response is recorded only once the gateway confirms the payment, and the money goes to your account, not through Quantalog.",
    keywords: [
      "registration form with UPI payment",
      "payment form with UPI",
      "Google Forms with payment option",
      "form builder with Razorpay payment",
      "online form with payment India",
      "event registration form with payment",
      "google form me payment kaise le",
      "upi payment form kaise banaye",
      "गूगल फॉर्म में पेमेंट कैसे लें",
    ],
    published: PUBLISHED,
    // promises: ["Your own gateway, no cut", "Paid only when confirmed", "Automatic paid invoice"],
    promises: ["Your own gateway, no cut", "Paid only when confirmed", "Synced to Google Sheets"],
    steps: [
      {
        title: "Connect your gateway",
        body: "In Quantalog's Apps page, connect your Razorpay, Cashfree or PayU account once. Every paid form in the workspace charges through those keys.",
      },
      {
        title: "Add a payment field",
        body: "Build the form in Lead capture, or ask Orbit to draft it from a sentence, then add a payment field: a fixed fee, a price that follows an earlier answer, or an amount the respondent enters.",
      },
      {
        title: "Publish and share",
        body: "Embed the form on your site or share its link on WhatsApp and social. Respondents pay by UPI or any method your gateway offers, and you see every paid response as it arrives.",
      },
    ],
    sections: [
      {
        heading: "Why Google Forms can't do this",
        paragraphs: [
          "Google Forms has no payment field. The usual workaround is a UPI ID in the description and a screenshot upload, which leaves you matching screenshots to bank statements by hand and chasing people who never paid.",
          "With a real payment field, the form doesn't record the response until the gateway confirms the money arrived, so every entry in your list is a paid one.",
        ],
      },
      {
        heading: "What happens after someone pays",
        paragraphs: [
          // "The response lands in your entries with its payment status, and can go on to Google Sheets, your CRM, Slack, email or WhatsApp alerts. Turn on paid invoices and Quantalog Invoicing creates a GST-ready invoice for each payment on its own.",
          "The response lands in your entries with its payment status, and can go on to Google Sheets, your CRM, Slack, email or WhatsApp alerts.",
          "If someone abandons the checkout, nothing is charged and no response is recorded. Their answers stay on screen so they can try again without retyping.",
        ],
      },
    ],
    checklist: {
      eyebrow: "Good fits",
      title: "Forms that should collect the fee.",
      items: [
        "Event and workshop registrations",
        "Course and coaching enrolments",
        "Paid consultations booked into Google Calendar",
        "Membership and renewal fees",
        "Deposits and advance bookings",
        "Donations with a suggested amount",
      ],
    },
    faqs: [
      {
        q: "Does Quantalog take a cut of payments?",
        a: "No. Payments go through your own Razorpay, Cashfree or PayU account straight to you. Only the gateway's usual fees apply, and they are between you and the gateway.",
      },
      {
        q: "Can the amount change with the answers?",
        a: "Yes. A payment field can charge a fixed amount, a price that follows an earlier answer such as a ticket type, or an amount the respondent enters, such as a donation.",
      },
      {
        q: "What if the payment fails or is abandoned?",
        a: "Nothing is charged and no response is recorded. The response is confirmed only when the gateway reports the money arrived, not when the browser says so.",
      },
      {
        q: "Google form me payment kaise le?",
        a: "Google Forms me payment field nahi hota. Quantalog me apna Razorpay, Cashfree ya PayU account ek baar connect kijiye, form me payment field jodiye aur link share kijiye. Log UPI se pay karte hain aur paise seedhe aapke account me aate hain.",
      },
      // {
      //   q: "Can I get an invoice for each payment?",
      //   a: "Yes. Turn on paid invoices on the payment field and, with the Invoicing app on, each paid response gets a GST-ready invoice in Quantalog Invoicing.",
      // },
    ],
    docs: { label: "Read the forms docs", href: "/docs/lead-capture" },
    // related: ["/forms", "/invoicing", "/analytics"],
    related: ["/forms", "/orbit-ai", "/analytics"],
  },
];
