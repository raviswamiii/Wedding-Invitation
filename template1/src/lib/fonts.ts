import { Cormorant_Garamond, EB_Garamond, Marcellus } from "next/font/google";

/** Elegant serif for names and headings. Easy to read, not calligraphy. */
export const displayFont = Cormorant_Garamond({
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--nf-display",
  display: "swap",
});

/** Readable book serif for body text. */
export const bodyFont = EB_Garamond({
  weight: ["400", "500"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--nf-body",
  display: "swap",
});

/** Classic Roman capitals for small labels. */
export const capsFont = Marcellus({
  weight: "400",
  subsets: ["latin"],
  variable: "--nf-caps",
  display: "swap",
});
