import type { Faq } from "@/lib/faqs";
import { site } from "@/lib/site";

export const mcpUrl = (client: string) => `${site.api}/mcp/${client}`;

export const MCP_CLIENTS = "Claude, ChatGPT, Claude Code, Codex, Gemini CLI, Cursor, VS Code and Windsurf";

export const mcpSetupSteps = [
  {
    title: "Add your site and connect",
    body: "Create a free Quantalog workspace, add your website, and connect what you want the assistant to read: the tracking script, GA4, Search Console or your forms.",
  },
  {
    title: "Copy the connector URL",
    body: "In the dashboard, click Connect AI tools at the bottom of the sidebar. Pick your assistant and copy the URL and setup steps shown for it.",
  },
  {
    title: "Sign in and allow access",
    body: "Paste the URL into the assistant. A Quantalog page opens: sign in, choose all workspaces or one, and click Allow access. Then ask in plain language.",
  },
];

export const searchConsoleConnectStep = {
  title: "Connect Search Console",
  body: "Add your site to Quantalog, then in Search Console open Settings, Users and permissions, and add Quantalog's service account email. Link the property in Quantalog's Apps page. No Google sign-in is needed.",
};

export const auditRunStep = {
  title: "Run an audit",
  body: "Open SEO in the sidebar, pick the site and the path to check, such as / or /pricing, and press Run audit. It takes 20 to 60 seconds, most of it Lighthouse.",
};

export const seoPlanItems = [
  "Free: 3 page audits and 1 site crawl a month",
  "Starter: 10 audits and 10 crawls a month",
  "Pro: 50 audits and 50 crawls a month",
  "Every run kept in history, so you can prove a fix moved the score",
  "Shareable report links with the SEO Reports app",
  "A print-ready export you can save as PDF",
];

export const invoicingSetupStep = {
  title: "Turn on Invoicing",
  body: "In a Quantalog workspace, open Apps, turn on Invoicing and add your business details: name, address, GSTIN, logo, currency and payment details. It is free on every plan.",
};

export const mcpSafetyItems = [
  "You sign in on a Quantalog page, so the assistant never sees your password and your 2FA still applies",
  "Access tokens last one hour and are renewed only while the connection is active",
  "Your role is checked on every request, and removal from a workspace ends access at once",
  "Nothing can be deleted through the assistant, and Google data is read-only",
  "Up to 60 requests a minute per connection, at most 20 of them changes",
  "Connecting and disconnecting appear in the workspace audit log",
];

export const mcpFaqs = {
  whatIsMcp: {
    q: "What is an MCP server?",
    a: "MCP, the Model Context Protocol, is an open standard that lets AI assistants call outside apps through a fixed set of tools. Quantalog runs a remote MCP server over HTTP with OAuth sign-in, so Claude, ChatGPT and AI coding tools can read your workspace data without you pasting exports into the chat.",
  } satisfies Faq,
  canItChange: {
    q: "Can the assistant change or delete my data?",
    a: "It can create and update tasks and your own notes, and nothing else. It cannot delete anything, cannot change forms, responses or settings, and never writes to Google Analytics or Search Console.",
  } satisfies Faq,
  revoke: {
    q: "How do I disconnect it?",
    a: "Click Connect AI tools in the dashboard sidebar, choose the tool and click Disconnect. Access ends at once. Removing the connector inside the assistant also stops it on their side.",
  } satisfies Faq,
  chatgptPlan: {
    q: "Which ChatGPT plans can add the connector?",
    a: "Custom connectors need a ChatGPT plan with developer mode: Plus, Pro, Business or Enterprise. In Claude it works on the web, desktop and mobile apps; on Team and Enterprise an owner may need to add it for the organisation first.",
  } satisfies Faq,
};
