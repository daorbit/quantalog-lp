import type { Guide } from "./types";
import { MCP_CLIENTS, mcpFaqs, mcpSetupSteps, mcpUrl } from "./shared";

const PUBLISHED = "2026-12-11";

export const aiAgentGuides: Guide[] = [
  {
    slug: "google-analytics-mcp-server",
    category: "ai-agents",
    name: "Google Analytics MCP server",
    title: "Google Analytics MCP server for Claude and ChatGPT",
    headline: "Ask Claude or ChatGPT about your Google Analytics.",
    description:
      "Connect GA4 to Claude, ChatGPT, Cursor or Claude Code through Quantalog's remote MCP server. Read-only, OAuth sign-in, no API keys or Google Cloud project.",
    answer: `Quantalog is a hosted Google Analytics (GA4) MCP server. You give Quantalog's service account Viewer access to your GA4 property, connect Quantalog to ${MCP_CLIENTS} with one URL, and the assistant can read users, sessions, views, engagement, key events, channel and campaign breakdowns and realtime users. It is read-only towards Google, and there is no Google Cloud project, API key or local server to run.`,
    keywords: [
      "Google Analytics MCP server",
      "GA4 MCP server",
      "Google Analytics MCP",
      "connect Google Analytics to Claude",
      "connect GA4 to ChatGPT",
      "ask ChatGPT about Google Analytics",
      "Claude Google Analytics connector",
      "Google Analytics AI assistant",
      "GA4 AI agent",
      "remote MCP server analytics",
    ],
    published: PUBLISHED,
    promises: ["No Google Cloud project", "Read-only", "Free plan included"],
    steps: [
      {
        title: "Share GA4 with Quantalog",
        body: "In GA4, open Admin, Property access management, and add Quantalog's service account email as a Viewer. Then pick the property in Quantalog's Apps page. No Google sign-in is needed.",
      },
      mcpSetupSteps[1],
      mcpSetupSteps[2],
    ],
    code: [
      { label: "Connector URL for Claude", code: mcpUrl("claude") },
      { label: "Connector URL for ChatGPT", code: mcpUrl("chatgpt") },
    ],
    sections: [
      {
        heading: "What the assistant can read from GA4",
        paragraphs: [
          "Users, sessions, views, engagement and key events for any date range, with the previous period beside them. Breakdowns by source, campaign, page, event, country and device. Realtime users.",
          "It reads the same reports as your Quantalog dashboard. Reports are cached for an hour and realtime for a minute, so asking the same question twice doesn't spend your GA4 quota.",
        ],
      },
      {
        heading: "Why not run the open-source GA4 MCP server?",
        paragraphs: [
          "Google's open-source Analytics MCP server runs on your machine and needs a Google Cloud project, the Analytics Data API turned on and application default credentials. That suits a developer on one laptop.",
          "A hosted connector works in Claude and ChatGPT on the web and on your phone, signs in with OAuth instead of a credentials file, and can be shared with a team member without sharing keys. It also puts Search Console, your cookieless traffic and your form leads behind the same connection.",
        ],
      },
    ],
    checklist: {
      eyebrow: "Try asking",
      title: "Questions it answers in one go.",
      items: [
        "Which campaigns brought the most sessions last month, and how does that compare with the month before?",
        "Which pages had the most views from organic search this week?",
        "Which sources drove the most key events in the last 28 days?",
        "How many users are on the site right now, and on which pages?",
        "Which countries grew the most in sessions this quarter?",
        "Summarise GA4 for the last 7 days in five bullet points for my client.",
      ],
    },
    faqs: [
      mcpFaqs.whatIsMcp,
      {
        q: "Do I need a Google Cloud project or API key?",
        a: "No. Quantalog reads GA4 through its own service account. You add that account's email as a Viewer on your property, and Quantalog handles the API calls and quota.",
      },
      {
        q: "Can the assistant change my GA4 settings?",
        a: "No. The service account has Viewer access only, and the connector has no tool that writes to Google. Remove the account from Property access management to cut Quantalog off entirely.",
      },
      mcpFaqs.chatgptPlan,
      {
        q: "Does it work with more than one GA4 property?",
        a: "Each Quantalog workspace links one GA4 property. Connect the assistant to all your workspaces and it lists them first, then reads from the one you ask about.",
      },
      mcpFaqs.revoke,
    ],
    docs: { label: "Read the AI assistants docs", href: "/docs/ai-assistants" },
    related: ["/google-analytics-search-console", "/analytics", "/orbit-ai"],
  },
  {
    slug: "search-console-mcp-server",
    category: "ai-agents",
    name: "Search Console MCP server",
    title: "Google Search Console MCP server for Claude and ChatGPT",
    headline: "Ask an AI assistant what Google search is doing for you.",
    description:
      "Connect Google Search Console to Claude, ChatGPT or Cursor with Quantalog's remote MCP server: clicks, rankings, queries and quick wins, read-only.",
    answer: `Quantalog works as a Google Search Console MCP server. Add Quantalog's service account as a user on your Search Console property, connect Quantalog to ${MCP_CLIENTS}, and the assistant can read clicks, impressions, CTR and average position with the previous period, break them down by query, page, country and device, and list opportunities such as quick wins and falling pages.`,
    keywords: [
      "Search Console MCP server",
      "Google Search Console MCP",
      "GSC MCP server",
      "connect Search Console to Claude",
      "ask ChatGPT about Search Console",
      "AI SEO assistant Search Console",
      "Search Console AI agent",
      "keyword ranking AI assistant",
    ],
    published: PUBLISHED,
    promises: ["No Google sign-in", "Read-only", "Quick wins included"],
    steps: [
      {
        title: "Share Search Console with Quantalog",
        body: "In Search Console, open Settings, Users and permissions, and add Quantalog's service account email. Then link the property in Quantalog's Apps page.",
      },
      mcpSetupSteps[1],
      mcpSetupSteps[2],
    ],
    code: [{ label: "Connector URL for Claude", code: mcpUrl("claude") }],
    sections: [
      {
        heading: "What the assistant can read",
        paragraphs: [
          "Clicks, impressions, click-through rate and average position for any range your plan covers, with the previous period. The top queries, pages, countries and devices behind them.",
          "Opportunities Quantalog works out for you, such as quick wins (queries ranking just off page one) and pages losing clicks. The assistant gets these as ready answers instead of guessing from raw rows.",
        ],
      },
      {
        heading: "Search data next to what happened on the site",
        paragraphs: [
          "Search Console stops at the click. Because the same connection reads your cookieless analytics, GA4 and form leads, you can ask what the visitors from a query did next, and which pages that rank well never turn into a lead.",
        ],
      },
    ],
    checklist: {
      eyebrow: "Try asking",
      title: "Questions it answers in one go.",
      items: [
        "Which pages lost the most Google clicks this month?",
        "Which queries rank between position 8 and 15 with good impressions?",
        "Which pages have high impressions but a CTR below 1%?",
        "How did mobile search clicks change versus last month?",
        "Write a title and meta description for my three weakest-CTR pages.",
        "Turn the top five quick wins into tasks for the team.",
      ],
    },
    faqs: [
      mcpFaqs.whatIsMcp,
      {
        q: "How much search history can it read?",
        a: "The same as your Quantalog plan's Search visibility: the last 7 days and the top 10 queries and pages on Free, and longer history and full lists on paid plans.",
      },
      {
        q: "Can it submit sitemaps or request indexing?",
        a: "No. The connector only reads. Sitemaps and URL inspection stay in Search Console and in Quantalog's Search visibility screen.",
      },
      mcpFaqs.canItChange,
      mcpFaqs.revoke,
    ],
    docs: { label: "Read the AI assistants docs", href: "/docs/ai-assistants" },
    related: ["/search-visibility", "/seo-audits", "/google-analytics-search-console"],
  },
  {
    slug: "analytics-mcp-for-coding-agents",
    category: "ai-agents",
    name: "Analytics MCP for coding agents",
    title: "Website analytics MCP for Claude Code, Cursor and Codex",
    headline: "Give your coding agent your real traffic numbers.",
    description:
      "Connect website analytics, GA4 and Search Console to Claude Code, Cursor, Codex, Gemini CLI, VS Code or Windsurf with one MCP URL and OAuth sign-in.",
    answer:
      "Quantalog's remote MCP server connects your website analytics to Claude Code, Codex, Gemini CLI, Cursor, VS Code (GitHub Copilot agent mode) and Windsurf. Add one URL, sign in once in the browser, and the agent can check visitors, top pages, referrers, devices, GA4 and Search Console before or after it changes your site. Sign-in is OAuth with PKCE, so no API key sits in your repo.",
    keywords: [
      "analytics MCP server",
      "website analytics MCP",
      "Claude Code analytics MCP",
      "Cursor MCP analytics",
      "Codex MCP server",
      "Gemini CLI MCP",
      "VS Code MCP server analytics",
      "Windsurf MCP",
      "MCP server for web analytics",
    ],
    published: PUBLISHED,
    promises: ["OAuth, no API key in the repo", "Six coding tools", "Read-only analytics"],
    steps: [
      mcpSetupSteps[0],
      {
        title: "Add the server to your tool",
        body: "Copy the URL from Connect AI tools in the dashboard and add it with your tool's MCP command or config file. Cursor and VS Code also get a one-click install button.",
      },
      {
        title: "Authenticate once",
        body: "Run the tool's MCP sign-in (/mcp in Claude Code, /mcp auth in Gemini CLI, codex mcp login), approve in the browser tab that opens, and the agent is connected.",
      },
    ],
    code: [
      { label: "Claude Code", code: `claude mcp add --transport http quantalog ${mcpUrl("claude-code")}` },
      { label: "Codex", code: `codex mcp add quantalog --url ${mcpUrl("codex")}\ncodex mcp login quantalog` },
      { label: "Gemini CLI", code: `gemini mcp add --transport http quantalog ${mcpUrl("gemini")}` },
      { label: "~/.cursor/mcp.json", code: `{\n  "mcpServers": {\n    "quantalog": { "url": "${mcpUrl("cursor")}" }\n  }\n}` },
      { label: ".vscode/mcp.json", code: `{\n  "servers": {\n    "quantalog": { "type": "http", "url": "${mcpUrl("vscode")}" }\n  }\n}` },
    ],
    sections: [
      {
        heading: "Why a coding agent needs analytics",
        paragraphs: [
          "An agent that edits your site is guessing about which pages matter. With analytics in reach it can check which pages get the traffic before it refactors them, which browsers and devices your visitors use before it drops support, and whether a page it changed last week gained or lost visitors.",
          "It can also log what it finds as a task on your Quantalog board, so the follow-up doesn't live only in a terminal scrollback.",
        ],
      },
      {
        heading: "Built for agents",
        paragraphs: [
          "Every list is paged at 25 rows, results are capped in size, and each tool says plainly what it reads, so an agent stays inside its context window. Tools that change something are marked as such, and nothing can be deleted.",
        ],
      },
    ],
    checklist: {
      eyebrow: "Try asking",
      title: "Prompts that pay off in a repo.",
      items: [
        "Before you refactor the pricing page, how much traffic did it get in the last 30 days?",
        "Which browsers and screen sizes do 95% of my visitors use?",
        "Which referrers sent the most visitors this week?",
        "Did traffic change after last Tuesday's deploy compared with the week before?",
        "Which pages lost Google clicks this month?",
        "Create a task for each page you think needs a faster mobile layout.",
      ],
    },
    faqs: [
      mcpFaqs.whatIsMcp,
      {
        q: "Is there an API key I have to keep out of git?",
        a: "No. The connection signs in with OAuth 2.1 and PKCE in your browser. The tool stores a short-lived token in its own config, not in your project files.",
      },
      {
        q: "Which tools are supported?",
        a: "Claude Code, Codex, Gemini CLI, Cursor, VS Code with GitHub Copilot agent mode, and Windsurf, plus Claude and ChatGPT. Any client that speaks remote MCP over Streamable HTTP with OAuth should work.",
      },
      mcpFaqs.canItChange,
      mcpFaqs.revoke,
    ],
    docs: { label: "Setup for each tool", href: "/docs/ai-assistants#developer-tools" },
    related: ["/analytics", "/platform-api", "/google-analytics-search-console"],
  },
  {
    slug: "ask-ai-about-form-leads",
    category: "ai-agents",
    name: "AI assistant for form leads",
    title: "Ask Claude or ChatGPT about your form leads and bookings",
    headline: "Your leads, answered in a chat.",
    description:
      "Connect your lead forms to Claude or ChatGPT: newest leads, pipeline stages, sources and bookings in plain language, plus follow-up tasks it creates for you.",
    answer:
      "Quantalog connects its lead forms to Claude and ChatGPT through MCP. The assistant can list forms with their views, responses and completion rate, read responses labelled by question with pipeline stage, lead score, tags and traffic source, summarise the pipeline, and count upcoming bookings. It can also create follow-up tasks for your team. Uploaded files and signatures are never sent.",
    keywords: [
      "ask ChatGPT about form responses",
      "Claude form responses connector",
      "AI lead management assistant",
      "form submissions MCP",
      "lead form AI summary",
      "Google Forms alternative with AI",
      "AI CRM assistant small business",
    ],
    published: PUBLISHED,
    promises: ["Leads, stages and sources", "Creates follow-up tasks", "No deletes"],
    steps: [
      {
        title: "Build or import a form",
        body: "Create a form in Quantalog's Lead capture, or ask Orbit to draft one from a sentence, and publish it on your site or as a link.",
      },
      mcpSetupSteps[1],
      mcpSetupSteps[2],
    ],
    sections: [
      {
        heading: "What it reads, and what it leaves out",
        paragraphs: [
          "Each form's status, questions, views, responses and completion rate. Responses come labelled by question with the pipeline stage, lead score, tags and the traffic source that brought the lead. Bookings come as counts and upcoming times, without attendee details.",
          "Uploaded files and signatures are noted but never sent to the assistant, and responses come 25 at a time so it asks only for what it needs.",
        ],
      },
      {
        heading: "From answer to follow-up",
        paragraphs: [
          "Ask for the leads stuck in a stage and have the assistant turn each one into a task assigned to a teammate. Assignees get the usual Quantalog notification, and your plan's task limit still applies.",
        ],
      },
    ],
    checklist: {
      eyebrow: "Try asking",
      title: "Questions sales teams ask every week.",
      items: [
        "Show my 10 newest leads from the contact form.",
        "How many leads are still in the new stage, and from which sources?",
        "Which form has the best completion rate this month?",
        "How many bookings are coming up this week?",
        "Which campaign brought the highest-scoring leads?",
        "Create a task for Priya to call back each qualified lead.",
      ],
    },
    faqs: [
      mcpFaqs.whatIsMcp,
      {
        q: "Does the assistant see uploaded files or signatures?",
        a: "No. They are noted as present, but the files themselves are never sent to the assistant.",
      },
      mcpFaqs.canItChange,
      mcpFaqs.chatgptPlan,
      mcpFaqs.revoke,
    ],
    docs: { label: "Read the AI assistants docs", href: "/docs/ai-assistants" },
    related: ["/forms", "/orbit-ai", "/analytics"],
  },
];
