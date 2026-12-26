import type { Guide } from "./types";

const PUBLISHED = "2026-12-11";

const buildStep = {
  title: "Build the form",
  body: "In Lead capture, start from a template or describe the form to Orbit and it drafts it for you. Publish it as a link or embed it on your site.",
};

export const formsGuides: Guide[] = [
  {
    slug: "booking-form-with-google-meet",
    category: "growth",
    name: "Booking form with Google Meet",
    title: "How to make a booking form with Google Meet links",
    headline: "A booking page that checks your calendar and sends the Meet link.",
    description:
      "Let people book a time from a form: your busy hours hidden from Google Calendar, a Google Meet link for every booking, buffers, seats, and payment before the slot is confirmed.",
    answer:
      "To take bookings from a form, add a Booking field and connect Google Calendar. In Quantalog, respondents pick a day and one of your open times, shown in their own timezone. Times you are busy in the calendars you choose are hidden, every booking is added to your calendar, and each one can get its own Google Meet link, shown on the thank-you screen, in notification emails and in the entry. Add a payment field and the slot is held while they pay and released if they abandon it.",
    keywords: [
      "appointment booking form",
      "booking form with Google Meet link",
      "Google Calendar booking form",
      "meeting scheduler form",
      "paid consultation booking",
      "Calendly alternative",
      "online appointment booking India",
      "appointment booking form kaise banaye",
    ],
    published: PUBLISHED,
    promises: ["Busy times hidden", "Meet link per booking", "Paid slots held until paid"],
    steps: [
      {
        title: "Connect Google Calendar",
        body: "Open Apps, find Google Calendar under Scheduling and click Connect. The connection belongs to the workspace, so every booking form can use it.",
      },
      {
        title: "Add a Booking field",
        body: "Set the meeting length, slot interval, buffers, seats per slot and a daily limit. Set weekly hours in your timezone, minimum notice, the booking window and days off.",
      },
      {
        title: "Sync and share",
        body: "Turn on Sync with Google Calendar on the field, pick the calendar bookings go to and the ones to check for conflicts, and turn on Add a Google Meet link. Then share the form.",
      },
    ],
    sections: [
      {
        heading: "Why a form instead of a scheduling link",
        paragraphs: [
          "A booking field sits inside a form, so you ask your qualifying questions in the same step: budget, company size, what the call is about. Conditional logic can send qualified leads to the booking step and everyone else to a message.",
          "The booking lands in the same entries, lead pipeline and analytics as every other response, with the traffic source that brought the person in.",
        ],
      },
      {
        heading: "What Quantalog can access in Google",
        paragraphs: [
          "Free and busy times only, never event titles or details, so respondents see only your open times. Quantalog adds the events it creates and cancels them when you delete the entry; it never reads, changes or deletes events it did not create.",
          "Two people can never book the same seat: if someone takes a time first, the other respondent is asked to pick again.",
        ],
      },
    ],
    checklist: {
      eyebrow: "Booking settings",
      title: "Everything a calendar needs.",
      items: [
        "Duration, slot interval and buffers before and after",
        "Seats per slot for classes and webinars",
        "Several time ranges a day, in your own timezone",
        "Minimum notice and how far ahead people can book",
        "Days off for holidays",
        "Event title and description filled from answers",
      ],
    },
    faqs: [
      {
        q: "Can each booking get its own Google Meet link?",
        a: "Yes. Turn on Add a Google Meet link on the booking field. The link appears on the thank-you screen, in notification emails, in the entry and in the calendar event.",
      },
      {
        q: "Can I charge for a booking?",
        a: "Yes. Add a payment field through your own Razorpay, Cashfree or PayU account. The time is held while the respondent pays and released if the payment is abandoned.",
      },
      {
        q: "What happens if I cancel a booking?",
        a: "Deleting the entry frees the time and cancels the calendar event.",
      },
      {
        q: "Is it a Calendly alternative?",
        a: "For booking calls from your own site, yes: open times from Google Calendar, Meet links, buffers and limits, plus qualifying questions, payments and lead tracking in the same form.",
      },
      {
        q: "Appointment booking form kaise banaye?",
        a: "Quantalog me Apps se Google Calendar connect kijiye, form me Booking field jodiye, apne kaam ke ghante aur meeting ki length set kijiye, aur Add a Google Meet link on kijiye. Log khaali time chunenge aur har booking aapke calendar me Meet link ke saath aa jayegi.",
      },
    ],
    docs: { label: "Booking and Google Calendar docs", href: "/docs/forms-booking" },
    // related: ["/forms", "/invoicing", "/analytics"],
    related: ["/forms", "/orbit-ai", "/analytics"],
  },
  {
    slug: "form-responses-to-google-sheets",
    category: "growth",
    name: "Form responses to Google Sheets",
    title: "Send form responses to Google Sheets automatically, free",
    headline: "Every response, a new row, within seconds.",
    description:
      "Send every form response to Google Sheets as a new row within seconds. Connect once and each form gets its own sheet, or see how to link a Google Form.",
    answer:
      "Connect Google Sheets once in Quantalog's Apps page and every form in the workspace sends its responses to a spreadsheet. The first response after you connect creates one sheet per form in your Google Drive, and every response after that is added as a new row within a second or two: submission time, one column per question in form order, and the response ID. It works on every plan.",
    keywords: [
      "form responses to Google Sheets",
      "form to Google Sheets",
      "connect Google Form to Google Sheets",
      "send form data to Google Sheets",
      "Google Sheets form integration",
      "web form to spreadsheet",
      "form ka data google sheet me kaise bheje",
    ],
    published: PUBLISHED,
    promises: ["One sheet per form", "Rows in seconds", "Every plan"],
    steps: [
      {
        title: "Connect Google Sheets",
        body: "Open Apps, find Google Sheets, choose Connect and then Continue to Google. Pick the account the spreadsheets should live in and allow access.",
      },
      buildStep,
      {
        title: "Watch the rows arrive",
        body: "The first response creates a spreadsheet named after the form. Open it from Google Sheets in Apps, which lists every form's sheet with its row count.",
      },
    ],
    sections: [
      {
        heading: "If you use Google Forms",
        paragraphs: [
          "Open the form in Google Forms, go to the Responses tab and choose Link to Sheets. Create a new spreadsheet or pick an existing one, and every new response is added as a row.",
          "In Quantalog you don't link forms one by one: connect Google Sheets once and every form in the workspace gets its own sheet, with payment amounts and booking times included.",
        ],
      },
      {
        heading: "How the sheet keeps up with the form",
        paragraphs: [
          "Add a question and it becomes a new column on the next response. Rename one and its header follows. Remove one and its column stays, so earlier rows keep their answers.",
          "Answers are written exactly as given: a phone number like +91 98765 43210 stays as text, and an answer starting with = is never run as a formula.",
        ],
      },
      {
        heading: "What Quantalog can see in your Drive",
        paragraphs: [
          "Only the spreadsheets it created for you, never your other files, folders or sheets. Disconnect to stop new rows at once; your existing sheets are not deleted.",
        ],
      },
    ],
    checklist: {
      eyebrow: "What lands in the sheet",
      title: "Clean rows, ready to share.",
      items: [
        "Submitted at, in UTC",
        "One column per question, in form order",
        "A response ID that matches the entry",
        "Payment amount on paid forms, once the payment clears",
        "Booking date, time and Google Meet link",
        "A new sheet automatically if you delete one",
      ],
    },
    faqs: [
      {
        q: "How do I connect a Google Form to a Google Sheet?",
        a: "In Google Forms, open the Responses tab and choose Link to Sheets, then create a new spreadsheet or select an existing one. New responses appear there as rows.",
      },
      {
        q: "Are older responses copied in?",
        a: "No. Responses from before you connected aren't copied. Use Export CSV in Entries for those.",
      },
      {
        q: "Can I add my own tabs and charts?",
        a: "Yes. Share, rename, chart or add tabs as you like. Keep the Responses tab and its header row, because new rows are added there.",
      },
      {
        q: "Is it on the free plan?",
        a: "Yes. Google Sheets works on every plan and is managed by workspace editors and above.",
      },
      {
        q: "Form ka data Google Sheet me kaise bheje?",
        a: "Quantalog me Apps → Google Sheets se apna Google account connect kijiye. Uske baad har form ka apna spreadsheet ban jaata hai aur har naya response ek nayi row me apne aap aa jaata hai.",
      },
    ],
    docs: { label: "Google Sheets docs", href: "/docs/forms-google-sheets" },
    related: ["/forms", "/analytics", "/reports"],
  },
  {
    slug: "form-drop-off-analytics",
    category: "growth",
    name: "Form drop-off analytics",
    title: "Form field analytics: see where people drop off",
    headline: "Find the question people give up at.",
    description:
      "Track form views, completion rate, top lead source and the exact question where unfinished responses stopped, then fix the form and watch completion climb.",
    answer:
      "To see where people abandon a form, save partial responses and look at where the unfinished ones stopped. In Quantalog, turn on Save partial responses and each form's Responses page shows views (once per visit), responses, completion rate, the top source, and the questions where people gave up, each with a two-week trend. The Form analytics page compares every form over 7, 30 or 90 days.",
    keywords: [
      "form abandonment analytics",
      "drop-off analysis",
      "track form analytics",
      "form drop-off tracking",
      "form field analytics",
      "form completion rate",
      "form analytics",
      "why people abandon forms",
      "improve form conversion rate",
    ],
    published: PUBLISHED,
    promises: ["Per-question drop-off", "Completion rate", "Lead source per form"],
    steps: [
      buildStep,
      {
        title: "Turn on Save partial responses",
        body: "In Quick settings, turn on Save partial responses. Without it there is no record of where anyone stopped. Drafts are deleted after 30 days.",
      },
      {
        title: "Read the drop-off",
        body: "On the form's Responses page, Most gave up at and Where people gave up show the questions where unfinished responses stopped.",
      },
    ],
    sections: [
      {
        heading: "Common reasons people stop",
        paragraphs: [
          "A question that asks too much too early, such as a phone number or budget before you have earned it. A long single page that looks like work. A required field that doesn't apply to everyone.",
          "Move sensitive questions later, split long forms into steps, and use conditional logic so people only see questions that apply to them. Hidden questions are never required, so they can't block the submit button.",
        ],
      },
      {
        heading: "From form numbers to the whole funnel",
        paragraphs: [
          "Because the same workspace tracks your site with cookieless analytics, you can see which pages and campaigns send visitors who finish the form, not just how many open it.",
        ],
      },
    ],
    checklist: {
      eyebrow: "On every form",
      title: "The numbers that matter.",
      items: [
        "Views, counted once per visit",
        "Completed responses and completion rate",
        "Top source of responses",
        "The question most people gave up at",
        "A two-week trend under each figure",
        "Every form compared over 7, 30 or 90 days",
      ],
    },
    faqs: [
      {
        q: "Why don't I see drop-off figures?",
        a: "Turn on Save partial responses in the form's Quick settings. Without it there is no record of where anyone stopped.",
      },
      {
        q: "How many forms and responses does each plan include?",
        a: "Free includes 1 form and 100 responses a month, Starter 10 forms and 2,000 responses, and Pro 50 forms and 25,000 responses.",
      },
      {
        q: "Do forms need a cookie banner?",
        a: "No. Form analytics and site analytics in Quantalog work without cookies. Turn on Record IP address only if you need it, and mention it in your privacy notice.",
      },
    ],
    docs: { label: "Form analytics docs", href: "/docs/forms-settings-and-analytics" },
    related: ["/forms", "/analytics", "/orbit-ai"],
  },
  {
    slug: "conditional-logic-forms",
    category: "growth",
    name: "Conditional logic forms",
    title: "Conditional logic forms: show questions based on answers",
    headline: "One form that behaves like several.",
    description:
      "Show questions only when they apply, skip whole steps, end with a message or redirect that fits the answers, and route alerts to the right team.",
    answer:
      "Conditional logic shows or hides parts of a form based on earlier answers. In Quantalog one condition builder does four things: show a question only when conditions match, skip a step on a multi-step form, pick a different ending (a message or a redirect) for different answers, and route the notification email to different people. A condition is a question, a comparison such as is, contains or is at least, and a value; combine several with All or Any.",
    keywords: [
      "conditional logic form builder",
      "show question based on answer",
      "skip logic form",
      "branching form",
      "multi-step form builder",
      "redirect form based on answer",
    ],
    published: PUBLISHED,
    promises: ["Questions, steps, endings, alerts", "Checked on the server", "No code"],
    steps: [
      buildStep,
      {
        title: "Add a condition",
        body: "Click a question and open Conditional logic, or a page break and open Step logic. Pick a question, a comparison and a value; choose options from a list so a typo can't break the rule.",
      },
      {
        title: "Add endings and routes",
        body: "In After submission, add Endings by answer. In Email Notifications, use Route by answer to send each kind of response to the people who act on it.",
      },
    ],
    sections: [
      {
        heading: "What hidden really means",
        paragraphs: [
          "A hidden question is never required and its answer is never sent. A respondent who answered it and then changed an earlier answer leaves nothing behind from the branch they backed out of.",
          "A payment field on a skipped step, or hidden by its own condition, does not charge. That is checked on the server as well as in the browser, so someone who picked the free option is never billed.",
        ],
      },
      {
        heading: "A typical B2B enquiry form",
        paragraphs: [
          "Ask the reason for contact first. Show company size and budget only for sales enquiries. Send leads with a budget above your threshold to a booking step and everyone else to a thank-you message, and route sales enquiries to sales and support requests to support.",
        ],
      },
    ],
    checklist: {
      eyebrow: "Comparisons",
      title: "Every rule you need.",
      items: [
        "is and is not",
        "contains and does not contain, ignoring capitals",
        "is empty and is not empty",
        "greater than, at least, less than and at most for numbers",
        "Currency symbols and separators ignored when comparing",
        "All or Any to combine conditions",
      ],
    },
    faqs: [
      {
        q: "Can I skip a whole page of a multi-step form?",
        a: "Yes. Add Step logic on a page break. Next and Back jump past the skipped step, and the progress indicator counts only the steps this respondent will see.",
      },
      {
        q: "Can different answers redirect to different pages?",
        a: "Yes. Endings by answer can show a message or redirect to a URL. The first ending that matches is used, so put the most specific first.",
      },
      {
        q: "How do I test a checkbox question with several picks?",
        a: "Use contains rather than is. Several picks are stored together, so contains finds one of them.",
      },
    ],
    docs: { label: "Conditional logic docs", href: "/docs/forms-logic" },
    // related: ["/forms", "/analytics", "/invoicing"],
    related: ["/forms", "/analytics", "/orbit-ai"],
  },
];
