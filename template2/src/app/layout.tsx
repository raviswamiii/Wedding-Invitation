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
  return (
    <html
      lang={wedding.site.language}
      className={`${displayFont.variable} ${bodyFont.variable} ${capsFont.variable} ${scriptFont.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
