import { TileSection } from "../explore/tile-section";
import { aiItems } from "../explore/explore-items";
import { AiAssistants } from "./ai-assistants";

export function OrbitAi() {
  return (
    <TileSection
      id="orbit-ai"
      eyebrow="Orbit AI & API"
      title="Ask your numbers a question in plain English."
      body="On the Pro plan, type “why did enquiries drop last week?” into Orbit, in the dashboard or Chrome’s side panel, and it answers from your own data. It also drafts your LinkedIn posts, and Claude or ChatGPT can read the same numbers. Building your own product? The Platform API puts Quantalog analytics inside it."
      items={aiItems}
    >
      <AiAssistants />
    </TileSection>
  );
}
