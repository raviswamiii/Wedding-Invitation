import type { Metadata } from "next";
import { wedding } from "@/data/wedding";
import { bodyFont, capsFont, displayFont, scriptFont } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(wedding.site.url),
  title: wedding.site.title,
  description: wedding.site.description,
  openGraph: {
    title: wedding.site.title,
    description: wedding.site.description,
    type: "website",
    locale: wedding.site.locale,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const { envelopePortrait, envelopeLandscape } = wedding.images;
  return (
    <html
      lang={wedding.site.language}
      className={`${displayFont.variable} ${bodyFont.variable} ${capsFont.variable} ${scriptFont.variable}`}
    >
      <head>
        {/* The envelope painting is fetched first (only the one this screen shape uses), so the envelope is the
            very first thing on screen; InvitationCover shows these exact files. */}
        <link
          rel="preload"
          as="image"
          href={envelopePortrait.src}
          media="(orientation: portrait)"
          fetchPriority="high"
        />
        <link
          rel="preload"
          as="image"
          href={envelopeLandscape.src}
          media="(orientation: landscape)"
          fetchPriority="high"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
