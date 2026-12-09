import type { AssistantChat } from "../ai-assistants/assistant-chats";

export const GOOGLE_CHATS: readonly AssistantChat[] = [
  {
    assistant: "Claude",
    logo: "/brands/claude.svg",
    question: "How did my GA4 traffic do this month compared with last month?",
    tool: "get_google_analytics_overview",
    answer: "12,480 users, up 18%, and 412 key events, up 22%. Organic Search drove most of the growth with 46% of sessions.",
  },
  {
    assistant: "ChatGPT",
    logo: "/brands/openai-chatgpt.svg",
    question: "Which search queries are close to page one?",
    tool: "get_search_console_insights",
    answer: "\"search console dashboard\" sits at position 8.2 with 9,400 impressions. Lifting it to the top 5 could roughly triple its 214 clicks.",
  },
  {
    assistant: "Claude Code",
    logo: "/apps/claude-code.svg",
    question: "Which landing pages bring the most GA4 key events?",
    tool: "get_google_analytics_breakdown",
    answer: "/pricing leads with 148 key events from 2,310 sessions. /features/forms is second with 96, at a higher 5.1% rate.",
  },
];
