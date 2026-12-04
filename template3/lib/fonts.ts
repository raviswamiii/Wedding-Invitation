import {
  Cormorant_Garamond,
  EB_Garamond,
  Marcellus,
  Pinyon_Script,
} from "next/font/google";

/** Regal editorial serif for names, temple titles, and section headings. */
export const displayFont = Cormorant_Garamond({
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--nf-display",
  display: "swap",
});

/** Warm readable book serif for invitation body copy. */
export const bodyFont = EB_Garamond({
  weight: ["400", "500"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--nf-body",
  display: "swap",
});

/** Classic Roman small-caps for labels, timings, and dates. */
export const capsFont = Marcellus({
  weight: "400",
  subsets: ["latin"],
  variable: "--nf-caps",
  display: "swap",
});

/** Delicate cursive script for "weds" and intimate flourishes. */
export const scriptFont = Pinyon_Script({
  weight: "400",
  subsets: ["latin"],
  variable: "--nf-script",
  display: "swap",
});
