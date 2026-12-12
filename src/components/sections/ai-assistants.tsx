import Link from "next/link";
import { IconArrowRight, IconDatabase, IconStack2, IconShieldCheck } from "@tabler/icons-react";
import { site } from "@/lib/site";
import { Button, SectionHeading } from "../ui";
import { AssistantChat } from "../ai-assistants/assistant-chat";
import { AiToolSetup } from "../ai-assistants/ai-tool-setup";

const POINTS = [
  { icon: IconStack2, text: "One URL covers every workspace you belong to, or only the ones you pick" },
  { icon: IconDatabase, text: "Traffic, Google Analytics, Search Console, forms, leads, bookings, tasks and notes" },
  { icon: IconShieldCheck, text: "Adds and updates tasks and notes, never deletes, and you approve every connection" },
];

export function AiAssistants() {
  return (
    <div id="ai-assistants" className="mt-20 scroll-mt-24 sm:mt-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Claude, ChatGPT & AI tools"
          title="Ask your AI about your business."
          body="Pick your tool, copy its connector URL and sign in. Then ask about traffic, Google Analytics, Search Console, leads and bookings in plain words, answered from your live workspaces."
          centered
        />

        <div className="mt-10 sm:mt-12">
          <AiToolSetup aside={<AssistantChat />} />
        </div>

        <ul className="mt-14 grid gap-6 border-t border-border pt-8 sm:grid-cols-3 sm:gap-8">
          {POINTS.map(({ icon: Icon, text }) => (
            <li key={text} className="flex gap-3 text-[14px] leading-relaxed text-fg-muted">
              <Icon className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              {text}
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button href={`${site.app}/signup`} track="cta_start_free" trackProps={{ location: "ai_assistants" }}>
            Start free
            <IconArrowRight className="h-3.5 w-3.5" />
          </Button>
          <Link
            href="/docs/ai-assistants"
            className="inline-flex items-center gap-1 text-[15px] font-medium text-accent hover:underline hover:underline-offset-4"
          >
            Full setup guide
            <IconArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
