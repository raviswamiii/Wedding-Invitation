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

const ogImage = wedding.images.ramMandirHero.src;

export const metadata: Metadata = {
  metadataBase: new URL(wedding.site.url),

  title: wedding.site.title,
  description: wedding.site.description,

  openGraph: {
    title: wedding.site.title,
    description: wedding.site.description,
    url: wedding.site.url,
    siteName: wedding.site.title,
    type: "website",
    locale: wedding.site.locale,
    images: [
      {
        url: ogImage,
        width: 1376,
        height: 768,
        alt: wedding.site.title,
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: wedding.site.title,
    description: wedding.site.description,
    images: [ogImage],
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
