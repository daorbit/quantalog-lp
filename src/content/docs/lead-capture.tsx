import type { Doc } from "@/lib/docs";
import { H2, H3, P, Ul, Li, Callout, Code, Pre } from "@/components/prose";

function Body() {
  return (
    <>
      <P>
        Lead capture is a form builder inside Quantalog. You drag fields onto a
        canvas, publish, and share a link or embed the form on your own site.
        Responses land in Quantalog next to the analytics for the traffic that
        produced them — which is the point: a form on a separate service tells
        you someone filled it in, but not what brought them.
      </P>

      <H2 id="building">Building a form</H2>
      <P>
        Open <b>Lead capture</b> in the sidebar and choose <b>New form</b>.
        The palette on the left holds every field type; drag one onto the canvas
        and click it to open its settings. An accent line shows exactly where a
        dragged field will land.
      </P>
      <Ul>
        <Li>
          <b>Insert anywhere</b> — hover the gap between two fields and click
          <b> +</b>, or press <Code>/</Code>, to search every field type and
          insert one in place.
        </Li>
        <Li>
          <b>Edit text in place</b> — click the form title, description, any
          field label, heading, or the submit button on the canvas and type.
          Press <Code>Enter</Code> to finish.
        </Li>
        <Li>
          <b>Rename the form</b> from the name at the top of the editor. The
          header shows whether the form is a draft or live and whether you
          have unsaved changes.
        </Li>
        <Li>
          <b>Keyboard shortcuts</b> — <Code>Ctrl/⌘ D</Code> duplicates the
          selected field, <Code>Delete</Code> removes it,{" "}
          <Code>Alt/⌥ ↑ ↓</Code> moves it, and <Code>Ctrl/⌘ S</Code> saves.
          Press <Code>?</Code> in the editor for the full list.
        </Li>
      </Ul>
      <P>The palette groups fields into:</P>
      <Ul>
        <Li>
          <b>Basic info</b> — name, address, phone, email, website. These carry
          their own validation, so an email field rejects a typo without you
          writing a rule.
        </Li>
        <Li>
          <b>Choices</b> — dropdown, radio, checkbox, multiple choice, country,
          ranking.
        </Li>
        <Li>
          <b>Uploads</b> — files, images, audio and video. Stored for you, not
          just captured as a filename.
        </Li>
        <Li>
          <b>Legal and consent</b> — terms boxes, decision boxes, yes/no, and a
          signature pad.
        </Li>
        <Li>
          <b>Payment</b> — collects money as part of the submission. See{" "}
          <a href="#payments">Taking payments</a> below.
        </Li>
        <Li>
          <b>Page elements</b> — headings, rich text, dividers, and page breaks
          that split a long form into steps.
        </Li>
        <Li>
          <b>Repeating groups, calculated fields, a matrix and rating
          scales</b> — covered on their own in{" "}
          <a href="/docs/forms-advanced-fields">Advanced field types</a>.
        </Li>
      </Ul>
      <P>
        Any field can be shown conditionally, whole steps can be skipped, and
        the thank-you page and alert emails can change with the answers. A
        hidden field is never required and its answer is never submitted, so a
        branch nobody took leaves nothing behind. See{" "}
        <a href="/docs/forms-logic">Conditional logic</a>.
      </P>
      <P>
        Rather than build every field yourself, describe the form to Orbit
        and it drafts one — fields, wording and a starting theme — which you
        can then revise the same way. See{" "}
        <a href="/docs/forms-ai-and-theming">AI building &amp; theming</a>.
      </P>
      <P>
        A new, empty form offers three ways to begin: add a question, pick a
        template, or describe it to Orbit. A template can also be swapped in
        later. See{" "}
        <a href="/docs/forms-settings-and-analytics#switch-template">Switching templates</a>.
      </P>

      <H2 id="phone">Editing on a phone</H2>
      <P>
        On a phone the editor becomes a list of your questions. Change any
        label, its choices or whether it is required, move questions up and
        down, duplicate or delete them, and add new ones from the bar at the
        bottom. <b>Preview</b> shows the form exactly as respondents see it, and
        you can save and publish from the top bar. Creating a brand new form
        from a template or with Orbit still needs a bigger screen.
      </P>

      <H2 id="payments">Taking payments</H2>
      <P>
        A payment field turns a form into something that collects money.
        Registration fees, deposits, paid applications, donations — the
        respondent fills the form, pays, and the response is recorded once the
        payment clears.
      </P>
      <P>
        Payments run through your own <b>Razorpay</b>, <b>Cashfree</b> or{" "}
        <b>PayU</b> account. The money goes directly to you; it does not pass
        through Quantalog, and we take no cut of it beyond your normal plan.
      </P>

      <H3 id="gateways">Choosing a gateway</H3>
      <Ul>
        <Li>
          Connect any or all of the three in Quantalog under{" "}
          <b>Apps</b>, in the <b>Payments</b> category. The
          one you mark as default is used by every payment field that
          doesn&apos;t choose its own.
        </Li>
        <Li>
          To charge one form through a different gateway, pick it under{" "}
          <b>Gateway</b> in that payment field&apos;s properties. Click it
          again to go back to the workspace default.
        </Li>
        <Li>
          Cashfree and PayU need the payer&apos;s mobile number. If the form
          has no phone field, a <b>Mobile number</b> box appears beside the
          pay button; it is passed to the gateway but not saved as an answer.
        </Li>
        <Li>
          Razorpay and Cashfree open a payment window over the form. PayU
          takes the respondent to its own page and brings them back afterwards.
        </Li>
      </Ul>
      <P>
        The steps below use Razorpay; Cashfree and PayU follow the same three
        steps on their own page, each showing its own webhook URL.
      </P>

      {/* <H3 id="payment-invoices">Invoices for paid responses</H3>
      <P>
        A form with a payment field can create an invoice for every response
        that is paid. Open the payment field&apos;s properties in the form
        builder and turn on <b>Invoice paid responses</b>. It is off by
        default, so you choose which forms get invoices.
      </P>
      <Ul>
        <Li>
          The <b>Invoicing</b> app must be on in Apps, and your business name,
          email and address saved in Invoicing, because the invoice is made
          from them.
        </Li>
        <Li>
          The amount the respondent paid is the invoice total. Pick a{" "}
          <b>Tax included in the price</b> rate to show how much of it is tax.
        </Li>
        <Li>
          The invoice is created as paid, with the payment ID in its notes, and
          the customer is added to your Customers list.
        </Li>
        <Li>
          Open the response and click the payment. The <b>Invoice</b> row links
          to the invoice, where the client can download the PDF. If it could
          not be created, <b>Retry invoice</b> tries again.
        </Li>
      </Ul> */}

      <H3 id="connecting">Connecting Razorpay</H3>
      <P>
        Open <b>Apps</b> in Quantalog and choose{" "}
        <b>Connect Razorpay</b> (the <b>Manage</b> link on a payment field in
        the form builder takes you there too). The page walks through three
        steps in the left panel, and all three are needed before a form can
        charge anyone.
      </P>
      <Ul>
        <Li>
          <b>API keys</b> — your Key ID and Key Secret, from Settings → API Keys
          in the Razorpay dashboard. Test and live keys are stored separately,
          so trying a form in test mode doesn&apos;t mean re-pasting your live
          credentials afterwards. <b>Test connection</b> checks them against
          Razorpay there and then rather than leaving you to find out at the
          first real payment.
        </Li>
        <Li>
          <b>Webhook</b> — copy the URL shown and add it in Razorpay under
          Settings → Webhooks, subscribed to <Code>payment.captured</Code> and{" "}
          <Code>payment.failed</Code>. Paste the webhook secret back into the
          panel.
        </Li>
        <Li>
          <b>Go live</b> — switch from test to live mode and turn payments on.
        </Li>
      </Ul>
      <P>Where to find the keys for the other two gateways:</P>
      <Ul>
        <Li>
          <b>Cashfree</b> — the <b>App ID</b> and <b>Secret Key</b> under
          Developers → API Keys in the Cashfree merchant dashboard. Register
          the webhook under Developers → Webhooks for{" "}
          <Code>PAYMENT_SUCCESS_WEBHOOK</Code>,{" "}
          <Code>PAYMENT_FAILED_WEBHOOK</Code> and{" "}
          <Code>PAYMENT_USER_DROPPED_WEBHOOK</Code>. There is no separate
          webhook secret: Cashfree signs with your Secret Key.
        </Li>
        <Li>
          <b>PayU</b> — the <b>Merchant Key</b> and <b>Merchant Salt</b> under
          Payment Gateway → Key &amp; Salt Details in the PayU dashboard. Add
          the webhook under Payment Gateway → Webhooks for successful and
          failed transactions. PayU signs with your salt, so there is no
          separate secret either.
        </Li>
      </Ul>
      <P>
        The connection belongs to the workspace, not to one form. Set it up once
        and every paid form in that workspace uses it — including the webhook,
        which is a single URL you register once rather than one per form.
      </P>
      <Callout>
        The webhook is not optional. It is how Razorpay tells us a payment
        succeeded, and it is what marks a response complete. Without it a
        respondent can pay and their response will sit unconfirmed, with no
        confirmation email sent — so the setup panel treats a missing webhook
        secret as an outstanding step rather than a nicety.
      </Callout>

      <H3 id="pricing">Setting the price</H3>
      <P>
        Click the payment field to choose how much it charges. There are three
        ways:
      </P>
      <Ul>
        <Li>
          <b>Fixed</b> — everyone pays the same amount.
        </Li>
        <Li>
          <b>From a field</b> — the price comes from another answer. Point it at
          a number field and the respondent&apos;s figure is the price; point it
          at a dropdown or checkbox and you set a price against each option.
          Where several options can be ticked, the charge is their total.
        </Li>
        <Li>
          <b>Respondent decides</b> — they name their own amount, within a
          minimum and an optional maximum. This is the one for donations and
          pay-what-you-want.
        </Li>
      </Ul>
      <P>
        A form takes one payment field. The builder refuses a second, because
        two would mean one of them silently never charging.
      </P>
      <Callout>
        Whatever the mode, the amount is worked out on our servers from the form
        you built — never from what the browser sends. Editing the page to
        change the price does nothing: the charge is recalculated from your
        settings before the payment is created.
      </Callout>

      <H3 id="paying">What the respondent sees</H3>
      <P>
        The payment field shows what they will be charged before they submit.
        Pressing submit opens Razorpay&apos;s own payment window — card, UPI,
        netbanking, whatever your account accepts. When it clears, they see your
        thank-you page.
      </P>
      <P>
        Cancelling the payment window costs them nothing and loses nothing:
        their answers are still there and they can try again. A response is only
        recorded once the money actually arrives, so an abandoned checkout never
        becomes a lead you have to sift out later.
      </P>

      <H3 id="responses">Payments in your responses</H3>
      <P>
        Paid responses appear in <b>Entries</b> with a payment column showing the
        amount and a <b>Paid</b> badge. Clicking it opens the transaction detail
        — payment ID, order ID, method, and the email and phone Razorpay
        collected — each copyable, for reconciling against your Razorpay
        dashboard.
      </P>
      <P>
        Those contact details are captured even when your form never asked for
        them, so a one-field donation form still tells you who paid. Payment
        details are included in CSV and PDF exports, and in the confirmation and
        notification emails.
      </P>
      <Callout>
        Refunds are issued from your Razorpay dashboard, not from Quantalog. A
        response refunded there will still show as paid here.
      </Callout>

      <H2 id="multi-step">Multi-step forms</H2>
      <P>
        A <b>page break</b> splits a form into steps, with a progress indicator
        and validation before each one advances. Long applications work far
        better this way than as a single wall of fields.
      </P>
      <P>
        Payment is taken when the form is finally submitted, whichever step the
        payment field sits on — so it belongs on the last one. If it isn&apos;t,
        the builder says so rather than letting you publish a form that quotes a
        price several steps before it charges it.
      </P>

      <H3 id="one-question">One question at a time</H3>
      <P>
        Open <b>Steps &amp; progress</b> and turn on <b>One question at a time</b>{" "}
        to show each question on its own screen, with a larger label and a
        progress bar. Respondents move on with <b>Enter</b> or the Next button,
        and single-choice questions (choice, yes/no, rating and NPS) move on as
        soon as an answer is picked.
      </P>
      <P>
        It works on any form, with or without page breaks. Headings and text
        blocks appear with the question that follows them, a grid stays together
        on one screen, and conditional logic still hides questions and skips
        steps. Compare completion before and after in the form&apos;s drop-off
        report.
      </P>

      <H3 id="quiz-funnel">Quiz funnels</H3>
      <P>
        With <b>One question at a time</b> on, a form can work like a quiz
        funnel — a tap per screen, pictures, a short &quot;analyzing&quot;
        moment, then the result or offer:
      </P>
      <Ul>
        <Li>
          <b>Picture cards</b> — on a Radio or Checkbox question, open{" "}
          <b>Display</b> and turn on <b>Show as picture cards</b>. Each option
          gets an image, an optional badge (&quot;Most popular&quot;) and a
          note (&quot;₹299 / month&quot;); pick 1–4 columns. Radio cards move
          on as soon as one is tapped.
        </Li>
        <Li>
          <b>Image</b> — under <b>Page Elements</b>. Place it just before a
          question and it shows above that question on the same screen.
        </Li>
        <Li>
          <b>Analyzing Screen</b> — under <b>Funnel</b>. It gets its own step
          with a progress ring and a checklist that ticks off, then moves on by
          itself after the seconds you set.
        </Li>
        <Li>
          <b>Countdown</b> — under <b>Funnel</b>. A timer for an offer that
          starts when it is first seen and keeps running if the page is
          refreshed. Pair it with a Payment field and picture cards with prices
          for a plan picker.
        </Li>
      </Ul>
      <P>
        Use endings by answer to personalise the result, and quiz scoring if
        answers should add up to a score. To start from a working example, pick
        the <b>Calm kids plan quiz</b> under <b>Quiz Funnels</b> in the template
        picker: picture cards, agree/disagree screens, an image above a
        question, an analyzing screen, email capture, and a plan picker with a
        countdown and payment, all on one-question-at-a-time.
      </P>

      <H2 id="sharing">Sharing and embedding</H2>
      <P>
        A published form has its own link, which anyone can open — no Quantalog
        account needed. <b>Share</b> gives you the link, a QR code, and embed
        snippets for plain HTML, React, and Vue. The embed resizes itself to fit
        its content rather than sitting in a fixed box with its own scrollbar.
      </P>
      <P>
        Every form records where its submissions came from, so the entries
        screen can break responses down by referring site alongside the view and
        completion-rate figures — see{" "}
        <a href="/docs/forms-settings-and-analytics#analytics">Form
        analytics</a>. For working leads through a pipeline, and for letting a
        respondent edit what they already sent, see{" "}
        <a href="/docs/forms-entries-and-links">Entries, pipeline &amp;
        links</a>.
      </P>

      <H2 id="notifications">Notification emails</H2>
      <P>
        A form can email the respondent a confirmation and alert you on every
        submission. Both are written in the builder, and{" "}
        <Code>{"{{Field Label}}"}</Code> in either one is replaced with that
        field&apos;s answer.
      </P>
      <P>
        On a paid form, nothing is sent until the payment clears — a confirmation
        for a payment that failed would be worse than no confirmation at all.
      </P>
      <P>
        Emails go out through an email app you connect (Brevo, Resend or your
        own SMTP), and new responses can also reach the Quantalog bell, Slack and
        Discord. Setup for all of these is in{" "}
        <a href="/docs/forms-notifications-and-apps">Notifications &amp;
        integrations</a>.
      </P>

      <H2 id="webhook">Sending submissions to a webhook</H2>
      <P>
        A form can POST every submission to a URL you supply. Open{" "}
        <b>Apps</b> in Quantalog and turn on <b>Webhook</b>{" "}
        in the Automation section, alongside your email and payment apps. Unlike those, though, it
        belongs to the one form you had open when you connected it, not the
        whole workspace: a different form's submissions go nowhere until you
        connect a webhook on that one too.
      </P>
      <P>
        This is deliberately generic rather than a list of named
        integrations: point it at a Zapier or Make webhook trigger and you
        can reach Slack, Google Sheets, Airtable, Notion or a CRM without
        waiting on us to build a connector for each one, or point it at your
        own server and handle the submission however you like.
      </P>
      <Ul>
        <Li>
          <b>URL</b> — where the POST goes. Any endpoint that accepts JSON
          works, including a Zapier "Catch Hook" trigger.
        </Li>
        <Li>
          <b>Signing secret</b> — optional, but worth setting if the endpoint
          is your own server rather than Zapier or Make. Every delivery
          carries an <Code>X-Da-Forms-Signature</Code> header: an HMAC-SHA256
          of the request body, keyed with this secret. Recompute it on
          receipt and compare before trusting the payload — otherwise anyone
          who finds the URL can post to it.
        </Li>
      </Ul>
      <P>Each delivery is a single POST shaped like this:</P>
      <Pre label="POST body">{`{
  "formId": "…",
  "submissionId": "…",
  "submittedAt": "2026-09-12T10:15:00.000Z",
  "data": { "Name": "Ada Lovelace", "Email": "ada@example.com" },
  "payment": { "amount": 50000, "currency": "INR", "status": "paid" }
}`}</Pre>
      <P>
        <Code>data</Code> keys are field labels, matching the CSV export and
        the notification emails. <Code>payment</Code> is present only on a
        paid form, and only once the payment has actually cleared — the same
        rule the notification emails and the Entries table follow.
      </P>
      <Callout>
        Delivery is fire-and-forget: it never delays or blocks the
        respondent&apos;s submit, and a slow or unreachable endpoint never
        fails their submission. There is no retry queue behind it — the
        settings panel shows the outcome of the most recent attempt, which is
        enough to notice an endpoint that has gone stale, but treat it as a
        live notification rather than a guaranteed-delivery log.
      </Callout>

      <H2 id="drafts">Drafts and abandoned responses</H2>
      <P>
        A respondent&apos;s answers are saved in their own browser as they type,
        so a stray refresh or a closed tab doesn&apos;t cost them a
        half-finished application. The draft never leaves their device and is
        cleared the moment they submit. Turning on <b>collect partial
        responses</b> saves the same draft to your workspace too, which is
        what lets a respondent email themselves a link back to it — see{" "}
        <a href="/docs/forms-entries-and-links">Entries, resume &amp; edit
        links</a>.
      </P>
      <P>
        Files uploaded to a form that was never submitted are swept away
        automatically, as are checkouts that were opened and abandoned. Neither
        shows up in your responses.
      </P>

      <H2 id="revenue">Revenue by source</H2>
      <P>
        <b>Lead capture → Revenue</b> follows the money back to where it came
        from: the visit, then the lead, then the payment. Pick the last 30 days,
        90 days or 12 months and it shows total revenue, leads, paying
        customers and revenue per lead, then splits them by channel, campaign
        and landing page.
      </P>
      <Ul>
        <Li>
          <b>Form payments</b> count against the source of the response that
          paid.
        </Li>
        {/* <Li>
          <b>Paid invoices</b> from Quantalog Invoicing count against the
          first form response with the same email as the invoice&apos;s
          client. An invoice with no matching response shows as{" "}
          <b>Not from a form</b>.
        </Li> */}
        {/* <Li>
          Amounts are shown in your invoicing currency (INR or USD) using the
          daily exchange rate. Other currencies are listed separately.
        </Li> */}
        <Li>
          Amounts are shown in INR or USD using the daily exchange rate. Other
          currencies are listed separately.
        </Li>
      </Ul>
      {/* <Callout>
        Invoices only count when the Invoicing app is on. The figures refresh
        about every 10 minutes.
      </Callout> */}
      <Callout>The figures refresh about every 10 minutes.</Callout>

      <H2 id="more">More on forms</H2>
      <Ul>
        <Li>
          <a href="/docs/forms-ai-and-theming">AI building &amp; theming</a>
        </Li>
        <Li>
          <a href="/docs/forms-entries-and-links">Entries, pipeline &amp;
          links</a>
        </Li>
        <Li>
          <a href="/docs/forms-logic">Conditional logic</a>
        </Li>
        <Li>
          <a href="/docs/forms-advanced-fields">Advanced field types</a>
        </Li>
        <Li>
          <a href="/docs/forms-notifications-and-apps">Notifications &amp;
          integrations</a>
        </Li>
        <Li>
          <a href="/docs/forms-settings-and-analytics">Settings, quizzes &amp;
          analytics</a>
        </Li>
      </Ul>

      <Callout>
        How many forms you can build, and how many responses you can collect
        each month, depends on your plan. Notification emails and file uploads
        are paid features.
      </Callout>
    </>
  );
}

export const leadCapture: Doc = {
  slug: "lead-capture",
  title: "Lead capture",
  description:
    "Build forms, embed them anywhere, take payments through your own Razorpay, Cashfree or PayU account, and send every submission to a webhook — with responses landing beside the analytics that produced them.",
  category: "Tracking",
  order: 17,
  Body,
};
