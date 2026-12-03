import type { WeddingData } from "@/types/wedding";

const couple = {
  partnerOne: { firstName: "Diana", lastName: "Moretti" },
  partnerTwo: { firstName: "Richard", lastName: "Laurent" },
};

const weddingDate = "2027-07-27T17:00:00+02:00";
const location = "Deià, Mallorca";
const weddingTimeZone = "Europe/Madrid";
const weddingLocale = "en-GB";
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
const weddingHashtag = `#${hashtagToken(couple.partnerOne.firstName)}And${hashtagToken(couple.partnerTwo.firstName)}`;
const formattedWeddingDate = new Intl.DateTimeFormat(weddingLocale, {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: weddingTimeZone,
}).format(new Date(weddingDate));

const mainVenue = {
  name: "Son Marroig",
  address: "Carretera de Valldemossa a Deià, km 65, 07179 Deià, Mallorca",
  mapQuery: "Son Marroig, Deià, Mallorca",
};

const terraceVenue = {
  name: "The Marble Pavilion, Son Marroig",
  address: mainVenue.address,
  mapQuery: mainVenue.mapQuery,
};

/*
 * ─────────────────────────────────────────────────────────────
 *  EDIT THIS FILE to change the content of the whole website.
 * ─────────────────────────────────────────────────────────────
 *  • Everything below is DUMMY data. Replace it with the couple's details.
 *  • Dates: "YYYY-MM-DDTHH:mm:ss+02:00" (24-hour time with local UTC offset).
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
    skyOlives: {
      src: "/images/wedding/hero-sky-olives.webp",
      alt: "",
      width: 1376,
      height: 610,
    },
    coastalVilla: {
      src: "/images/wedding/hero-coastal-villa.webp",
      alt: "Watercolour painting of a Mediterranean stone estate overlooking cliffs and the sea",
      width: 1080,
      height: 776,
    },
    coastalPanorama: {
      src: "/images/wedding/coastal-panorama.webp",
      alt: "",
      width: 1088,
      height: 520,
    },
    villaEmblem: {
      src: "/images/wedding/villa-emblem.webp",
      alt: "",
      width: 360,
      height: 240,
    },
    fountain: {
      src: "/images/wedding/celebration-fountain.webp",
      alt: "Watercolour vignette of a stone courtyard fountain framed by roses and cypresses",
      width: 1200,
      height: 896,
    },
    florals: {
      src: "/images/wedding/countdown-florals.webp",
      alt: "",
      width: 848,
      height: 1264,
    },
    floralCluster: {
      src: "/images/wedding/floral-cluster.webp",
      alt: "",
      width: 680,
      height: 620,
    },
    oliveBranch: {
      src: "/images/wedding/olive-branch.webp",
      alt: "",
      width: 526,
      height: 520,
    },
    tileMosaic: {
      src: "/images/wedding/tile-mosaic.webp",
      alt: "",
      width: 204,
      height: 204,
    },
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
  },

  opening: {
    tapLabel: "Pull the ribbon to open",
    openLabel: "Untie the ribbon and open the wedding invitation",
  },

  hero: {
    preface: "Together with their families",
    invite: "cordially invite you to celebrate their wedding",
    scrollLabel: "Scroll to explore",
  },

  countdown: {
    eyebrow: "This July twenty-seventh",
    title: "Countdown",
    units: {
      days: "Days",
      hours: "Hours",
      minutes: "Minutes",
      seconds: "Seconds",
    },
    doneLabel: "Today is the day",
  },

  events: {
    eyebrow: "Join us by the sea",
    title: "The Celebration",
    subtitle: `Three sun-drenched days of toasts, music, and coastal dinners in ${city}.`,
    whenLabel: "When",
    whereLabel: "Where",
    mapLabel: "View in map",
    items: [
      {
        id: "welcome-aperitivo",
        name: "Welcome Drinks",
        tagline: "Sunset aperitivo on the terrace",
        start: eventDateTime("18:30", -1),
        end: eventDateTime("21:30", -1),
        venue: {
          name: "Mirador Terrace, Hotel Belmond La Residencia",
          address: "Son Canals s/n, 07179 Deià, Mallorca",
          mapQuery: "La Residencia, Deià, Mallorca",
        },
        description:
          "An unhurried evening of chilled citrus spritzes, local tapas, and warm reunions above the olive groves.",
      },
      {
        id: "ceremony",
        name: "The Ceremony",
        tagline: "Vows overlooking the sea",
        start: weddingDate,
        end: eventDateTime("18:15"),
        venue: terraceVenue,
        description:
          "Exchange of vows beneath the white marble pavilion with panoramic views across the Mediterranean cliffs.",
      },
      {
        id: "reception",
        name: "Dinner & Dancing",
        tagline: "Candlelit courtyard feast",
        start: eventDateTime("18:30"),
        end: eventDateTime("01:00", 1),
        venue: mainVenue,
        description:
          "Long tables beneath olive trees, heartfelt toasts, and dancing under the summer stars until late.",
      },
      {
        id: "farewell-brunch",
        name: "Farewell Brunch",
        tagline: "Morning coffee & sea breeze",
        start: eventDateTime("11:00", 1),
        end: eventDateTime("14:00", 1),
        venue: {
          name: "Cala Deià Seaside Terrace",
          address: "Camí de sa Pedrissa, 07179 Deià, Mallorca",
          mapQuery: "Cala Deià, Mallorca",
        },
        description:
          "Fresh pastries, espresso, and one last afternoon swim before everyone travels onward.",
      },
    ],
  },

  venue: {
    eyebrow: "The Estate",
    venue: mainVenue,
    gettingThereLabel: "Getting there",
    notes: [
      "35 minutes by car from Palma de Mallorca Airport along the scenic Serra de Tramuntana coast",
      "Private shuttle transfers depart Palma and Deià village hotels starting at 4:00 pm",
      "Valet arrival at the main stone courtyard gate",
    ],
    hostingLabel: "Celebrations here",
    mapLabel: "View in map",
  },

  closing: {
    eyebrow: "With love & gratitude",
    title: "Thank You",
    message:
      "For travelling across land and sea to share in the joy of our beginning.",
    backToTopLabel: "Back to top",
  },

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
      what: "Satin weave",
      title: "Crepe Satin",
      author: "Rico Cilliers / Poly Haven",
      license: "CC0",
      url: "https://commons.wikimedia.org/wiki/File:Primary_flat_-_Crepe_Satin_(Rico_Cilliers_and_colormass_via_Poly_Haven).webp",
    },
  ],
};
