import { BUILD_DATE } from "@/lib/build-date";
import type { Metadata } from "next";
import { IconCode, IconCreditCard, IconEye, IconGitBranch, IconLayoutGrid, IconLink, IconPalette, IconShieldCheck, IconTable, IconTrendingDown, IconUserPlus, IconSitemap } from "@tabler/icons-react";
import { FeatureHero } from "@/components/feature-hero";
import { OrbitStrip } from "@/components/orbit-strip";
import { BigStats } from "@/components/big-stats";
import { SplitStory } from "@/components/split-story";
import { Cta } from "@/components/sections/cta";
import { FieldVisual } from "@/components/explore/visuals/field-visual";
import { FormBuilderPreview } from "@/components/form-builder-preview";
import { BuildFlowShowcase } from "@/components/build-flow-showcase";
import { ProductSection } from "@/components/product/product-section";
import { ProductFeatureGrid } from "@/components/product/product-feature-grid";
import { ProductChecklist } from "@/components/product/product-checklist";
import { ProductFaq } from "@/components/product/product-faq";
import { RelatedProducts } from "@/components/product/related-products";
import { ProductComparisons } from "@/components/product/product-comparisons";
import { FormDropoffPreview } from "@/components/product/form-dropoff-preview";
import { FormIntegrations } from "@/components/product/form-integrations";
import { JsonLd } from "@/components/json-ld";
import { graph, breadcrumbs, service, article, ORG_ID, SITE_ID } from "@/lib/schema";
import { pageTitle } from "@/lib/page-title";
import { site } from "@/lib/site";
import { seoKeywords } from "@/lib/seo-keywords";
import { formatDate } from "@/lib/blog";
import { pageAlternates } from "@/lib/alternates";

const PUBLISHED = "2025-11-01";
const MODIFIED = BUILD_DATE;

const TITLE = "Form builder with Razorpay payments and bookings";

const META_DESCRIPTION =
  "Build forms that take Razorpay, Cashfree or PayU payments, book Google Meet calls and sync to Google Sheets, then see which field people drop off at.";

const DESCRIPTION =
  "A drag-and-drop form builder with the analytics already attached. Build multi-step forms with conditional logic, take payments through your own Razorpay, Cashfree or PayU account, embed them anywhere, and see which field people abandon.";

const HERO_LEAD =
  "Build a multi-step form, take the payment through your own Razorpay, Cashfree or PayU account, book the call into Google Calendar and send every answer to Google Sheets. Then see the exact question where people gave up.";

const capabilities = [
  {
    icon: IconLayoutGrid,
    title: "Forty-odd field types, dragged into place",
    body: "Names, addresses, phones and emails with their own validation. Ratings, sliders, file uploads, date and time pickers, consent boxes, signature pads and generated identifiers. Multi-column layouts put a first and last name side by side.",
  },
  {
    icon: IconCreditCard,
    title: "Take payments, into your own account",
    body: "A payment field turns a form into a checkout: registration fees, deposits, paid applications, donations. Charge a fixed amount, a price that follows an earlier answer, or whatever the respondent chooses to pay. Money moves through your own Razorpay, Cashfree or PayU account straight to you, and a response is recorded only once the payment clears.",
  },
  {
    icon: IconUserPlus,
    title: "Every response, straight into your CRM",
    body: "Connect Zoho CRM, HubSpot, Pipedrive or Freshsales once in Apps, and each new response is added as a lead or contact in every CRM you turn on, with the answers attached, without a Zapier step in between.",
  },
  {
    icon: IconGitBranch,
    title: "Conditional logic",
    body: "Show a field only when an earlier answer calls for it. A support form that asks for an order number only from people who picked \"problem with an order\" stays short for everyone else.",
  },
  {
    icon: IconSitemap,
    title: "Multi-step, with a progress bar",
    body: "Split a long form into pages that validate as people move on. The progress bar shows how much is left, so twelve questions feel like three short pages.",
  },
  {
    icon: IconPalette,
    title: "Themed to look like your site",
    body: "Set colours, backgrounds, fonts, button size and label placement for each form, so an embedded form looks like part of your page.",
  },
  {
    icon: IconCode,
    title: "Embed anywhere, or share a link",
    body: "One iframe snippet drops the form into any page on any stack. Or send the hosted link, which works on its own without a website.",
  },
  {
    icon: IconTable,
    title: "Entries as a board or a spreadsheet",
    body: "Responses land in a kanban board you can move through review stages, export as CSV, or open individually and save as PDF for the person who needs a copy.",
  },
  {
    icon: IconShieldCheck,
    title: "Spam handled without a CAPTCHA",
    body: "A hidden honeypot field catches bots, and per-IP rate limiting slows floods. Both are on by default, so real people never solve a puzzle to send you a message.",
  },
];

const whyMeasured = [
  {
    icon: IconEye,
    title: "Views and submissions",
    body: "Every form load is recorded, so your completion rate is real. Forty submissions is great if 60 people saw the form, and a problem if 6,000 did.",
  },
  {
    icon: IconTrendingDown,
    title: "Where people stop",
    body: "Per-field drop-off shows the question where people stop. Phone numbers, salary ranges and ID numbers are common places to look first.",
  },
  {
    icon: IconLink,
    title: "Where they came from",
    body: "Every submission records the page it came from, so you can see which landing page, campaign or blog post brings in responses.",
  },
];

const stats = [
  { value: "40+", label: "Field types" },
  { value: "3", label: "Payment gateways" },
  { value: "0", unit: "%", label: "Commission on payments" },
  { value: "0", label: "CAPTCHAs shown" },
] as const;

const included = [
  "Per-form views, submissions and completion rate",
  "Per-field drop-off, so you can see which question loses people",
  "Source URL on every submission",
  "Payments through your own Razorpay, Cashfree or PayU account: a fixed price, a price set by an answer, or an amount the respondent picks",
  "Notification email through Brevo, Resend or your own SMTP server, plus submission webhooks",
  "New responses sent to Zoho CRM, HubSpot, Pipedrive or Freshsales as leads",
  "Conditional logic that shows or hides a field based on an earlier answer",
  "Multi-step forms with per-step validation and a progress indicator",
  "Honeypot spam trap and per-IP rate limiting on every public form",
  "CSV export of all entries, PDF export of any single submission",
  "Kanban review board for moving entries through stages",
  "Theming for colours, fonts, backgrounds, layout and buttons",
  "Embed by iframe, or share the hosted link",
];

const faqs = [
  {
    q: "How is this different from Google Forms or Typeform?",
    a: "Mostly the analytics. Google Forms and Typeform tell you how many people submitted. Quantalog also records how many opened the form, the field where each person stopped, and the page they came from, next to the rest of your site traffic.",
  },
  {
    q: "Do forms need a cookie consent banner?",
    a: "Not for measuring the form. Forms use the same cookieless model as the rest of Quantalog, so nothing is stored in the visitor's browser to count a view or a submission. The answers people type are stored, since that is the point of the form, and collecting IP addresses is off by default and set per form.",
  },
  {
    q: "Can I embed a form on a site that Quantalog does not track?",
    a: "Yes. The embed is a plain iframe that works on any site, tracked or not. The form records its own views and submissions, so it doesn't need the page around it to run the tracker.",
  },
  {
    q: "What stops spam submissions?",
    a: "Two things, both on by default. A honeypot field that people never see catches bots, and per-IP rate limiting stops floods of submissions. Real respondents never see a CAPTCHA.",
  },
  {
    q: "How do payments work, and do you take a cut?",
    a: "You connect your own Razorpay, Cashfree or PayU account once per workspace, and every paid form charges through it. The money goes straight to you and never passes through Quantalog. We take no commission, and the gateway charges its usual fees.",
  },
  {
    q: "Can people book a meeting through a form?",
    a: "Yes. Add a booking field, set your weekly hours, buffers, notice and seats, and connect Google Calendar once in Apps. Respondents pick a free slot, the seat is reserved so two people cannot take the same one, and the event lands in your calendar with a Google Meet link.",
  },
  {
    q: "Can responses go straight into Google Sheets?",
    a: "Yes. Connect a Google account in Apps and each form gets its own spreadsheet on its first response. Every completed response after that is added as a new row, with the columns kept in the form's order.",
  },
  {
    q: "Which CRMs can form responses go to?",
    a: "Zoho CRM, HubSpot, Pipedrive and Freshsales. Connect each one once in Apps, use the Test button to check the keys, and every new response is sent to all the CRMs you have turned on: as a lead in Zoho, a contact with the answers in a note in HubSpot and Freshsales, and a person plus a lead in Pipedrive.",
  },
  {
    q: "What happens if someone abandons the payment?",
    a: "Nothing is charged and no response is recorded. Their answers stay on screen so they can try again without retyping, and the unpaid attempt is cleared automatically. A response is confirmed only when the payment gateway reports that the money arrived.",
  },
  {
    q: "Can respondents upload files?",
    a: "Yes. File, image and media upload fields attach the uploads to the submission with the rest of the answers.",
  },
  {
    q: "Can I see an individual response rather than a table?",
    a: "Yes. Open any entry on its own and export it as a PDF, which helps when someone asks for a copy of one person's answers. The full set exports as CSV.",
  },
];

export const metadata: Metadata = {
  title: pageTitle(TITLE),
  description: META_DESCRIPTION,
  alternates: pageAlternates("/forms"),
  keywords: seoKeywords("forms"),
  other: {
    "article:published_time": PUBLISHED,
    "article:modified_time": MODIFIED,
  },
  openGraph: {
    type: "website",
    url: `${site.url}/forms`,
    title: TITLE,
    description: META_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: META_DESCRIPTION,
  },
};

export default function FormsPage() {
  const jsonLd = graph(
    {
      "@type": "WebPage",
      "@id": `${site.url}/forms#page`,
      name: TITLE,
      description: DESCRIPTION,
      url: `${site.url}/forms`,
      isPartOf: { "@id": SITE_ID },
      publisher: { "@id": ORG_ID },
      inLanguage: "en",
      primaryImageOfPage: { "@type": "ImageObject", url: `${site.url}${site.ogImage}` },
    },
    service({
      path: "/forms",
      name: TITLE,
      description: DESCRIPTION,
      serviceType: "Form builder",
    }),
    article({
      path: "/forms",
      headline: TITLE,
      description: DESCRIPTION,
      published: PUBLISHED,
      modified: MODIFIED,
    }),
    {
      "@type": "FAQPage",
      "@id": `${site.url}/forms#faq`,
      isPartOf: { "@id": SITE_ID },
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    breadcrumbs([
      { name: "Home", path: "/" },
      { name: "Forms", path: "/forms" },
    ])
  );

  return (
    <>
      <JsonLd data={jsonLd} />

      <FeatureHero
        eyebrow="Form builder"
        title={
          <>
            A form builder that takes payments
            <br className="hidden sm:block" />{" "}
            <span className="text-accent">and shows where people drop off.</span>
          </>
        }
        description={HERO_LEAD}
        primary={{ label: "Build a form free" }}
        secondary={{ label: "Read the docs", href: "/docs/lead-capture" }}
        visual={<FieldVisual />}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="border-y border-border py-12 sm:py-16">
          <BigStats stats={stats} />
        </div>
      </div>

      <ProductSection
        eyebrow="The builder"
        title="Drag it together in minutes."
        body="Field types on the left, your form on the right. Set validation, layout and logic as you build."
      >
        <FormBuilderPreview />
      </ProductSection>

      <ProductSection
        eyebrow="Start anywhere"
        title="Start from a sentence, a template or a copy."
        body="Describe the form to Orbit, pick a template, or paste a config from another form. Then give it a page of its own or embed it in a page you already have."
        bordered
      >
        <BuildFlowShowcase />
      </ProductSection>

      <ProductSection
        eyebrow="Why measure"
        title="Forty submissions out of how many?"
        body="Most form builders show only how many people submitted. Quantalog also counts who opened the form and where each person stopped, so you can tell whether the form is working."
        bordered
      >
        <ProductFeatureGrid features={whyMeasured} columns={3} />
        <div className="mt-3 sm:mt-4">
          <FormDropoffPreview />
        </div>
      </ProductSection>

      <ProductSection
        eyebrow="What you can build"
        title="From a contact form to a paid application."
        body="Build a two-field contact form or a paid, multi-step application, style it to match your site and embed it anywhere."
        link={{ label: "Read the forms docs", href: "/docs/lead-capture" }}
        bordered
      >
        <ProductFeatureGrid features={capabilities} columns={4} />
      </ProductSection>

      <ProductSection
        eyebrow="Integrations"
        title="Connects to what you already pay for."
        body="Your keys stay in your workspace. Each form charges through your payment gateway and sends email through your own mail provider."
        bordered
      >
        <FormIntegrations />
      </ProductSection>

      <ProductSection eyebrow="Included" title="What comes with every form." bordered>
        <ProductChecklist items={included} />
      </ProductSection>

      <SplitStory eyebrow="In fairness" title="What forms don't do.">
        <p>
          Forms have no approval workflow with assignees and due dates, and no recurring billing. The
          signature field captures a drawn signature, which is different from a legally binding e-signature
          on a document routed for signing.
        </p>
        <p>
          Payments are one-off, and you issue refunds from your payment gateway&apos;s dashboard. If you need subscriptions or a document sent for countersigning, a dedicated tool will
          serve you better.
        </p>
      </SplitStory>

      <OrbitStrip
        body="Describe the form and Orbit drafts the fields, validation and steps. Once responses arrive, it groups the free-text answers into themes so you can skip reading every row."
        examples={[
          "Build a three-step onboarding form",
          "What are people complaining about?",
          "Which field loses the most people?",
        ]}
      />

      <ProductFaq faqs={faqs} idPrefix="forms-faq" />

      <ProductComparisons
        category="forms"
        title="Coming from another form builder?"
        body="Side-by-side comparisons with the form builders teams most often leave, including where the other tool is the better choice."
      />

      {/* <RelatedProducts hrefs={["/analytics", "/invoicing", "/reports"]} /> */}
      <RelatedProducts hrefs={["/analytics", "/orbit-ai", "/reports"]} />

      <Cta
        title="Build one and watch who fills it in."
        body="The Free plan includes one form with its analytics, in the same account as your website analytics. Starter and Pro add more forms. Sign up without a card."
        secondary={{ label: "Read the docs", href: "/docs/lead-capture" }}
        location="forms_cta"
      />

      <p className="mx-auto max-w-6xl px-4 pb-10 text-center text-[13px] text-fg-faint sm:px-6">
        Published <time dateTime={PUBLISHED}>{formatDate(PUBLISHED)}</time>. Last updated{" "}
        <time dateTime={MODIFIED}>{formatDate(MODIFIED)}</time>.
      </p>
    </>
  );
}
