import {
  Cormorant_Garamond,
  EB_Garamond,
  Marcellus,
  Pinyon_Script,
} from "next/font/google";

/** Classic editorial wedding serif for couple names and section titles. */
export const displayFont = Cormorant_Garamond({
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--nf-display",
  display: "swap",
});

/** Warm literary book serif for invitation body copy. */
export const bodyFont = EB_Garamond({
  weight: ["400", "500"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--nf-body",
  display: "swap",
});

/** Refined Roman small-cap lettering for dates, labels, and venue tags. */
export const capsFont = Marcellus({
  weight: "400",
  subsets: ["latin"],
  variable: "--nf-caps",
  display: "swap",
});

/** Natural dip-pen script for couple signatures and delicate monograms. */
export const scriptFont = Pinyon_Script({
  weight: "400",
  subsets: ["latin"],
  variable: "--nf-script",
  display: "swap",
});
