export interface Couple {
  partnerOne: string;
  partnerTwo: string;
}

export interface Celebration {
  id: string;
  /** `null` uses the canonical weddingDate from WeddingData. */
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
  images: {
    coast: string;
    coastDescription: string;
    flower: string;
    flowerDescription: string;
  };
  invitation: {
    introduction: string;
    closingMessage: string;
    coverHint: string;
    ceremonyLine: string;
  };
  story: {
    heading: string;
    paragraphs: string[];
  };
  venue: Venue;
  events: Celebration[];
  dressCode: {
    title: string;
    description: string;
    notes: string[];
  };
  stays: Array<{
    name: string;
    type: string;
    details: string;
    location: string;
    link: string;
  }>;
  gift: {
    message: string;
    bankName: string;
    accountNumber: string;
    routing: string;
  };
  rsvp: {
    email: string;
    deadline: string;
    events: string[];
    note: string;
  };
}
