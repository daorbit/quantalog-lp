"use client";

import { useState, type ReactNode } from "react";
import { SegmentedControl } from "../segmented-control";
import { AiToolGuide } from "./ai-tool-guide";
import { AI_TOOLS, type AiToolId } from "./ai-tools";

const OPTIONS = AI_TOOLS.map((tool) => ({
  value: tool.id,
  label: (
    <>
      <img src={tool.logo} alt="" width={18} height={18} className="h-4.5 w-4.5 rounded-[5px]" />
      {tool.name}
    </>
  ),
}));

export function AiToolSetup({ aside }: { aside: ReactNode }) {
  const [id, setId] = useState<AiToolId>("claude");
  const tool = AI_TOOLS.find((t) => t.id === id) ?? AI_TOOLS[0];

  return (
    <div>
      <div className="scrollbar-hidden -mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
        <SegmentedControl<AiToolId> label="AI tool" options={OPTIONS} value={id} onChange={setId} className="mx-auto w-max" />
      </div>

      <div className="mt-10 grid items-start gap-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-20">
        <AiToolGuide tool={tool} />
        <div className="hidden min-w-0 lg:block lg:pt-2">{aside}</div>
      </div>
    </div>
  );
}
