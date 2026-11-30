import type { WeddingData } from "@/types/wedding";

/*
 * ─────────────────────────────────────────────────────────────
 *  EDIT THIS FILE to change the content of the whole website.
 * ─────────────────────────────────────────────────────────────
 *  • Everything below is DUMMY data. Replace it with the couple's details.
 *  • Dates: "YYYY-MM-DDTHH:mm:ss+05:30" (24-hour time, India offset).
 *  • Images and music live in /public. Change the paths to swap them,
 *    and update `width` / `height` for new images.
 *  • To add or remove an event or story moment, add or delete one { ... } block.
 *  • If you replace a photo, painting or the music, update `credits` too.
 */

export const wedding: WeddingData = {
  site: {
    url: "https://example.com",
    title: "Meera & Aarav — Wedding Invitation",
    description:
      "Meera and Aarav invite you to celebrate their wedding in Jaipur, 13 February 2027.",
    language: "en",
    locale: "en-IN",
    timeZone: "Asia/Kolkata",
  },

  couple: {
    partnerOne: { firstName: "Radhika", fullName: "Radhika Singh" },
    partnerTwo: { firstName: "Vishal", fullName: "Vishal Saini" },
    hashtag: "#MeeraWedsAarav",
  },

  weddingDate: "2027-02-13T16:30:00+05:30",
  location: "Jaipur, Rajasthan",

  images: {
    florals: {
      rose: {
        src: "/images/florals/white-rose.webp",
        alt: "",
        width: 1100,
        height: 1440,
      },
      jasmine: {
        src: "/images/florals/jasmine.webp",
        alt: "",
        width: 808,
        height: 1052,
      },
      olive: {
        src: "/images/florals/olive.webp",
        alt: "",
        width: 1100,
        height: 1544,
      },
    },
  },

  music: {
    src: "/audio/romantic-wedding-music.mp3",
    volume: 0.45,
    playLabel: "Play music",
    pauseLabel: "Pause music",
  },

  opening: {
    tapLabel: "Tap to open",
    openLabel: "Open the invitation",
  },

  hero: {
    preface: "Together with our families",
    invite: "invite you to celebrate our wedding",
    scrollLabel: "Scroll",
  },

  countdown: {
    eyebrow: "Save the date",
    title: "Counting down to forever",
    units: {
      days: "Days",
      hours: "Hours",
      minutes: "Minutes",
      seconds: "Seconds",
    },
    doneLabel: "Just married",
  },

  events: {
    eyebrow: "Join us",
    title: "Wedding Celebrations",
    subtitle: "Three days of music, colour and joy in the Pink City.",
    whenLabel: "When",
    whereLabel: "Where",
    items: [
      {
        id: "mehndi",
        name: "Mehndi",
        tagline: "Henna & folk songs",
        start: "2027-02-11T16:00:00+05:30",
        end: "2027-02-11T20:00:00+05:30",
        venue: {
          name: "The Garden Terrace, Samode Haveli",
          address: "Gangapole, Jaipur, Rajasthan 302002",
          mapQuery: "Samode Haveli, Jaipur",
        },
        description:
          "Intricate henna, folk songs and fresh flowers through a golden afternoon in the garden.",
        wash: "#b9c5a2",
        flower: "olive",
      },
      {
        id: "haldi",
        name: "Haldi",
        tagline: "A sunny start",
        start: "2027-02-12T10:30:00+05:30",
        end: "2027-02-12T13:30:00+05:30",
        venue: {
          name: "The Courtyard, Rambagh Gardens",
          address: "Bhawani Singh Road, Jaipur, Rajasthan 302005",
          mapQuery: "Rambagh, Jaipur",
        },
        description:
          "Turmeric, flowers and a long brunch with family and friends.",
        wash: "#e9c983",
      },
      {
        id: "sangeet",
        name: "Sangeet",
        tagline: "Music & dance",
        start: "2027-02-12T19:00:00+05:30",
        end: "2027-02-12T23:30:00+05:30",
        venue: {
          name: "Sheesh Mahal Lawns",
          address: "Amer Road, Jaipur, Rajasthan 302002",
          mapQuery: "Amer Road, Jaipur",
        },
        description:
          "An evening of performances, live music and dancing under the stars.",
        wash: "#aebbd0",
      },
      {
        id: "wedding",
        name: "Wedding",
        tagline: "The big day",
        start: "2027-02-13T16:30:00+05:30",
        end: "2027-02-13T20:00:00+05:30",
        venue: {
          name: "Jharokha Palace",
          address: "Amer Fort Road, Jaipur, Rajasthan 302028",
          mapQuery: "Amer Fort Road, Jaipur",
        },
        description:
          "The ceremony that brings our families together, followed by sunset high tea.",
        wash: "#dcc59a",
        flower: "rose",
      },
      {
        id: "reception",
        name: "Reception",
        tagline: "Dinner & dancing",
        start: "2027-02-13T20:30:00+05:30",
        end: "2027-02-14T00:30:00+05:30",
        venue: {
          name: "The Grand Durbar Hall, Jharokha Palace",
          address: "Amer Fort Road, Jaipur, Rajasthan 302028",
          mapQuery: "Amer Fort Road, Jaipur",
        },
        description:
          "Dinner, toasts and dancing to close the celebrations in style.",
        wash: "#dfd2bb",
      },
    ],
  },

  venue: {
    eyebrow: "Our Venue",
    venue: {
      name: "Jharokha Palace",
      address: "Amer Fort Road, Jaipur, Rajasthan 302028",
      mapQuery: "Amer Fort Road, Jaipur",
    },
    gettingThereLabel: "Getting there",
    notes: [
      "25 minutes from Jaipur International Airport",
      "Valet parking at the main gate",
      "Shuttles from partner hotels every 30 minutes",
    ],
    hostingLabel: "Celebrations here",
  },

  closing: {
    eyebrow: "With love & gratitude",
    title: "Thank You",
    message: "For being part of our beautiful beginning.",
  },

  // Sources, kept for the record (not shown on the page). The sitar sample is CC BY-SA 3.0: if the site goes
  // public, show this credit somewhere. The paintings are public domain.
  credits: [
    {
      what: "Painting",
      title: "Rosa alba foliacea (Les Roses, 1824)",
      author: "Pierre-Joseph Redouté",
      license: "Public domain",
      url: "https://commons.wikimedia.org/wiki/File:Rosa_alba_foliacea,_Les_Roses_III,_1824,_Redout%C3%A9.jpg",
    },
    {
      what: "Painting",
      title: "Jasmine",
      author: "Janet Dick",
      license: "Public domain",
      url: "https://commons.wikimedia.org/wiki/File:Janet_Dick_-_Jasmine_-_8261.jpg",
    },
    {
      what: "Painting",
      title: "Olea europaea (Loddiges Botanical Cabinet 456)",
      author: "W. Miller",
      license: "Public domain",
      url: "https://commons.wikimedia.org/wiki/File:Loddiges_456_Olea_europaea_drawn_by_W_Miller.jpg",
    },
    {
      what: "Music",
      title: "Romantic Wedding Background Music",
      author: "HitsLab",
      license: "Pixabay Content License",
      url: "https://pixabay.com/music/wedding-romantic-wedding-background-music-374941/",
    },
  ],
};
