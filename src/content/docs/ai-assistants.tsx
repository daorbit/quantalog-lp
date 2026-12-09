import type { Doc } from "@/lib/docs";
import { H2, H3, P, Ul, Li, Callout, Code, A, Pre } from "@/components/prose";

function Body() {
  return (
    <>
      <P>
        Quantalog connects to <b>Claude</b> and <b>ChatGPT</b>, so you can ask
        about your forms, leads, bookings and website traffic in plain language
        — &quot;how many leads came in from the pricing form this week?&quot; —
        and get an answer from your own data instead of a link to a dashboard.
        It can also keep your <b>Tasks</b> board and <b>Notes</b> up to date:
        &quot;add a task for Priya to call back the three newest leads&quot;.
      </P>
      <P>
        One connection can cover <b>every workspace you belong to</b>, or just
        one: you choose on the Quantalog sign-in screen. With all workspaces,
        the assistant first lists them, then reads from the one you ask about,
        and workspaces you join later are included too. The assistant can look
        things up, and it can add and update tasks and your notes. It cannot
        delete anything, and it cannot change forms, responses, settings or
        anything else in Quantalog.
      </P>

      <H2 id="connector-url">The connector URL</H2>
      <P>
        Every assistant and developer tool uses this address. In the dashboard,
        click <b>Connect AI tools</b> at the bottom of the sidebar (or open{" "}
        <b>Apps</b> and pick the tool) to copy the URL for your workspace,
        along with setup steps for each tool.
      </P>
      <Pre label="Connector URL">{"https://quantalog-be.daorbit.in/mcp/claude"}</Pre>
      <P>
        The last part names the tool (<Code>claude</Code>, <Code>chatgpt</Code>,{" "}
        <Code>claude-code</Code>, <Code>codex</Code>, <Code>gemini</Code>,{" "}
        <Code>cursor</Code>, <Code>vscode</Code> or <Code>windsurf</Code>) so
        the dashboard can show which tool is connected. The URL is the same for
        all your workspaces. Older URLs that include a workspace id keep
        working for that one workspace.
      </P>
      <P>
        It speaks the open <A href="https://modelcontextprotocol.io">Model Context Protocol</A>{" "}
        (MCP), which is how both assistants talk to outside apps.
      </P>

      <H2 id="claude">Connect Claude</H2>
      <Ul>
        <Li>
          In Claude, open <b>Settings → Connectors</b>.
        </Li>
        <Li>
          Choose <b>Add custom connector</b>, name it <Code>Quantalog</Code> and
          paste the connector URL.
        </Li>
        <Li>
          Click <b>Connect</b>. A Quantalog page opens: sign in, pick the
          workspace and click <b>Allow access</b>.
        </Li>
        <Li>You land back in Claude, connected. Ask away.</Li>
      </Ul>
      <P>
        This works in Claude on the web, the desktop app and mobile. On Team and
        Enterprise plans an owner may need to add the connector for the
        organisation first.
      </P>

      <H2 id="chatgpt">Connect ChatGPT</H2>
      <Ul>
        <Li>
          In ChatGPT, open <b>Settings → Apps &amp; Connectors → Advanced</b>{" "}
          and turn on <b>Developer mode</b>.
        </Li>
        <Li>
          Back in <b>Apps &amp; Connectors</b>, choose <b>Create</b>, name it{" "}
          <Code>Quantalog</Code>, paste the connector URL and choose{" "}
          <b>OAuth</b> for authentication.
        </Li>
        <Li>
          Click <b>Connect</b>, sign in to Quantalog, pick the workspace and
          click <b>Allow access</b>.
        </Li>
        <Li>
          In a new chat, add Quantalog from the <b>+</b> menu and ask your
          question.
        </Li>
      </Ul>
      <Callout>
        Custom connectors need a ChatGPT plan that includes developer mode — Plus,
        Pro, Business or Enterprise. ChatGPT renames these menus from time to
        time; if a label differs, look for <b>Connectors</b> or <b>Apps</b> in
        Settings.
      </Callout>

      <H2 id="developer-tools">Connect a developer tool</H2>
      <P>
        Claude Code, Codex, Gemini CLI, Cursor, VS Code (GitHub Copilot) and
        Windsurf connect the same way. Copy the URL from{" "}
        <b>Connect AI tools</b>, add it to the tool, then sign in to Quantalog
        in the browser tab that opens and click <b>Allow access</b>.
      </P>
      <H3 id="claude-code">Claude Code</H3>
      <Pre label="Terminal">{"claude mcp add --transport http quantalog <your URL>"}</Pre>
      <P>
        Start Claude Code, type <Code>/mcp</Code>, pick <Code>quantalog</Code>{" "}
        and choose <b>Authenticate</b>.
      </P>
      <H3 id="codex">Codex</H3>
      <Pre label="Terminal">{"codex mcp add quantalog --url <your URL>\ncodex mcp login quantalog"}</Pre>
      <H3 id="gemini-cli">Gemini CLI</H3>
      <Pre label="Terminal">{"gemini mcp add --transport http quantalog <your URL>"}</Pre>
      <P>
        Start Gemini CLI and type <Code>/mcp auth quantalog</Code>.
      </P>
      <H3 id="cursor">Cursor</H3>
      <P>
        Click <b>Add to Cursor</b> in the dashboard, or add the server to{" "}
        <Code>~/.cursor/mcp.json</Code>, then click <b>Connect</b> next to it in
        Cursor&apos;s MCP settings.
      </P>
      <Pre label="~/.cursor/mcp.json">{'{\n  "mcpServers": {\n    "quantalog": { "url": "<your URL>" }\n  }\n}'}</Pre>
      <H3 id="vscode">VS Code</H3>
      <P>
        Click <b>Add to VS Code</b> in the dashboard, or add the server to{" "}
        <Code>.vscode/mcp.json</Code>. Start it, allow the sign-in, and use it
        from Copilot Chat in agent mode.
      </P>
      <Pre label=".vscode/mcp.json">{'{\n  "servers": {\n    "quantalog": { "type": "http", "url": "<your URL>" }\n  }\n}'}</Pre>
      <H3 id="windsurf">Windsurf</H3>
      <Pre label="~/.codeium/windsurf/mcp_config.json">{'{\n  "mcpServers": {\n    "quantalog": { "serverUrl": "<your URL>" }\n  }\n}'}</Pre>
      <P>Refresh the MCP servers in Cascade and choose <b>Sign in</b>.</P>

      <H2 id="what-it-can-read">What the assistant can read</H2>
      <P>
        The consent screen lists exactly what you are granting. Everything is
        limited to the workspace you picked there.
      </P>
      <Ul>
        <Li>
          <b>Workspace</b> — its name, your role and the sites it tracks.
        </Li>
        <Li>
          <b>Forms</b> — each form&apos;s status, questions, views, responses and
          completion rate.
        </Li>
        <Li>
          <b>Responses and leads</b> — answers labelled by question, pipeline
          stage, lead score, tags and traffic source, plus a pipeline summary.
          Uploaded files and signatures are noted, never sent.
        </Li>
        <Li>
          <b>Bookings</b> — how many slots were booked and the upcoming times. No
          attendee details.
        </Li>
        <Li>
          <b>Website analytics</b> — visitors, pageviews, sessions, bounce rate,
          top pages, referrers, countries and devices. Your plan&apos;s date
          ranges still apply.
        </Li>
        <Li>
          <b>Google Analytics (GA4)</b> — when a GA4 property is connected in{" "}
          <b>Apps</b>: users, sessions, views, engagement and key events for any
          date range with the previous period, breakdowns by source, campaign,
          page, event, country or device, and realtime users.
        </Li>
        <Li>
          <b>Google Search Console</b> — when a property is linked: clicks,
          impressions, CTR and position with the previous period, queries,
          pages, countries and devices, and opportunities such as quick wins
          and falling pages. Your plan&apos;s search history limit applies.
        </Li>
        <Li>
          <b>Tasks</b> — the board&apos;s columns, every task&apos;s status,
          priority, assignees, dates, labels and checklist, and the members
          tasks can be assigned to.
        </Li>
        <Li>
          <b>Notes</b> — your own personal notes. Notes are private to you, so
          the assistant never sees a teammate&apos;s notes.
        </Li>
      </Ul>
      <P>
        Results come back a page at a time — at most 25 responses, forms, tasks
        or notes per request — so the assistant asks for more only when it
        needs them.
      </P>

      <H2 id="what-it-can-change">What the assistant can change</H2>
      <Ul>
        <Li>
          <b>Tasks</b> — create tasks and update them: title, notes, status,
          priority, column, assignees, start and due dates, labels, checklist
          and subtasks. Marking a task done completes it. Assigned teammates
          get the usual notification. This needs the <b>editor</b> role or
          above.
        </Li>
        <Li>
          <b>Notes</b> — create notes and update their title, text, colour and
          pin.
        </Li>
      </Ul>
      <Callout>
        Nothing can be deleted through the assistant. The Tasks or Notes app
        must be turned on in <b>Apps</b>, and your plan&apos;s task limit still
        applies. Each connection can make up to 20 changes a minute.
      </Callout>
      <P>
        Connections made before tasks, notes, Google Analytics or Search
        Console were added keep their old permissions. To add the new ones,
        disconnect and connect again.
      </P>

      <H2 id="try-asking">Things to ask</H2>
      <Ul>
        <Li>Which of my forms got the most responses this month?</Li>
        <Li>Show my 10 newest leads from the contact form.</Li>
        <Li>How many leads are still in the &quot;new&quot; stage?</Li>
        <Li>How many bookings are coming up this week?</Li>
        <Li>Summarise my website traffic for the last 7 days and compare it with the week before.</Li>
        <Li>Which campaigns brought the most sessions in Google Analytics last month?</Li>
        <Li>Which pages lost the most Google search clicks this month?</Li>
        <Li>What tasks are due this week, and which are assigned to me?</Li>
        <Li>Create a task to follow up with each lead in the &quot;qualified&quot; stage.</Li>
        <Li>Mark task #12 as done and add a checklist to #14.</Li>
        <Li>Save these meeting notes as a pinned note.</Li>
      </Ul>

      <H2 id="security">Security and privacy</H2>
      <Ul>
        <Li>
          <b>Your login stays with Quantalog.</b> You sign in on a Quantalog
          page; the assistant never sees your password, and your 2FA still
          applies.
        </Li>
        <Li>
          <b>Short-lived, revocable access.</b> The assistant gets a token that
          lasts an hour and is renewed only while the connection is active.
          Tokens are stored as one-way hashes.
        </Li>
        <Li>
          <b>Roles are checked on every request.</b> If you are removed from the
          workspace, the connection stops working immediately — it does not wait
          for a token to expire.
        </Li>
        <Li>
          <b>Visible in the audit log.</b> Connecting and disconnecting an AI app
          both appear in the workspace&apos;s audit log.
        </Li>
        <Li>
          <b>Rate limited.</b> Each connection can make up to 60 requests a
          minute, and up to 20 of those can be changes.
        </Li>
      </Ul>
      <P>
        What the assistant does with the answers is governed by that
        assistant&apos;s own privacy terms — Anthropic&apos;s for Claude and
        OpenAI&apos;s for ChatGPT.
      </P>

      <H2 id="disconnect">Disconnecting</H2>
      <P>
        In the dashboard, click <b>Connect AI tools</b> in the sidebar, choose
        the tool, and click <b>Disconnect</b> next to the connection. Access
        ends at once. Removing the connector inside the tool also stops it on
        their side.
      </P>

      <H2 id="troubleshooting">Troubleshooting</H2>
      <H3 id="link-expired">&quot;This link has expired&quot;</H3>
      <P>
        The Quantalog sign-in page is valid for 10 minutes and works once. Start
        the connection again from Claude or ChatGPT.
      </P>
      <H3 id="not-available">&quot;Use your own account&quot;</H3>
      <P>
        Assistants can&apos;t be connected from the live demo or while support
        is viewing your account. Sign in as yourself.
      </P>
      <H3 id="no-data">The assistant says it found nothing</H3>
      <P>
        Check it is connected to the workspace you meant — the consent screen
        and <b>Apps → Claude</b> or <b>Apps → ChatGPT</b> both name it. To switch
        workspace, disconnect and connect again.
      </P>
      <H3 id="rate-limited">&quot;Rate limit reached&quot;</H3>
      <P>Wait a minute and ask again.</P>
    </>
  );
}

export const aiAssistants: Doc = {
  slug: "ai-assistants",
  title: "Claude, ChatGPT & AI tools",
  description:
    "Connect Claude, ChatGPT, Claude Code, Codex, Gemini CLI, Cursor, VS Code or Windsurf to a workspace to ask about your forms, leads, bookings and traffic, and to add and update tasks and notes. Revocable at any time.",
  category: "Getting started",
  order: 7,
  Body,
};
