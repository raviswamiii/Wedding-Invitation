import {
  Ballet,
  Bodoni_Moda,
  Cormorant_Garamond,
  EB_Garamond,
  Manrope,
  Pinyon_Script,
} from "next/font/google";

/** High-contrast Didone display serif for the hero couple names lockup. */
export const heroFont = Bodoni_Moda({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--nf-hero",
  display: "swap",
});

/** Flowing calligraphy reserved for the hero's connecting word. */
export const heroScriptFont = Ballet({
  weight: "400",
  subsets: ["latin"],
  variable: "--nf-hero-script",
  display: "swap",
});

/** Regal high-contrast editorial serif for section headings and invitation details. */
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
