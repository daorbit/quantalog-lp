"use client";

import { IconCheck, IconCopy } from "@tabler/icons-react";
import { useCopyText } from "../use-copy-text";
import { track } from "@/lib/track";

export function McpUrlField({ url }: { url: string }) {
  const { copied, copy } = useCopyText();

  const onCopy = async () => {
    if (await copy(url)) track("mcp_url_copied", { url });
  };

  return (
    <div className="flex items-center gap-2 rounded-[10px] border border-border bg-bg-subtle py-1.5 pl-3.5 pr-1.5">
      <code translate="no" className="min-w-0 flex-1 truncate font-mono text-[13px] text-fg">
        {url}
      </code>
      <button
        type="button"
        onClick={onCopy}
        className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg bg-cta px-3 text-[13px] font-medium text-cta-fg transition-colors hover:bg-cta-hover"
      >
        {copied ? <IconCheck className="h-3.5 w-3.5" /> : <IconCopy className="h-3.5 w-3.5" />}
        {copied ? "Copied" : "Copy URL"}
      </button>
    </div>
  );
}
