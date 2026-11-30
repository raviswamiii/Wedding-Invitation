import type { WeddingData } from "@/types/wedding";

/** Demo content for this invitation. Change client details in this file only. */
export const wedding: WeddingData = {
  couple: {
    partnerOne: "Aanya",
    partnerTwo: "Reyansh",
  },
  locale: "en-GB",
  timeZone: "Europe/Rome",
  weddingDate: "2027-09-25T16:30:00+02:00",
  invitation: {
    introduction: "With our families, we invite you to share a weekend by the sea.",
    closingMessage: "We hope the coast, the company, and the little moments stay with you.",
  },
  story: {
    heading: "A little place, a lot of heart",
    paragraphs: [
      "Some of our happiest days have been spent wandering without a plan, finding a view worth stopping for, and staying a little longer than we meant to.",
      "For our wedding, we wanted to bring our favourite people to a place that feels just like that: warm, unhurried, and close to the water.",
    ],
  },
  venue: {
    name: "A weekend in Positano",
    locality: "Positano",
    region: "Amalfi Coast",
    country: "Italy",
    travelNotes: [
      "The celebrations are set across the weekend; please allow time for the coastal roads.",
      "Comfortable shoes are a good idea on the town’s steps and lanes.",
      "Arrival and accommodation notes will be shared with the final guest details.",
    ],
  },
  events: [
    {
      id: "welcome-evening",
      date: "2027-09-24T19:00:00+02:00",
      title: "Welcome Evening",
      description: "A first toast together as the sun slips behind the coast.",
      marker: "The evening before",
      day: "before",
    },
    {
      id: "ceremony",
      date: null,
      title: "The Ceremony",
      description: "A heartfelt ceremony with the sea just beyond the terrace.",
      marker: "The main moment",
      day: "wedding",
    },
    {
      id: "dinner",
      date: "2027-09-25T19:30:00+02:00",
      title: "Dinner & Dancing",
      description: "Long-table dinner, a few speeches, and a very full dance floor.",
      marker: "After the vows",
      day: "wedding",
    },
    {
      id: "farewell-brunch",
      date: "2027-09-26T10:30:00+02:00",
      title: "Farewell Brunch",
      description: "One last coffee, one last view, and a slow goodbye.",
      marker: "The morning after",
      day: "after",
    },
  ],
};
