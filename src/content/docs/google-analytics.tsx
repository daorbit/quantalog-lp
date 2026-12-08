import type { Doc } from "@/lib/docs";
import { H2, P, Ul, Li, Callout } from "@/components/prose";

function Body() {
  return (
    <>
      <P>
        Connect <b>Google Analytics 4</b> to see your GA4 numbers as widgets on
        Home and in any dashboard, right next to your Quantalog analytics.
        Quantalog only reads your reports; it never changes your GA4 property.
      </P>

      <H2 id="connecting">Connecting Google Analytics</H2>
      <P>
        There is no Google sign-in. Quantalog reads GA4 through its own Google
        email, which you add to your property as a Viewer. Open <b>Apps</b>, find{" "}
        <b>Google Analytics</b> in the <b>Search &amp; SEO</b> group, and copy the
        email shown under <b>Give Quantalog access</b>. Then, in Google Analytics:
      </P>
      <Ul>
        <Li>Pick the GA4 property for your website.</Li>
        <Li>
          Open <b>Admin</b>, then <b>Property access management</b>, and add a
          user.
        </Li>
        <Li>
          Paste the email, choose the <b>Viewer</b> role and press <b>Add</b>.
        </Li>
      </Ul>
      <P>
        Back in Quantalog, paste the <b>property ID</b> (in GA4 under{" "}
        <b>Admin</b>, then <b>Property details</b>) and press{" "}
        <b>Check access</b>. Every Google Analytics widget in the workspace reads
        that property, and you can switch it at any time from the same panel.
      </P>
      <Ul>
        <Li>
          The property needs a web data stream for a website in this workspace.
          Add the website in Quantalog first if it isn&apos;t there yet.
        </Li>
        <Li>A property can be connected to one Quantalog workspace at a time.</Li>
      </Ul>
      <Callout>
        Only workspace admins can connect Google Analytics or change the
        property. Everyone in the workspace sees the widgets. Remove
        Quantalog&apos;s email in GA4 at any time to stop it reading your
        property.
      </Callout>

      <H2 id="board">Your Google Analytics board</H2>
      <P>
        Open <b>Google Analytics</b> in the sidebar. Press <b>Add widget</b>, pick a
        report (channels, source / medium, pages, landing pages, events, countries,
        cities, devices, browsers, age, hour of day and more), choose a metric, and
        show it as a <b>table</b>, <b>bars</b>, <b>donut</b> or <b>columns</b>.
      </P>
      <Ul>
        <Li>Drag a widget by its header and drop it on any side of another widget to place it there.</Li>
        <Li>Drag the gap between widgets to resize them, and the handle under the board to make it taller.</Li>
        <Li>Switch the chart type, expand a widget or remove it from the <b>⋯</b> menu in its header.</Li>
        <Li>The layout is saved for the whole workspace, so everyone sees the same board. Editors and above can change it; <b>Lock layout</b> stops accidental moves.</Li>
      </Ul>

      <H2 id="widgets">Adding the widgets</H2>
      <P>
        Home shows the main GA4 widgets once a property is connected. To add
        more, open a custom dashboard, press <b>Add widgets</b> and open the{" "}
        <b>Google Analytics</b> group.
      </P>
      <Ul>
        <Li>Users, new users, sessions, views, engagement rate, average session and key events, each compared with the period before.</Li>
        <Li>GA4 traffic: users and sessions over time.</Li>
        <Li>Top pages, channels, countries, devices and top key events.</Li>
        <Li>Active now: users on your site in the last 30 minutes.</Li>
      </Ul>
      <P>
        Widgets show the last 7 days, or the last 30 days when Home is set to
        30 days. Days end yesterday, like Google Analytics&apos; own reports,
        and numbers refresh about once an hour.
      </P>

      <H2 id="disconnecting">Disconnecting</H2>
      <P>
        Open <b>Google Analytics</b> in Apps and press <b>Disconnect</b>. The
        saved GA4 numbers are deleted and the widgets ask to connect again. Your
        Google Analytics property is not touched; remove Quantalog&apos;s email
        under Property access management to take its access away completely.
      </P>
    </>
  );
}

export const googleAnalytics: Doc = {
  slug: "google-analytics",
  title: "Google Analytics",
  description: "Give Quantalog Viewer access to your GA4 property and show its users, sessions, top pages and key events as widgets.",
  category: "Tracking",
  order: 13.55,
  Body,
};
