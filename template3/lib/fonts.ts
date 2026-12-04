import {
  Cormorant_Garamond,
  EB_Garamond,
  Manrope,
  Pinyon_Script,
} from "next/font/google";

/** Regal high-contrast editorial serif for couple names and temple headings. */
export const displayFont = Cormorant_Garamond({
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--nf-display",
  display: "swap",
});

/** Warm literary serif for invitation prose and ceremonies. */
export const bodyFont = EB_Garamond({
  weight: ["400", "500"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--nf-body",
  display: "swap",
});

/** Clean modern secondary sans-serif for timings, dates, and subtle metadata. */
export const capsFont = Manrope({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--nf-caps",
  display: "swap",
});

/** Delicate cursive script for connecting word ("weds") and signatures. */
export const scriptFont = Pinyon_Script({
  weight: "400",
  subsets: ["latin"],
  variable: "--nf-script",
  display: "swap",
});
