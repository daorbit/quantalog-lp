export type AssistantChat = {
  assistant: string;
  logo: string;
  question: string;
  tool: string;
  answer: string;
};

export const ASSISTANT_CHATS: AssistantChat[] = [
  {
    assistant: "Claude",
    logo: "/brands/claude.svg",
    question: "Which of my forms got the most leads this month?",
    tool: "list_forms",
    answer: "Your Contact form leads with 182 responses, up 34% on last month. Demo request is second with 96.",
  },
  {
    assistant: "ChatGPT",
    logo: "/brands/openai-chatgpt.svg",
    question: "How many bookings do I have this week?",
    tool: "get_booking_summary",
    answer: "You have 11 bookings this week. Thursday is the busiest, with 4 calls between 10:00 and 15:00.",
  },
  {
    assistant: "Claude",
    logo: "/brands/claude.svg",
    question: "Summarise my website traffic for the last 7 days.",
    tool: "get_analytics_summary",
    answer: "9,204 visitors, up 22%. Google sent 41% of them, and /pricing was the most visited page.",
  },
  {
    assistant: "Claude Code",
    logo: "/apps/claude-code.svg",
    question: "Which pages lost the most Google search clicks this month?",
    tool: "get_search_console_breakdown",
    answer: "/blog/pricing-guide fell from 412 to 198 clicks, and /features/forms lost 31%. Both slipped below position 8.",
  },
  {
    assistant: "Cursor",
    logo: "/apps/cursor.svg",
    question: "Compare GA4 users across my two workspaces for the last 28 days.",
    tool: "get_google_analytics_overview",
    answer: "Acme Store had 18,240 users, up 12%. Acme Blog had 6,915, down 4%, mostly from fewer organic sessions.",
  },
];
