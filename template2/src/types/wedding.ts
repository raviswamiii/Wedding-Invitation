/** An image stored in the /public folder. */
export interface ImageAsset {
  /** Path from /public, for example "/images/sections/venue-wide.webp". */
  src: string;
  /** Description for screen readers. Use "" for decorative images. */
  alt: string;
  /** Natural width of the file in pixels. */
  width: number;
  /** Natural height of the file in pixels. */
  height: number;
}

export interface Partner {
  firstName: string;
  lastName: string;
}

export interface Venue {
  name: string;
  address: string;
}

export interface WeddingEvent {
  /** Short unique id with no spaces, for example "sangeet". */
  id: string;
  name: string;
  tagline: string;
  /** ISO 8601 date and time with the local numeric UTC offset. */
  start: string;
  end: string;
  venue: Venue;
  description: string;
}

/** One way of reaching the venue, for example { label: "By air", detail: "…" }. */
export interface ArrivalNote {
  label: string;
  detail: string;
}

/** Credit line for an artwork, photo, or texture. */
export interface Credit {
  what: string;
  title: string;
  author: string;
  license: string;
  url: string;
}

export type SectionId = "home" | "countdown" | "events" | "venue" | "closing";

export interface WeddingData {
  site: {
    /** Final website address. Used for link previews on WhatsApp and social apps. */
    url: string;
    title: string;
    description: string;
    /** HTML language code, for example "en". */
    language: string;
    /** Locale for dates, for example "en-IN". */
    locale: string;
    /** Time zone for every date on the site, for example "Asia/Kolkata". */
    timeZone: string;
  };
  couple: {
    partnerOne: Partner;
    partnerTwo: Partner;
    hashtag: string;
  };
  /** Main wedding moment, shown on the invitation card. */
  weddingDate: string;
  /** City and region shown on the invitation card. */
  location: string;
  images: {
    /** Painted envelope front for tall screens (phones). The flap is cut from the same painting. */
    envelopePortrait: ImageAsset;
    /** Painted envelope front for wide screens. */
    envelopeLandscape: ImageAsset;
    /** Painting around the invitation card, tall screens. */
    cardPortrait: ImageAsset;
    /** Painting around the invitation card, wide screens. */
    cardLandscape: ImageAsset;
    /** Wide painting above the countdown. */
    countdownView: ImageAsset;
    /** Lake panorama (island palace, hills) fading up from the foot of the wedding days. */
    eventsLake: ImageAsset;
    /** Wide painting of the venue. */
    venueView: ImageAsset;
    /** Painting behind the thank-you card on wide screens. */
    closingView: ImageAsset;
    /** Painting behind the thank-you card on tall screens (phones). */
    closingViewTall: ImageAsset;
    /** Painted leaf sprig (transparent) inside the cards' top-left corner, running down the left edge. */
    cardLeavesTop: ImageAsset;
    /** Low painted leaf sprig (transparent) inside the cards' bottom corners (mirrored on the right). */
    cardLeavesBottom: ImageAsset;
    /** Small distant bird, a wing-beat sprite sheet of 8 frames side by side (facing right). */
    birdDistant: ImageAsset;
    /** White egret, a wing-beat sprite sheet of 8 frames side by side (facing right). */
    birdEgret: ImageAsset;
  };
  opening: {
    /** Short prompt shown under the bow until the guest touches the ribbon. */
    tapLabel: string;
    /** Accessible label of the bow (for keyboard and screen-reader users). */
    openLabel: string;
  };
  /** Words on the invitation card. */
  hero: {
    preface: string;
    invite: string;
    /** Word before the time in the card's date row, for example "at" (shown as "AT 5:30 PM"). */
    timeLabel: string;
  };
  countdown: {
    eyebrow: string;
    title: string;
    /** Names under each number. */
    units: { days: string; hours: string; minutes: string; seconds: string };
    /** Shown instead of the numbers once the wedding has begun. */
    doneLabel: string;
  };
  events: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: WeddingEvent[];
  };
  venue: {
    eyebrow: string;
    venue: Venue;
    /** How guests reach the venue, shown side by side. */
    arrival: ArrivalNote[];
  };
  closing: {
    eyebrow: string;
    title: string;
    message: string;
  };
  credits: Credit[];
}
