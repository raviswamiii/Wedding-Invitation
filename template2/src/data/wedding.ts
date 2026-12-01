import type { WeddingData } from "@/types/wedding";

/** All invitation and client-specific content lives here. Update one value here. */
export const wedding: WeddingData = {
  couple: {
    partnerOne: "Aanya",
    partnerTwo: "Reyansh",
  },
  locale: "en-GB",
  timeZone: "Europe/Rome",
  weddingDate: "2027-09-25T16:30:00+02:00",
  images: {
    coast: "/images/positano-coast.webp",
    coastDescription: "A colourful hillside and waterfront on the Amalfi Coast",
    flower: "/images/white-rose.webp",
    flowerDescription: "A white rose in soft afternoon light",
  },
  invitation: {
    introduction: "With our families, we invite you to share a weekend by the sea.",
    closingMessage: "We hope the coast, the company, and the little moments stay with you.",
    coverHint: "Pull the ribbon to open your invitation",
    ceremonyLine: "A day for the two of us, made beautiful by all of you.",
  },
  story: {
    heading: "A little place, a lot of heart",
    paragraphs: [
      "Some of our happiest days have been spent wandering without a plan, finding a view worth stopping for, and staying a little longer than we meant to.",
      "For our wedding, we wanted to bring our favourite people to a place that feels just like that: warm, unhurried, and close to the water.",
    ],
  },
  venue: {
    name: "Villa San Giacomo",
    locality: "Positano",
    region: "Amalfi Coast",
    country: "Italy",
    travelNotes: [
      "The celebrations are set across the weekend; please allow time for the coastal roads.",
      "Comfortable shoes are a good idea on the town's steps and lanes.",
      "Arrival and accommodation notes will be shared with the final guest details.",
    ],
  },
  events: [
    {
      id: "welcome-evening",
      date: "2027-09-24T19:00:00+02:00",
      title: "Welcome Soirée",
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
      description: "A long-table dinner, a few speeches, and a very full dance floor.",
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
  dressCode: {
    title: "Garden formal",
    description: "A little dressed up, a little at ease. Think flowing fabrics, soft colours, and shoes made for a garden terrace.",
    notes: ["The ceremony is outdoors.", "The lanes are cobbled, so block heels or flats are lovely.", "We kindly suggest leaving bright white for the couple."],
  },
  stays: [
    {
      name: "Casa Angelina",
      type: "A quiet hideaway above the sea",
      details: "A small collection of rooms with terraces looking toward the water.",
      location: "Praiano, Amalfi Coast",
      link: "https://www.google.com/maps/search/?api=1&query=Casa+Angelina+Praiano",
    },
    {
      name: "Hotel Poseidon",
      type: "A garden in the heart of Positano",
      details: "An easy base near the old town, with a pool and a shuttle to the beach.",
      location: "Positano, Amalfi Coast",
      link: "https://www.google.com/maps/search/?api=1&query=Hotel+Poseidon+Positano",
    },
  ],
  gift: {
    message: "Your presence is the loveliest gift. If you would like to give something more, a contribution toward our next adventure would mean so much.",
    bankName: "Example Bank",
    accountNumber: "0000 0000 0000 0000",
    routing: "EXAMP000",
  },
  rsvp: {
    email: "rsvp@example.com",
    deadline: "2027-08-01T23:59:00+02:00",
    events: ["welcome-evening", "ceremony", "dinner", "farewell-brunch"],
    note: "Please include any dietary needs or a little note for us below.",
  },
};
