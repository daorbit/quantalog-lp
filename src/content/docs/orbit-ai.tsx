import type { Doc } from "@/lib/docs";
import { H2, P, Ul, Li, Callout, Code } from "@/components/prose";

function Body() {
  return (
    <>
      <P>
        <b>Orbit</b> is the support assistant built into the dashboard. It sits
        behind the mark in the bottom-right corner of every page, and answers
        questions about how Quantalog works — installing the tracker, what a
        metric means, which role can do what, how to fix something an SEO audit
        flagged.
      </P>

      <H2 id="what-it-knows">What it knows</H2>
      <P>
        Orbit answers from a reference written for it: the same facts these docs
        describe, kept server-side and updated with the product. That is a
        deliberate limit rather than a shortcut. A general model asked about a
        feature it has never seen will describe a plausible one, and you would
        then go looking for a button that does not exist.
      </P>
      <P>
        So when a question falls outside that reference, Orbit says so and points
        you at <b>Help &amp; support</b> instead of guessing.
      </P>

      <H2 id="what-it-cannot-see">What it can and cannot see</H2>
      <P>
        On the <b>Free</b> and <b>Starter</b> plans, Orbit has no access to
        your account, your workspaces, or your analytics. Ask it what your
        traffic was yesterday and it will tell you it cannot read your data and
        send you to the Analytics page.
      </P>
      <P>
        On the <b>Pro</b> plan, it can. A short summary of the workspace you are in
        — the last seven days of visitors, pageviews, sessions and bounce rate,
        each against the previous week, plus your top pages, referrers,
        countries and devices — is sent with the question, so &quot;why is
        traffic down?&quot; gets an answer rather than a link.
      </P>
      <P>
        If the workspace has Google Analytics connected, the summary also carries
        GA4&apos;s own numbers for the dates in your question (&quot;last month&quot;,
        &quot;the last 28 days&quot;; otherwise the last 7 days): users, sessions,
        views, engagement rate and key events against the period before, plus
        channels, source / medium, top pages, landing pages, countries, devices and
        key events by name. Ask &quot;which GA4 sources brought the most key events
        last month?&quot; and Orbit answers from your property.
      </P>
      <P>
        With Search Console connected, it also gets Google Search clicks,
        impressions, CTR and average position against the period before, with your
        top search queries and pages. Search Console only offers set ranges, so
        Orbit uses the one closest to your dates (7, 28 or 90 days and so on).
      </P>
      {/* <P>
        When a question is about money (revenue, sales, payments, customers,
        invoices), Orbit also gets your leads, customers and revenue for those
        dates, by channel, landing page and campaign. Revenue counts paid form
        payments, plus paid invoices when Invoicing is on, credited to where each
        lead first came from. So &quot;which channel brought the most revenue last
        month, and how many GA4 sessions did it take?&quot; gets one answer from all
        three.
      </P> */}
      <P>
        When a question is about money (revenue, sales, payments, customers), Orbit
        also gets your leads, customers and revenue for those dates, by channel,
        landing page and campaign. Revenue counts paid form payments, credited to
        where each lead first came from. So &quot;which channel brought the most
        revenue last month, and how many GA4 sessions did it take?&quot; gets one
        answer from all three.
      </P>
      <Ul>
        <Li>
          Only that summary. Individual visitors, sessions and raw events are
          never sent to a model, on any plan.
        </Li>
        <Li>Conversations are not stored. They live in the browser tab and end with it.</Li>
        <Li>Nothing you type there is used for training.</Li>
      </Ul>
      <P>
        The practical consequence: refreshing the page starts a new conversation.
        If an answer is worth keeping, copy it before you navigate away.
      </P>

      <H2 id="fixing-seo-issues">Fixing SEO issues</H2>
      <P>
        The place Orbit earns its keep is an audit result you do not recognise.
        Paste the issue — <Code>missing canonical</Code>,{" "}
        <Code>duplicate title</Code>, <Code>CLS over 0.1</Code> — and it gives
        the steps to resolve it, including the tag to add and where it goes.
      </P>
      <P>
        Re-run the audit afterwards. The history keeps both runs with the score
        change between them, which is how you confirm a fix worked rather than
        assuming it did.
      </P>

      <H2 id="plans">Questions and models</H2>
      <P>
        Orbit comes with your workspace&apos;s plan, the free one included, so
        there is nothing extra to buy. The plan sets how many questions you get
        each month.
      </P>
      <Ul>
        <Li>
          <b>Free</b> — 10 questions a month.
        </Li>
        <Li>
          <b>Starter</b> — 300 questions a month, and a longer conversation
          memory.
        </Li>
        <Li>
          <b>Pro</b> — 2,000 questions a month, the longest conversation memory,
          and answers that read your own analytics.
        </Li>
      </Ul>
      <P>
        A question only counts once Orbit has actually answered it. A timeout, a
        model that refused, or an error costs you nothing.
      </P>
      <P>
        Every plan reaches every model — the plan decides how many questions you
        get and how much of the conversation Orbit carries, not which model
        answers. Pick whichever you prefer from the chat window; if it is busy,
        Orbit falls through to another and tells you which one answered. If you
        run out mid-month, question packs are sold separately and never expire;
        they are used only after the plan&apos;s own allowance is gone.
      </P>

      <H2 id="dictation">Asking by voice</H2>
      <P>
        The microphone beside the send button dictates a question instead of
        typing it. Press it, speak, and the words appear in the box as you go;
        press it again — it turns into a stop button while it is listening — and
        the question stays there for you to edit before sending.
      </P>
      <Ul>
        <Li>
          It keeps listening across pauses, so several sentences in one go is
          fine. Sending stops it.
        </Li>
        <Li>
          Dictation adds to whatever is already in the box, so you can start
          typing and finish out loud.
        </Li>
        <Li>
          The first use asks the browser for microphone permission. If you blocked
          it earlier, the button will say so — it is re-enabled in your
          browser&apos;s site settings, not in Quantalog.
        </Li>
      </Ul>
      <P>
        This uses your browser&apos;s own speech recognition, so the microphone
        button only appears where that exists — Chrome, Edge and Safari today,
        not Firefox. Worth knowing before you use it: in Chrome that recognition
        runs on Google&apos;s servers, which means the audio you dictate is sent
        there to be transcribed. Nothing is recorded or stored by Quantalog, and
        dictation costs no questions — only the answer does.
      </P>

      <H2 id="follow-ups">Follow-up questions</H2>
      <P>
        Each answer comes with up to three suggested follow-ups — the next thing
        someone usually needs, not a rephrasing of what was just asked. They are
        one tap, and every one is answerable, so they never lead to a dead end.
      </P>

      <Callout>
        Orbit can be wrong. It is a fast first answer, not a replacement for
        support — every plan keeps a human behind{" "}
        <b>Help &amp; support</b> in the sidebar, and a person reads every
        message that arrives there.
      </Callout>
    </>
  );
}

export const orbitAi: Doc = {
  slug: "orbit-ai",
  title: "Orbit AI",
  description:
    "The support assistant built into the dashboard: what it knows, what it cannot see, and how it helps you fix SEO issues.",
  category: "Getting started",
  order: 6,
  Body,
};
