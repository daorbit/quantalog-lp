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
        Open <b>Apps</b>, find <b>Google Analytics</b> in the{" "}
        <b>Search &amp; SEO</b> group and press <b>Connect</b>. A Google window
        asks you to allow Quantalog to see your Google Analytics data. Use a
        Google account that has at least Viewer access to the property.
      </P>
      <P>
        After you sign in, pick the GA4 property to show. If the account can see
        only one property, it is picked for you. Every Google Analytics widget in
        the workspace reads that property, and you can switch it at any time
        from the same panel.
      </P>
      <Callout>
        Only workspace admins can connect Google Analytics or change the
        property. Everyone in the workspace sees the widgets.
      </Callout>

      <H2 id="board">Your Google Analytics board</H2>
      <P>
        Open <b>Google Analytics</b> in the sidebar. Press <b>Add widget</b>, pick a
        report (channels, source / medium, pages, landing pages, events, countries,
        cities, devices, browsers, age, hour of day and more), choose a metric, and
        show it as a <b>table</b>, <b>bars</b>, <b>donut</b> or <b>columns</b>.
      </P>
      <Ul>
        <Li>Drag a widget by its title to move it, drop it on another widget to stack them as tabs, or drop it on an edge to split.</Li>
        <Li>Drag the gap between widgets to resize them.</Li>
        <Li>Switch the metric or the chart type from the widget's header, or expand it to fill the board.</Li>
        <Li>Your layout is saved in this browser. <b>Reset layout</b> brings back the default board.</Li>
      </Ul>

      <H2 id="widgets">Adding the widgets</H2>
      <P>
        On Home, press <b>Customize</b> and open the <b>Google Analytics</b>{" "}
        group. The same widgets are available in custom dashboards.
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
        Google Analytics property is not touched.
      </P>
    </>
  );
}

export const googleAnalytics: Doc = {
  slug: "google-analytics",
  title: "Google Analytics",
  description: "Connect your GA4 property and show its users, sessions, top pages and key events as widgets.",
  category: "Tracking",
  order: 13.55,
  Body,
};
