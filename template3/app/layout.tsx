import type { Metadata } from "next";
import { wedding } from "@/data/wedding";
import {
  bodyFont,
  capsFont,
  displayFont,
  heroFont,
  heroScriptFont,
  scriptFont,
} from "@/lib/fonts";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import "./globals.css";
import "lenis/dist/lenis.css";

export const metadata: Metadata = {
  metadataBase: new URL(wedding.site.url),
  title: wedding.site.title,
  description: wedding.site.description,
  openGraph: {
    title: wedding.site.title,
    description: wedding.site.description,
    type: "website",
    locale: wedding.site.locale,
    images: [
      {
        url: wedding.images.invitationBackground.src,
        width: 1200,
        height: 630,
        alt: wedding.site.title,
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    images: [wedding.images.invitationBackground.src],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={wedding.site.language}
      className={`${heroFont.variable} ${heroScriptFont.variable} ${displayFont.variable} ${bodyFont.variable} ${capsFont.variable} ${scriptFont.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
