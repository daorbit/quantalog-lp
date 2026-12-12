import { IconArrowUpRight } from "@tabler/icons-react";
import { CodeCard } from "../code-card";
import { McpUrlField } from "./mcp-url-field";
import { mcpUrl, type AiTool } from "./ai-tools";

function SetupLink({ label, href }: { label: string; href: string }) {
  const web = href.startsWith("https://");
  return (
    <a
      href={href}
      target={web ? "_blank" : undefined}
      rel={web ? "noopener noreferrer" : undefined}
      className="inline-flex items-center gap-1 text-[14px] font-medium text-accent hover:underline hover:underline-offset-4"
    >
      {label}
      <IconArrowUpRight className="h-4 w-4" />
    </a>
  );
}

export function AiToolGuide({ tool }: { tool: AiTool }) {
  const url = mcpUrl(tool.id);
  const link = tool.install ? { label: tool.install.label, href: tool.install.href(url) } : tool.open;

  return (
    <div className="min-w-0 space-y-5">
      <div>
        <p className="mb-2 text-[13px] font-medium text-fg-muted">Your {tool.name} connector URL</p>
        <McpUrlField url={url} />
        <p className="mt-2 text-[12px] text-fg-faint">One URL for all your workspaces. You pick which ones when you sign in.</p>
      </div>

      {tool.setup && <CodeCard filename={tool.setup.file} code={tool.setup.snippet(url)} />}

      <ol className="space-y-2.5">
        {tool.steps.map((step, i) => (
          <li key={step} className="flex gap-3 text-[14px] leading-relaxed text-fg">
            <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent/10 text-[11px] font-semibold text-accent">
              {i + 1}
            </span>
            {step}
          </li>
        ))}
      </ol>

      {(link || tool.note) && (
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border pt-4">
          {link && <SetupLink label={link.label} href={link.href} />}
          {tool.note && <p className="text-[12px] text-fg-faint">{tool.note}</p>}
        </div>
      )}
    </div>
  );
}
