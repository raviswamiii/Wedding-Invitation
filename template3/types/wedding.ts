/** An image stored in the /public folder. */
export interface ImageAsset {
  /** Path from /public, for example "/images/scenes/ram-mandir-hero.webp". */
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
  parents: string;
  bio: string;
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
  dressCode?: string;
}

export type InfoIconKind = "weather" | "attire" | "stay" | "travel";

export interface ThingToKnow {
  id: string;
  icon: InfoIconKind;
  title: string;
  detail: string;
}

/** Credit line for a photo, artwork, or texture. */
export interface Credit {
  what: string;
  title: string;
  author: string;
  license: string;
  url: string;
}

export type SectionId =
  | "home"
  | "invitation"
  | "timeline"
  | "couple"
  | "venue"
  | "countdown"
  | "closing";

export interface WeddingData {
  site: {
    /** Final website address. Used for link previews on WhatsApp and social apps. */
    url: string;
    title: string;
    description: string;
    language: string;
    locale: string;
    timeZone: string;
  };
  couple: {
    partnerOne: Partner;
    partnerTwo: Partner;
    hashtag: string;
  };
  /** Main wedding ceremony ISO timestamp. */
  weddingDate: string;
  /** City and state shown across invitation cards. */
  location: string;
  images: {
    invitationBackground: ImageAsset;
    opening: {
      mistyMountains: ImageAsset;
      shikharaSmall: ImageAsset;
      saffronFlag: ImageAsset;
      floralCorner: ImageAsset;
      brassBell: ImageAsset;
      grandTemple: ImageAsset;
      gardenWingLeft: ImageAsset;
      gardenWingRight: ImageAsset;
      terracottaPlanter: ImageAsset;
      ivoryPathway: ImageAsset;
      brideBack: ImageAsset;
      groomBack: ImageAsset;
    };
    ramMandirHero: ImageAsset;
    toranGarland: ImageAsset;
    courtyardCouple: ImageAsset;
    peacockBridge: ImageAsset;
    floralMandap: ImageAsset;
    coupleCelebration: ImageAsset;
    lotusElephant: ImageAsset;
    ganeshaEmblem: ImageAsset;
    pinkLotus: ImageAsset;
    gallery: ImageAsset[];
  };
  hero: {
    /** Small blessing or preface above names. */
    preface: string;
    /** Connector word between couple names, e.g. "weds". */
    connectorWord: string;
    scrollLabel: string;
  };
  invitation: {
    invocation: string;
    eyebrow: string;
    title: string;
    inviteLine: string;
    message: string;
    sonOfLabel: string;
    daughterOfLabel: string;
    dateLabel: string;
    closingLine: string;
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
  brideAndGroom: {
    eyebrow: string;
    title: string;
    subtitle: string;
    brideLabel: string;
    groomLabel: string;
    wheelCenterLabel: string;
  };
  venueSection: {
    heading: string;
    venue: Venue;
    directionsNote: string;
    mapLabel: string;
    gettingThereLabel: string;
    notes: string[];
  };
  rsvp: {
    heading: string;
    subtitle: string;
    deadline: string;
    email: string;
    nameLabel: string;
    emailLabel: string;
    guestsLabel: string;
    attendanceLabel: string;
    acceptLabel: string;
    declineLabel: string;
    noteLabel: string;
    notePlaceholder: string;
    submitLabel: string;
    confirmedMessage: string;
  };
  thingsToKnow: {
    heading: string;
    items: ThingToKnow[];
  };
  countdown: {
    title: string;
    subtitle: string;
    units: {
      days: string;
      hours: string;
      minutes: string;
      seconds: string;
    };
    doneLabel: string;
  };
  closing: {
    eyebrow: string;
    title: string;
    message: string;
    backToTopLabel: string;
  };
  invitationContent: {
    backgroundAspectRatio: string;
    contentWidth: string;
    contentTop: string;
    sectionSpacing: string;
    animation: {
      enabled: boolean;
      duration: number;
      distance: number;
      start: string;
      ease: string;
      once: boolean;
    };
  };
  credits: Credit[];
}
