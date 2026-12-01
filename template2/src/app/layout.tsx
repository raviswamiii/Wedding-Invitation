import type { Metadata } from "next";
import { wedding } from "@/data/wedding";
import { coupleName, venueLocation } from "@/lib/wedding";
import "./globals.css";

export const metadata: Metadata = {
  title: `${coupleName(wedding.couple)} — Wedding Invitation`,
  description: `Join ${coupleName(wedding.couple)} in ${venueLocation(wedding.venue)} for a celebration by the sea.`,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang={wedding.locale}>
      <body>{children}</body>
    </html>
  );
}
