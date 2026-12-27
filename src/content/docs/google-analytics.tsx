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
      <P>
        New here? The same two steps are part of signing up, and Home links to them
        until Google Analytics is connected. You don&apos;t need the Quantalog script
        to use GA4.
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
        Open <b>Google Analytics</b> in the sidebar and press <b>Add widget</b>. It asks
        <b>What do you want to know?</b> and lists plain questions, like <i>Where do my
        visitors come from?</i>, <i>Which pages work best?</i> or <i>Is my Google Ads
        spend paying off?</i> Pick one and the widgets that answer it go on your board
        together. Widgets already on the board aren&apos;t added twice.
      </P>
      <P>
        For one particular report, press <b>Browse all widgets</b>. Pick a report
        (channels, source / medium, pages, landing pages, events, countries, cities,
        devices, browsers, age, hour of day and more), choose a metric, and show it as
        a <b>list</b>, <b>table</b>, <b>bars</b>, <b>donut</b> or <b>columns</b>.
        Countries can also show as a <b>map</b>. Lists show each row&apos;s change
        against the period before.
      </P>
      <Ul>
        <Li>Drag a widget by its header and drop it on any side of another widget to place it there.</Li>
        <Li>Drag the gap between widgets to resize them, and the handle under the board to make it taller.</Li>
        <Li>Switch the chart type, edit, expand or remove a widget from the <b>⋯</b> menu in its header.</Li>
        <Li>The layout is saved for the whole workspace, so everyone sees the same board. Editors and above can change it; <b>Lock layout</b> stops accidental moves.</Li>
      </Ul>

      <H2 id="summary">Summary and what changed</H2>
      <P>
        The top of the page sums up the dates you picked in plain sentences: how
        many people visited, how that compares with the period before, and where
        they came from. Under it, <b>What changed</b> shows up to four channels,
        landing pages or countries that rose or fell the most.
      </P>
      <P>
        Click one of those cards, or any row in a list, table, bars or map widget,
        to filter the whole page to it. The filter shows in the bar above the
        board, where you can remove it or clear all filters.
      </P>

      <H2 id="beyond-ga4">What GA4 can&apos;t show you</H2>
      <P>
        Quantalog also has your leads, payments and Search Console data, so the board
        can join them to GA4. Pick <i>Which visits turn into leads and money?</i> in
        <b> Add widget</b>, or find these widgets under <b>Quantalog</b> in
        <b> Browse all widgets</b>:
      </P>
      <Ul>
        {/* <Li><b>Visits to leads and revenue</b>: GA4 sessions for each source beside the leads, customers and revenue it brought, from Lead capture, form payments and Invoicing.</Li> */}
        <Li><b>Visits to leads and revenue</b>: GA4 sessions for each source beside the leads, customers and revenue it brought, from Lead capture and form payments.</Li>
        <Li><b>Landing pages to leads</b>: the same for each landing page, so you can see which pages turn visits into customers.</Li>
        <Li><b>Landing pages in Google Search</b>: GA4 sessions beside Search Console clicks, impressions and average position for each page. Search Console data uses its nearest range, like 7 or 28 days, and the widget says which.</Li>
      </Ul>
      <P>
        Leads and revenue follow the board&apos;s dates. Board filters apply to the GA4
        sessions only. Press <b>Ask Orbit about this</b> under a widget, or <b>Ask Orbit
        what to do</b> beside the summary, and Orbit gets those numbers with your
        question.
      </P>

      <H2 id="custom-reports">Custom reports</H2>
      <P>
        Pick <b>Custom report</b> in <b>Add widget</b> to build your own from any GA4
        field, including the custom dimensions and metrics you created in your property.
        To get going fast, pick a common report such as <b>Views by page</b> or{" "}
        <b>Users by country</b>, then change anything.
      </P>
      <Ul>
        <Li><b>Rows</b>: up to 2 GA4 dimensions, like Country and Device category. Each row is one combination.</Li>
        <Li><b>Numbers</b>: up to 6 GA4 metrics. The first one leads lists and charts; tables show them all. Rows sort highest first by it, or A to Z.</Li>
        <Li><b>Filter</b>: up to 3, like Page path contains <code>/blog</code>. Conditions are is, is not, contains, doesn&apos;t contain, starts with, ends with and regex.</Li>
        <Li><b>Display</b>: name, how many rows, chart type and width. The name fills itself in, like &quot;Views by page path&quot;, until you change it.</Li>
      </Ul>
      <P>
        Some fields can&apos;t be combined in GA4. When that happens the widget says so,
        and you can change it from <b>Edit widget</b>.
      </P>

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
