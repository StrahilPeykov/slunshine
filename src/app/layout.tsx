import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { release, siteMetadata } from "@/content/site-content";
import "./globals.css";

const description = release.listenUrl
  ? `Listen to ${release.title} (${release.transliteration}), the debut single from Ally. Out now.`
  : `Watch the teaser for ${release.transliteration}, the debut single from Bulgarian artist Ally (Alexandrina Kushinchanova). ${release.timing}.`;
const shareImage = {
  url: "/release/ally-blue-drapes-share.jpg",
  width: 1200,
  height: 630,
  alt: "Ally in a white dress framed by translucent blue drapes",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteMetadata.siteUrl),
  title: siteMetadata.title,
  description,
  icons: { icon: { url: "/favicon.png", type: "image/png", sizes: "96x96" } },
  authors: [{ name: siteMetadata.author }],
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", siteName: "Ally", title: siteMetadata.title, description, images: [shareImage] },
  twitter: { card: "summary_large_image", title: siteMetadata.title, description, images: [shareImage] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
