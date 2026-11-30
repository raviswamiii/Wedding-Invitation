export interface Couple {
  partnerOne: string;
  partnerTwo: string;
}

export interface Celebration {
  id: string;
  /** `null` means use the canonical weddingDate in WeddingData. */
  date: string | null;
  title: string;
  description: string;
  marker: string;
  day: "before" | "wedding" | "after";
}

export interface Venue {
  name: string;
  locality: string;
  region: string;
  country: string;
  travelNotes: string[];
}

export interface WeddingData {
  couple: Couple;
  locale: string;
  timeZone: string;
  weddingDate: string;
  invitation: {
    introduction: string;
    closingMessage: string;
  };
  story: {
    heading: string;
    paragraphs: string[];
  };
  venue: Venue;
  events: Celebration[];
}
