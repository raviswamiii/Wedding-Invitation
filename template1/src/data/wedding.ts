import type { WeddingData } from "@/types/wedding";

const couple = {
  partnerOne: { firstName: "Radhikas", lastName: "Singh" },
  partnerTwo: { firstName: "Vishalm", lastName: "Saini" },
};

const weddingDate = "2028-03-14T16:30:00+05:30";
const location = "Jaipur, Rajasthan";
const weddingTimeZone = "Asia/Kolkata";
const weddingLocale = "en-IN";
const city = location.split(",")[0].trim();
const weddingOffset = weddingDate.slice(19);
const eventDateTime = (time: string, dayOffset = 0) => {
  const [year, month, day] = weddingDate.slice(0, 10).split("-").map(Number);
  const eventDay = new Date(Date.UTC(year, month - 1, day + dayOffset))
    .toISOString()
    .slice(0, 10);
  return `${eventDay}T${time}:00${weddingOffset}`;
};

const coupleNames = `${couple.partnerOne.firstName} & ${couple.partnerTwo.firstName}`;

const hashtagToken = (name: string) =>
  name.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^\p{L}\p{N}]/gu, "");
const weddingHashtag = `#${hashtagToken(couple.partnerOne.firstName)}Weds${hashtagToken(couple.partnerTwo.firstName)}`;
const formattedWeddingDate = new Intl.DateTimeFormat(weddingLocale, {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: weddingTimeZone,
}).format(new Date(weddingDate));
const mainVenue = {
  name: "Jharokha Palace",
  address: "Amer Fort Road, Jaipu, Rajasthans 302028",
  mapQuery: "Amer Fort Road, Jaipur",
};
const mainVenueReception = {
  name: "The Grand Durbar Hall, Jharokha Palace",
  address: mainVenue.address,
  mapQuery: mainVenue.mapQuery,
};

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
    url: "https://wedding-invitation-t1.vercel.app",
    title: `${coupleNames} — Wedding Invitation`,
    description: `${coupleNames} invite you to celebrate their wedding in ${location}, ${formattedWeddingDate}.`,
    language: "en",
    locale: weddingLocale,
    timeZone: weddingTimeZone,
  },

  couple: {
    ...couple,
    hashtag: weddingHashtag,
  },

  weddingDate,
  location,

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
    subtitle: `Three days of music, colour and joy in ${city}.`,
    whenLabel: "When",
    whereLabel: "Where",
    items: [
      {
        id: "mehndi",
        name: "Mehndi",
        tagline: "Henna & folk songs",
        start: eventDateTime("16:00", -2),
        end: eventDateTime("20:00", -2),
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
        start: eventDateTime("10:30", -1),
        end: eventDateTime("13:30", -1),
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
        start: eventDateTime("19:00", -1),
        end: eventDateTime("23:30", -1),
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
        start: weddingDate,
        end: eventDateTime("20:00"),
        venue: mainVenue,
        description:
          "The ceremony that brings our families together, followed by sunset high tea.",
        wash: "#dcc59a",
        flower: "rose",
      },
      {
        id: "reception",
        name: "Reception",
        tagline: "Dinner & dancing",
        start: eventDateTime("20:30"),
        end: eventDateTime("00:30", 1),
        venue: mainVenueReception,
        description:
          "Dinner, toasts and dancing to close the celebrations in style.",
        wash: "#dfd2bb",
      },
    ],
  },

  venue: {
    eyebrow: "Our Venue",
    venue: mainVenue,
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
