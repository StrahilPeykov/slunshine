import type { Metadata } from "next";
import { AnalyticsPreference } from "@/components/analytics-preference";
import { artistLinks } from "@/content/site-content";

const title = "Privacy & analytics | Ally";
const description = "Choose whether to share listening and site performance statistics with Ally.";
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/privacy" },
  openGraph: { title, description, url: "/privacy" },
  twitter: { card: "summary", title, description },
};

export default function Privacy() {
  return (
    <main id="main-content" className="privacy-page">
      {/* A full navigation isolates the preference page from the analytics scripts on the homepage. */}
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a href="/">Back to Ally</a>
      <h1>Privacy &amp; analytics</h1>
      <p>You can watch the teaser, listen to releases and contact Ally with analytics switched off. If you opt in, these are the measurements you share.</p>
      <h2>Music and booking</h2>
      <p>PostHog counts visits, teaser starts and finishes, and clicks on listening, social and booking links. A random ID connects actions from one page load. Events can include the referring platform and whether a link came from a bio, story or description.</p>
      <h2>Traffic and performance</h2>
      <p>Vercel Web Analytics counts visits and reports details such as referring sites, device type and approximate location. Vercel Speed Insights measures how quickly the page loads and responds. Vercel also hosts this site and receives the connection information needed to deliver it.</p>
      <h2>Your choice</h2>
      <p>Optional measurement starts with your consent. This browser remembers your choice until you switch it off here or clear site data. Withdrawing consent stops future measurement.</p>
      <AnalyticsPreference />
      <h2>Privacy questions</h2>
      <p>For questions about your data, or to ask for access or deletion, contact Ally (Alexandrina Kushinchanova) at <a href={artistLinks.email}>{artistLinks.email.slice(7)}</a>. You can also contact your local data protection authority.</p>
      <p>For details about how the providers handle and retain data, see <a href="https://posthog.com/docs/privacy/data-storage">PostHog’s data storage guide</a> and <a href="https://vercel.com/docs/analytics/privacy-policy">Vercel’s analytics privacy guide</a>.</p>
    </main>
  );
}
