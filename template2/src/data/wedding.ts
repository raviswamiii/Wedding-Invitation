import type { WeddingData } from "@/types/wedding";

const couple = {
  partnerOne: { firstName: "Aditi", lastName: "Rathore" },
  partnerTwo: { firstName: "Arjun", lastName: "Mehta" },
};

const weddingDate = "2027-02-20T17:30:00+05:30";
const location = "Udaipur, Rajasthan";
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
  name.normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/[^\p{L}\p{N}]/gu, "");
const weddingHashtag = `#${hashtagToken(couple.partnerOne.firstName)}Weds${hashtagToken(couple.partnerTwo.firstName)}`;
const formattedWeddingDate = new Intl.DateTimeFormat(weddingLocale, {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: weddingTimeZone,
}).format(new Date(weddingDate));

const mainVenue = {
  name: "Sajjan Niwas Palace",
  address: "Lake Pichola, Udaipur, Rajasthan 313001",
  mapQuery: "Lake Pichola, Udaipur",
};

const lawnsVenue = {
  name: "The Durbar Lawns, Sajjan Niwas Palace",
  address: mainVenue.address,
  mapQuery: mainVenue.mapQuery,
};

/*
 * ─────────────────────────────────────────────────────────────
 *  EDIT THIS FILE to change the content of the whole website.
 * ─────────────────────────────────────────────────────────────
 *  • Everything below is DUMMY data. Replace it with the couple's details.
 *  • Dates: "YYYY-MM-DDTHH:mm:ss+05:30" (24-hour time, India offset).
 *  • Images live in /public/images. Change the paths to swap them,
 *    and update `width` / `height` for new images.
 *  • To add or remove an event, add or delete one { ... } block in `events.items`.
 *  • If you replace any artwork or texture, update `credits` too.
 */

export const wedding: WeddingData = {
  site: {
    url: "https://wedding-invitation-t2.vercel.app",
    title: `${coupleNames} — Wedding Invitation`,
    description: `${coupleNames} invite you to celebrate their wedding at ${mainVenue.name}, ${location}, on ${formattedWeddingDate}.`,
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
    envelopePortrait: {
      src: "/images/opening/envelope-portrait.webp",
      alt: "",
      width: 1600,
      height: 2400,
    },
    envelopeLandscape: {
      src: "/images/opening/envelope-landscape.webp",
      alt: "",
      width: 2560,
      height: 1600,
    },
    cardPortrait: {
      src: "/images/opening/card-portrait.webp",
      alt: "",
      width: 1600,
      height: 2400,
    },
    cardLandscape: {
      src: "/images/opening/card-landscape.webp",
      alt: "",
      width: 2560,
      height: 1600,
    },
    frangipani: {
      src: "/images/sections/frangipani-spray.webp",
      alt: "",
      width: 823,
      height: 770,
    },
    countdownView: {
      src: "/images/sections/countdown-bridge.webp",
      alt: "",
      width: 2560,
      height: 800,
    },
    eventsArch: {
      src: "/images/sections/events-gate.webp",
      alt: "Painting of a palace gateway in Udaipur, with guests and an elephant arriving",
      width: 1100,
      height: 798,
    },
    venueView: {
      src: "/images/sections/venue-side.webp",
      alt: "Painting of Lake Pichola seen from a palace terrace, with the island palace and hills beyond",
      width: 1500,
      height: 1400,
    },
    closingView: {
      src: "/images/sections/closing-wide.webp",
      alt: "",
      width: 2560,
      height: 1460,
    },
    closingViewTall: {
      src: "/images/sections/closing-tall.webp",
      alt: "",
      width: 1200,
      height: 1700,
    },
  },

  opening: {
    tapLabel: "Pull the ribbon to open",
    openLabel: "Untie the ribbon and open the wedding invitation",
  },

  hero: {
    preface: "Together with their families",
    invite: "invite you to celebrate their wedding",
    scrollLabel: "Scroll to explore",
  },

  countdown: {
    eyebrow: "Save the date",
    title: "Counting down",
    units: {
      days: "Days",
      hours: "Hours",
      minutes: "Minutes",
      seconds: "Seconds",
    },
    doneLabel: "Today is the day",
  },

  events: {
    eyebrow: "Join us",
    title: "The Celebrations",
    subtitle: `Three days of music, colour and joy by the lakes of ${city}.`,
    whenLabel: "When",
    whereLabel: "Where",
    mapLabel: "View on map",
    items: [
      {
        id: "mehndi",
        name: "Mehndi",
        tagline: "Henna & folk songs",
        start: eventDateTime("16:00", -2),
        end: eventDateTime("20:00", -2),
        venue: {
          name: "The Garden Courtyard, Ambrai Haveli",
          address: "Ambrai Ghat, Udaipur, Rajasthan 313001",
          mapQuery: "Ambrai Ghat, Udaipur",
        },
        description:
          "Intricate henna, folk songs and garlands of marigold through a golden afternoon by the water.",
        wash: "#7f9a52",
      },
      {
        id: "haldi",
        name: "Haldi",
        tagline: "A sunny start",
        start: eventDateTime("10:30", -1),
        end: eventDateTime("13:30", -1),
        venue: {
          name: "The Sun Terrace, Sajjan Niwas Palace",
          address: mainVenue.address,
          mapQuery: mainVenue.mapQuery,
        },
        description: "Turmeric, flowers and a long lakeside brunch with family and friends.",
        wash: "#e3b23c",
      },
      {
        id: "sangeet",
        name: "Sangeet",
        tagline: "Music & dance",
        start: eventDateTime("19:30", -1),
        end: eventDateTime("23:30", -1),
        venue: {
          name: "The Lakeside Lawns, Fateh Sagar",
          address: "Fateh Sagar Lake, Udaipur, Rajasthan 313004",
          mapQuery: "Fateh Sagar Lake, Udaipur",
        },
        description: "An evening of performances, live music and dancing under the stars.",
        wash: "#d0698a",
      },
      {
        id: "wedding",
        name: "Wedding",
        tagline: "The big day",
        start: weddingDate,
        end: eventDateTime("21:00"),
        venue: mainVenue,
        description:
          "The ceremony that brings our families together, as the sun sets over Lake Pichola.",
        wash: "#d4553f",
      },
      {
        id: "reception",
        name: "Reception",
        tagline: "Dinner & dancing",
        start: eventDateTime("21:30"),
        end: eventDateTime("00:30", 1),
        venue: lawnsVenue,
        description: "Dinner, toasts and dancing to close the celebrations in style.",
        wash: "#93a9dc",
      },
    ],
  },

  venue: {
    eyebrow: "Our Venue",
    venue: mainVenue,
    gettingThereLabel: "Getting there",
    notes: [
      "40 minutes from Maharana Pratap Airport, Udaipur",
      "Boats to the palace jetty leave from Lal Ghat every 20 minutes",
      "Shuttles from partner hotels in the old city every half hour",
    ],
    hostingLabel: "Celebrations here",
    mapLabel: "View on map",
  },

  closing: {
    eyebrow: "With love & gratitude",
    title: "Thank You",
    message: "For being part of our beautiful beginning.",
    backToTopLabel: "Back to top",
  },

  // Sources, kept for the record. Every painting is public domain; the paper and satin are public domain / CC0.
  credits: [
    {
      what: "Envelope painting (cropped, repainted)",
      title: "Lake at Oodeypore, India",
      author: "Edwin Lord Weeks",
      license: "Public domain",
      url: "https://commons.wikimedia.org/wiki/File:Edwin_lord_weeks_lake_at_oodeypore_india_060944).jpg",
    },
    {
      what: "Card painting, phones (repainted)",
      title: "Pichola Lake and Island of Jagmandir, Udaipur (1878)",
      author: "Marianne North",
      license: "Public domain",
      url: "https://commons.wikimedia.org/wiki/File:Marianne_North_(1830-1890)_-_Pichola_Lake_and_Island_of_Jagmandir,_Udaipur._%27Decr._1878%27_-_WD3251_-_British_Library.jpg",
    },
    {
      what: "Card painting, wide screens (repainted)",
      title: "Jagniwas Palace, Udaipur (1879)",
      author: "Marianne North",
      license: "Public domain",
      url: "https://commons.wikimedia.org/wiki/File:Marianne_North_(1830-1890)_-_Jagniwas_Palace,_Udaipur._%27Janr._1879%27_-_WD3252_-_British_Library.jpg",
    },
    {
      what: "Celebrations painting (repainted)",
      title: "Gate of the Palace, Oodipore (1879)",
      author: "Marianne North",
      license: "Public domain",
      url: "https://commons.wikimedia.org/wiki/File:Marianne_North_(1830-1890)_-_%27Gate_of_the_Palace._Oodipore._Janr._1879%27_-_WD3258_-_British_Library.jpg",
    },
    {
      what: "Venue painting (repainted)",
      title: "Jagniwas from the Palace, Udaipur (1879)",
      author: "Marianne North",
      license: "Public domain",
      url: "https://commons.wikimedia.org/wiki/File:Marianne_North_(1830-1890)_-_Jagniwas_from_the_Palace,_Udaipur._%27Janr._1879%27_-_WD3256_-_British_Library.jpg",
    },
    {
      what: "Thank-you painting (repainted)",
      title: "Udaipur from the island of Jagmandir (1879)",
      author: "Marianne North",
      license: "Public domain",
      url: "https://commons.wikimedia.org/wiki/File:Udaipur_from_island_of_Jagmandir._%271st_Janr._1879%27.jpg",
    },
    {
      what: "Frangipani blossoms",
      title: "Flowers of Jasmine Mango or Frangipani",
      author: "Marianne North",
      license: "Public domain",
      url: "https://commons.wikimedia.org/wiki/File:Marianne_North_(1830-1890)_-_Flowers_of_Jasmine_Mango_or_Frangipani,_Brazil_-_MN170_-_Marianne_North_Gallery.jpg",
    },
    {
      what: "Leaves behind the blossoms",
      title: "Jasmine",
      author: "Janet Dick",
      license: "Public domain",
      url: "https://commons.wikimedia.org/wiki/File:Janet_Dick_-_Jasmine_-_8261.jpg",
    },
    {
      what: "Paper texture",
      title: "Old Paper Texture",
      author: "Wikimedia Commons",
      license: "Public domain",
      url: "https://commons.wikimedia.org/wiki/File:Old_Paper_texture.jpg",
    },
    {
      what: "Satin weave (ribbon)",
      title: "Crepe Satin",
      author: "Rico Cilliers / Poly Haven",
      license: "CC0",
      url: "https://commons.wikimedia.org/wiki/File:Primary_flat_-_Crepe_Satin_(Rico_Cilliers_and_colormass_via_Poly_Haven).webp",
    },
  ],
};
