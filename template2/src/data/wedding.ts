import type { WeddingData } from "@/types/wedding";

const couple = {
  partnerOne: { firstName: "Aditi", lastName: "Rathore" },
  partnerTwo: { firstName: "Arjun", lastName: "Mehta" },
};

const weddingDate = "2027-02-20T17:30:00+05:30";
const location = "Udaipur, Rajasthan";
const weddingTimeZone = "Asia/Kolkata";
const weddingLocale = "en-IN";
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
};

/*
 * ─────────────────────────────────────────────────────────────
 *  EDIT THIS FILE to change the content of the whole website.
 * ─────────────────────────────────────────────────────────────
 *  • Everything below is DUMMY data. Replace it with the couple's details.
 *  • Dates: "YYYY-MM-DDTHH:mm:ss+05:30" (24-hour time, India offset).
 *    Events on the same day are grouped together automatically.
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
    // The envelope is the first thing on screen: these files are preloaded in the page head and shown as they are
    // (not resized on request), so keep them screen-sized (about 1200 px wide for phones, 1920 px for wide screens).
    envelopePortrait: { src: "/images/opening/envelope-portrait-v5.webp", alt: "", width: 1200, height: 1800 },
    envelopeLandscape: { src: "/images/opening/envelope-landscape-v5.webp", alt: "", width: 1920, height: 1200 },
    cardPortrait: { src: "/images/opening/card-portrait-v3.webp", alt: "", width: 1600, height: 2400 },
    cardLandscape: { src: "/images/opening/card-landscape-v3.webp", alt: "", width: 2560, height: 1600 },
    countdownView: { src: "/images/sections/countdown-bridge-v2.webp", alt: "", width: 2560, height: 900 },
    eventsArch: {
      src: "/images/sections/events-gate-v2.webp",
      alt: "Painting of a palace gateway in Udaipur, with guests arriving",
      width: 1000,
      height: 1180,
    },
    venueView: {
      src: "/images/sections/venue-wide.webp",
      alt: "Painting of Lake Pichola seen from a palace terrace, with the island palace and hills beyond",
      width: 2560,
      height: 1200,
    },
    closingView: { src: "/images/sections/closing-wide-v2.webp", alt: "", width: 2560, height: 1460 },
    closingViewTall: { src: "/images/sections/closing-tall-v2.webp", alt: "", width: 1200, height: 1700 },
    cardLeavesTop: { src: "/images/cards/leaves-side.webp", alt: "", width: 180, height: 500 },
    cardLeavesBottom: { src: "/images/cards/leaves-corner.webp", alt: "", width: 240, height: 220 },
    birdDistant: { src: "/images/birds/bird-distant.webp", alt: "", width: 960, height: 72 },
    birdEgret: { src: "/images/birds/bird-egret.webp", alt: "", width: 2400, height: 180 },
  },

  opening: {
    tapLabel: "Pull the ribbon to open",
    openLabel: "Untie the ribbon and open the wedding invitation",
  },

  hero: {
    preface: "With joy in our hearts",
    invite: "request the pleasure of your company at our wedding",
    timeLabel: "at",
  },

  countdown: {
    eyebrow: "The countdown",
    title: "Until we wed",
    units: {
      days: "Days",
      hours: "Hours",
      minutes: "Minutes",
      seconds: "Seconds",
    },
    doneLabel: "The day is here",
  },

  events: {
    eyebrow: "Three days by the lake",
    title: "The Wedding Days",
    subtitle: "Music, colour and celebration across Udaipur, from the first henna to the last dance.",
    items: [
      {
        id: "mehndi",
        name: "Mehndi",
        tagline: "An afternoon of henna",
        start: eventDateTime("16:00", -2),
        end: eventDateTime("20:00", -2),
        venue: {
          name: "The Garden Courtyard, Ambrai Haveli",
          address: "Ambrai Ghat, Udaipur, Rajasthan 313001",
        },
        description: "Henna artists, folk musicians and marigold garlands in a courtyard beside the ghats.",
      },
      {
        id: "haldi",
        name: "Haldi",
        tagline: "Turmeric & sunshine",
        start: eventDateTime("10:30", -1),
        end: eventDateTime("13:30", -1),
        venue: {
          name: "The Sun Terrace, Sajjan Niwas Palace",
          address: mainVenue.address,
        },
        description: "A playful morning of turmeric and laughter, followed by brunch on the terrace.",
      },
      {
        id: "sangeet",
        name: "Sangeet",
        tagline: "An evening of song",
        start: eventDateTime("19:30", -1),
        end: eventDateTime("23:30", -1),
        venue: {
          name: "The Lakeside Lawns, Fateh Sagar",
          address: "Fateh Sagar Lake, Udaipur, Rajasthan 313004",
        },
        description: "Performances from both families, a live band and a dance floor by the water.",
      },
      {
        id: "wedding",
        name: "Wedding",
        tagline: "The ceremony",
        start: weddingDate,
        end: eventDateTime("21:00"),
        venue: mainVenue,
        description: "Our vows at golden hour on the palace terrace overlooking Lake Pichola.",
      },
      {
        id: "reception",
        name: "Reception",
        tagline: "Dinner under the stars",
        start: eventDateTime("21:30"),
        end: eventDateTime("00:30", 1),
        venue: {
          name: "The Durbar Lawns, Sajjan Niwas Palace",
          address: mainVenue.address,
        },
        description: "A candlelit dinner on the lawns and dancing late into the night.",
      },
    ],
  },

  venue: {
    eyebrow: "Where we gather",
    venue: mainVenue,
    arrival: [
      { label: "By air", detail: "Maharana Pratap Airport, forty minutes away" },
      { label: "By boat", detail: "From Lal Ghat to the palace jetty, every twenty minutes" },
      { label: "By road", detail: "Shuttles from the old city hotels, every half hour" },
    ],
  },

  closing: {
    eyebrow: "With heartfelt thanks",
    title: "See you in Udaipur",
    message: "Your presence is the most precious gift as we begin our life together.",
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
      what: "Countdown painting (repainted)",
      title: "The Bridge of Oodipur (Udaipur), January 1879",
      author: "Marianne North",
      license: "Public domain",
      url: "https://commons.wikimedia.org/wiki/File:Marianne_North_(1830-1890)_-_The_Bridge_of_Oodipur_(Udaipur),_January_1879_-_MNS96_-_Royal_Botanic_Gardens,_Kew,_Library,_Art_%5E_Archives.jpg",
    },
    {
      what: "Wedding days painting (repainted)",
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
