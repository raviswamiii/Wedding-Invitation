/** An image stored in the /public folder. */
export interface ImageAsset {
  src: string;
  alt: string;
}

export interface SizedImageAsset extends ImageAsset {
  width: number;
  height: number;
}

export interface Partner {
  firstName: string;
  lastName: string;
  parents: string;
}

export interface Venue {
  name: string;
  address: string;
}

export interface WeddingEvent {
  id: string;
  name: string;
  /** ISO 8601 date and time with the local numeric UTC offset. */
  start: string;
}

export type InfoIconKind = "weather" | "attire" | "stay" | "travel";

export interface WeddingData {
  site: {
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
  };
  weddingDate: string;
  images: {
    opening: {
      mistyMountains: ImageAsset;
      shikharaSmall: SizedImageAsset;
      brassBell: SizedImageAsset;
    };
  };
  hero: {
    preface: string;
    connectorWord: string;
  };
  events: {
    items: WeddingEvent[];
  };
  venueSection: {
    venue: Venue;
    mapLabel: string;
  };
  countdown: {
    title: string;
    units: {
      days: string;
      hours: string;
      minutes: string;
      seconds: string;
    };
    doneLabel: string;
  };
  invitationContent: {
    backgroundAspectRatio: string;
    contentWidth: string;
    contentTop: string;
    sectionSpacing: string;
  };
}
