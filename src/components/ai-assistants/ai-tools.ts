import { site } from "@/lib/site";

export type AiToolId = "claude" | "chatgpt" | "claude-code" | "codex" | "gemini" | "cursor" | "vscode" | "windsurf";

export type AiTool = {
  id: AiToolId;
  name: string;
  logo: string;
  open?: { label: string; href: string };
  install?: { label: string; href: (url: string) => string };
  setup?: { file: string; snippet: (url: string) => string };
  steps: readonly string[];
  note?: string;
};

const SERVER = "quantalog";

const serversJson = (key: string, server: Record<string, string>) =>
  JSON.stringify({ [key]: { [SERVER]: server } }, null, 2);

const SIGN_IN = "Sign in to Quantalog in the browser and choose All workspaces or one workspace.";

export function mcpUrl(tool: AiToolId) {
  return `${site.api}/mcp/${tool}`;
}

export const AI_TOOLS: readonly AiTool[] = [
  {
    id: "claude",
    name: "Claude",
    logo: "/brands/claude.svg",
    open: { label: "Open Claude connectors", href: "https://claude.ai/settings/connectors" },
    steps: [
      "In Claude, open Settings → Connectors.",
      "Choose Add custom connector, name it Quantalog and paste the URL.",
      "Click Connect, sign in to Quantalog and choose All workspaces or one workspace.",
    ],
  },
  {
    id: "chatgpt",
    name: "ChatGPT",
    logo: "/brands/openai-chatgpt.svg",
    open: { label: "Open ChatGPT connectors", href: "https://chatgpt.com/#settings/Connectors" },
    steps: [
      "In ChatGPT, open Settings → Apps & Connectors → Advanced and turn on Developer mode.",
      "Choose Create, name it Quantalog, paste the URL and pick OAuth.",
      "Click Connect, sign in to Quantalog and choose All workspaces or one workspace.",
    ],
    note: "Needs a ChatGPT plan with developer mode, such as Plus, Pro, Business or Enterprise.",
  },
  {
    id: "claude-code",
    name: "Claude Code",
    logo: "/apps/claude-code.svg",
    setup: { file: "Terminal", snippet: (url) => `claude mcp add --transport http ${SERVER} ${url}` },
    steps: ["Run the command in your terminal.", "Start Claude Code, type /mcp, pick quantalog and choose Authenticate.", SIGN_IN],
  },
  {
    id: "codex",
    name: "Codex",
    logo: "/apps/codex.svg",
    setup: { file: "Terminal", snippet: (url) => `codex mcp add ${SERVER} --url ${url}\ncodex mcp login ${SERVER}` },
    steps: ["Run the two commands in your terminal.", SIGN_IN, "Start Codex and ask about your traffic, leads or bookings."],
  },
  {
    id: "gemini",
    name: "Gemini CLI",
    logo: "/apps/gemini.svg",
    setup: { file: "Terminal", snippet: (url) => `gemini mcp add --transport http ${SERVER} ${url}` },
    steps: ["Run the command in your terminal.", "Start Gemini CLI and type /mcp auth quantalog.", SIGN_IN],
  },
  {
    id: "cursor",
    name: "Cursor",
    logo: "/apps/cursor.svg",
    install: {
      label: "Add to Cursor",
      href: (url) => `cursor://anysphere.cursor-deeplink/mcp/install?name=${SERVER}&config=${btoa(JSON.stringify({ url }))}`,
    },
    setup: { file: "~/.cursor/mcp.json", snippet: (url) => serversJson("mcpServers", { url }) },
    steps: ["Click Add to Cursor, or paste the config into ~/.cursor/mcp.json.", "In Cursor, open Settings → MCP and click Connect next to quantalog.", SIGN_IN],
  },
  {
    id: "vscode",
    name: "VS Code",
    logo: "/apps/vscode.svg",
    install: {
      label: "Add to VS Code",
      href: (url) => `vscode:mcp/install?${encodeURIComponent(JSON.stringify({ name: SERVER, type: "http", url }))}`,
    },
    setup: { file: ".vscode/mcp.json", snippet: (url) => serversJson("servers", { type: "http", url }) },
    steps: ["Click Add to VS Code, or paste the config into .vscode/mcp.json.", "Start the quantalog server and choose Allow when VS Code asks to sign in.", SIGN_IN],
  },
  {
    id: "windsurf",
    name: "Windsurf",
    logo: "/apps/windsurf.svg",
    setup: { file: "~/.codeium/windsurf/mcp_config.json", snippet: (url) => serversJson("mcpServers", { serverUrl: url }) },
    steps: ["In Windsurf, open Cascade → MCP servers → View raw config and paste the config.", "Refresh the MCP servers and choose Sign in next to quantalog.", SIGN_IN],
  },
];
