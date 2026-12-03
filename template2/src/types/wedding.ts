/** An image stored in the /public folder. */
export interface ImageAsset {
  /** Path from /public, for example "/images/sections/venue-lake.webp". */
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
  /** What Google Maps should search for, usually the venue name plus the city. */
  mapQuery: string;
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
  /** Soft glow of colour behind this event's name, any CSS colour, for example "#e3b23c". */
  wash: string;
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
  /** Main wedding moment, shown in the hero. */
  weddingDate: string;
  /** City and region shown on the invitation card. */
  location: string;
  images: {
    /** Frangipani spray (transparent), tucked around the countdown and thank-you cards. */
    frangipani: ImageAsset;
    /** Wide painted panorama across the top of the countdown. */
    countdownView: ImageAsset;
    /** Arched painting over the celebrations. */
    eventsArch: ImageAsset;
    /** Painting filling one half of the venue section (cropped to fit). */
    venueView: ImageAsset;
    /** Painting behind the thank-you card on wide screens. */
    closingView: ImageAsset;
    /** Painting behind the thank-you card on tall screens (phones). */
    closingViewTall: ImageAsset;
    /** Painted envelope front for tall screens (phones). The flap is cut from the same painting. */
    envelopePortrait: ImageAsset;
    /** Painted envelope front for wide screens. */
    envelopeLandscape: ImageAsset;
    /** Painted frame of the invitation card found inside the envelope, tall screens. */
    cardPortrait: ImageAsset;
    /** Painted frame of the invitation card, wide screens. */
    cardLandscape: ImageAsset;
  };
  opening: {
    /** Short prompt shown under the bow until the guest touches the ribbon. */
    tapLabel: string;
    /** Accessible label of the bow (for keyboard and screen-reader users). */
    openLabel: string;
  };
  hero: {
    preface: string;
    invite: string;
    scrollLabel: string;
  };
  countdown: {
    eyebrow: string;
    title: string;
    /** Labels beside or beneath each unit. */
    units: { days: string; hours: string; minutes: string; seconds: string };
    /** Shown instead of the numbers once the wedding has begun. */
    doneLabel: string;
  };
  events: {
    eyebrow: string;
    title: string;
    subtitle: string;
    whenLabel: string;
    whereLabel: string;
    mapLabel: string;
    items: WeddingEvent[];
  };
  venue: {
    eyebrow: string;
    venue: Venue;
    gettingThereLabel: string;
    notes: string[];
    hostingLabel: string;
    mapLabel: string;
  };
  closing: {
    eyebrow: string;
    title: string;
    message: string;
    backToTopLabel: string;
  };
  credits: Credit[];
}
