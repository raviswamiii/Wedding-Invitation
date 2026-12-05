import type { WeddingData } from "@/types/wedding";

const couple = {
  partnerOne: {
    firstName: "Akash",
    lastName: "Pathak",
    parents: "Shri Rajmani Pathak & Smt. Ambika Pathak",
    bio: "Raised with timeless values, quiet warmth, and a love for music and heritage.",
  },
  partnerTwo: {
    firstName: "Drashti",
    lastName: "Verma",
    parents: "Shri Devendra Verma & Smt. Kavita Verma",
    bio: "Graceful, radiant, and endlessly thoughtful — bringing light and laughter to every gathering.",
  },
};

const weddingDate = "2027-02-18T19:00:00+05:30";
const location = "Ayodhya, Uttar Pradesh";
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
  name
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\p{L}\p{N}]/gu, "");

const weddingHashtag = `#${hashtagToken(couple.partnerOne.firstName)}Weds${hashtagToken(couple.partnerTwo.firstName)}`;

const formattedWeddingDate = new Intl.DateTimeFormat(weddingLocale, {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: weddingTimeZone,
}).format(new Date(weddingDate));

const mainVenue = {
  name: "Saryu Heritage Pavilion",
  address: "Ram Katha Park Marg, Naya Ghat, Ayodhya, Uttar Pradesh 224123",
  mapQuery: "Saryu Ghat, Ayodhya, Uttar Pradesh",
};

const mandapVenue = {
  name: "Swarna Mandap Courtyard, Saryu Heritage Pavilion",
  address: mainVenue.address,
  mapQuery: mainVenue.mapQuery,
};

/*
 * ─────────────────────────────────────────────────────────────
 *  WEDDING WEBSITE — CENTRAL DATA CONFIGURATION
 * ─────────────────────────────────────────────────────────────
 *
 *  Edit this file to update the entire wedding website.
 *
 *  • Couple information: couple
 *  • Wedding date: weddingDate
 *  • Invitation content: invitation
 *  • Invitation background and positioning: invitationContent
 *  • Opening artwork: images.opening
 *  • Countdown: countdown
 *  • Wedding ceremonies: events.items
 *  • Venue: venueSection
 *  • RSVP: rsvp
 *
 *  Dates: YYYY-MM-DDTHH:mm:ss+05:30
 *  Time zone: Asia/Kolkata
 *
 *  Images are stored in /public/images.
 */

export const wedding: WeddingData = {
  // ───────────────────────────────────────────────────────────
  // WEBSITE INFORMATION
  // ───────────────────────────────────────────────────────────

  site: {
    url: "https://wedding-invitation-t3.vercel.app",
    title: `${couple.partnerOne.firstName} weds ${couple.partnerTwo.firstName} — Wedding Invitation`,
    description: `${couple.partnerOne.parents} cordially invite you to celebrate the wedding of ${coupleNames} in ${location} on ${formattedWeddingDate}.`,
    language: "en",
    locale: weddingLocale,
    timeZone: weddingTimeZone,
  },

  // ───────────────────────────────────────────────────────────
  // COUPLE INFORMATION
  // ───────────────────────────────────────────────────────────

  couple: {
    ...couple,
    hashtag: weddingHashtag,
  },

  weddingDate,
  location,

  // ───────────────────────────────────────────────────────────
  // IMAGE ASSETS
  // ───────────────────────────────────────────────────────────

  images: {
    // COMPLETE VERTICAL INVITATION ARTWORK
    invitationBackground: {
      src: "/images/wedding/invitation-background.webp",
      alt: "Ornate ivory and antique gold wedding invitation with temple, floral borders and decorative parchment",
      width: 568,
      height: 2048,
    },

    // OPENING SCENE
    opening: {
      mistyMountains: {
        src: "/images/opening/misty-mountains.webp",
        alt: "Soft ivory watercolor sky",
        width: 1376,
        height: 768,
      },

      shikharaSmall: {
        src: "/images/opening/template3-wedding-invitation.webp",
        alt: "Ornate carved sandstone temple shikhara and pillared mandapas",
        width: 1672,
        height: 941,
      },

      saffronFlag: {
        src: "/images/opening/saffron-flag.webp",
        alt: "",
        width: 140,
        height: 180,
      },

      floralCorner: {
        src: "/images/opening/floral-corner.webp",
        alt: "",
        width: 990,
        height: 820,
      },

      brassBell: {
        src: "/images/opening/brass-bell.webp",
        alt: "",
        width: 568,
        height: 1336,
      },

      grandTemple: {
        src: "/images/opening/grand-temple.webp",
        alt: "Grand symmetrical sandstone Ram Mandir temple and gardens",
        width: 1376,
        height: 768,
      },

      gardenWingLeft: {
        src: "/images/opening/garden-wing-left.webp",
        alt: "",
        width: 520,
        height: 768,
      },

      gardenWingRight: {
        src: "/images/opening/garden-wing-right.webp",
        alt: "",
        width: 520,
        height: 768,
      },

      terracottaPlanter: {
        src: "/images/opening/terracotta-planter.webp",
        alt: "",
        width: 134,
        height: 218,
      },

      ivoryPathway: {
        src: "/images/opening/ivory-pathway.webp",
        alt: "",
        width: 840,
        height: 560,
      },

      brideBack: {
        src: "/images/opening/bride-back.webp",
        alt: "Bride in traditional red bridal lehenga walking toward the temple",
        width: 142,
        height: 320,
      },

      groomBack: {
        src: "/images/opening/groom-back.webp",
        alt: "Groom in traditional ivory sherwani walking toward the temple",
        width: 115,
        height: 334,
      },
    },

    // OTHER WEDDING SCENES
    ramMandirHero: {
      src: "/images/scenes/ram-mandir-hero.webp",
      alt: "Sunlit sandstone Ram Mandir temple spires against a warm ivory morning sky",
      width: 1376,
      height: 768,
    },

    toranGarland: {
      src: "/images/scenes/floral-toran.webp",
      alt: "",
      width: 1264,
      height: 848,
    },

    courtyardCouple: {
      src: "/images/scenes/courtyard-couple.webp",
      alt: "Bride and groom walking along a flower-lined sandstone temple courtyard walkway",
      width: 1376,
      height: 768,
    },

    peacockBridge: {
      src: "/images/scenes/peacock-bridge.webp",
      alt: "Sandstone arched bridge with twin chhatris and peacocks overlooking sacred temple gardens",
      width: 1376,
      height: 768,
    },

    floralMandap: {
      src: "/images/scenes/floral-mandap.webp",
      alt: "Grand carved floral wedding mandap draped in blush garlands and crimson curtains",
      width: 1376,
      height: 768,
    },

    coupleCelebration: {
      src: "/images/scenes/couple-celebration.webp",
      alt: "Joyful bride and groom celebrating together in traditional wedding attire",
      width: 1376,
      height: 768,
    },

    lotusElephant: {
      src: "/images/scenes/lotus-elephant-closing.webp",
      alt: "Adorned temple elephant holding a pink lotus in a serene lotus pond before the Ram Mandir",
      width: 1376,
      height: 768,
    },

    // ORNAMENTS
    ganeshaEmblem: {
      src: "/images/ornaments/ganesha-emblem.webp",
      alt: "Sacred Lord Ganesha emblem",
      width: 1024,
      height: 1024,
    },

    pinkLotus: {
      src: "/images/ornaments/pink-lotus.webp",
      alt: "",
      width: 573,
      height: 348,
    },

    // GALLERY
    gallery: [
      {
        src: "/images/scenes/courtyard-couple.webp",
        alt: "Courtyard walk together",
        width: 1376,
        height: 768,
      },
      {
        src: "/images/scenes/couple-celebration.webp",
        alt: "Joyful celebration portrait",
        width: 1376,
        height: 768,
      },
      {
        src: "/images/scenes/floral-mandap.webp",
        alt: "Sacred wedding mandap",
        width: 1376,
        height: 768,
      },
      {
        src: "/images/scenes/peacock-bridge.webp",
        alt: "Temple garden bridge",
        width: 1376,
        height: 768,
      },
      {
        src: "/images/scenes/ram-mandir-hero.webp",
        alt: "Golden spires at sunrise",
        width: 1376,
        height: 768,
      },
      {
        src: "/images/scenes/lotus-elephant-closing.webp",
        alt: "Sacred lotus pond blessing",
        width: 1376,
        height: 768,
      },
    ],
  },

  // ───────────────────────────────────────────────────────────
  // CINEMATIC OPENING / HERO
  // ───────────────────────────────────────────────────────────

  hero: {
    preface: "|| श्री गणेशाय नमः ||",
    connectorWord: "weds",
    scrollLabel: "Scroll to celebrate",
  },

  // ───────────────────────────────────────────────────────────
  // INVITATION INTRODUCTION
  // ───────────────────────────────────────────────────────────

  invitation: {
    invocation: "|| श्री राम जय राम जय जय राम ||",

    eyebrow: "TOGETHER FOREVER",

    title: coupleNames,

    inviteLine:
      "With the blessings of our families, we invite you to celebrate our union and share in our happiness.",

    message:
      "request the honour of your gracious presence and blessings on the auspicious wedding ceremony of their beloved children",

    sonOfLabel: "Beloved son of",

    daughterOfLabel: "Beloved daughter of",

    dateLabel: "Auspicious Muhurat",

    closingLine: "Your presence will make our celebration complete.",
  },

  // ───────────────────────────────────────────────────────────
  // INVITATION BACKGROUND & SCROLL CONTENT SETTINGS
  // ───────────────────────────────────────────────────────────

  invitationContent: {
    backgroundAspectRatio: "568 / 2048",

    contentWidth: "74%",

    contentTop: "34%",

    sectionSpacing: "4rem",

    animation: {
      enabled: true,
      duration: 1.2,
      distance: 45,
      start: "top 85%",
      ease: "power3.out",
      once: true,
    },
  },

  // ───────────────────────────────────────────────────────────
  // WEDDING EVENTS
  // ───────────────────────────────────────────────────────────

  events: {
    eyebrow: "Sacred Festivities",

    title: "Wedding Celebration Timeline",

    subtitle: `Join us for two days of devotion, folk melodies, marigolds, and joyful feasting in ${city}.`,

    whenLabel: "Timing",

    whereLabel: "Venue",

    mapLabel: "View Map",

    items: [
      {
        id: "tilak-mehndi",
        name: "Mehndi",
        tagline: "Henna & Folk Songs",

        start: eventDateTime("13:00", -1),
        end: eventDateTime("16:30", -1),

        venue: {
          name: "Chandan Bagh Courtyard",
          address: mainVenue.address,
          mapQuery: mainVenue.mapQuery,
        },

        description:
          "Intricate henna artistry, marigold bangles, and afternoon folk melodies in the courtyard.",

        dressCode: "Pastel Greens & Marigold",
      },

      {
        id: "haldi",
        name: "Haldi",
        tagline: "Sacred Turmeric",

        start: eventDateTime("10:00"),
        end: eventDateTime("12:30"),

        venue: {
          name: "Tulsi Verandah, Saryu Pavilion",
          address: mainVenue.address,
          mapQuery: mainVenue.mapQuery,
        },

        description:
          "Turmeric blessings, rose petals, and sunlit family laughter before the evening rituals.",

        dressCode: "Sunshine Yellow & Ivory",
      },

      {
        id: "sangeet",
        name: "Sangeet",
        tagline: "Evening of Music",

        start: eventDateTime("19:30", -1),
        end: eventDateTime("23:00", -1),

        venue: mainVenue,

        description:
          "Classical melodies, family performances, and festive dancing beneath glowing temple lamps.",

        dressCode: "Regal Jewels & Silks",
      },

      {
        id: "baraat-pheras",
        name: "Varmala & Pheras",
        tagline: "The Sacred Vows",

        start: weddingDate,
        end: eventDateTime("22:00"),

        venue: mandapVenue,

        description:
          "Grand Baraat procession, floral Varmala exchange, and seven sacred vows around the Agni.",

        dressCode: "Traditional Crimson & Gold",
      },

      {
        id: "reception",
        name: "Aashirwad Feast",
        tagline: "Blessings & Dinner",

        start: eventDateTime("21:30"),
        end: eventDateTime("23:59"),

        venue: mainVenue,

        description:
          "Warm blessings from elders and a grand royal vegetarian feast by the Saryu.",

        dressCode: "Festive Indian Attire",
      },
    ],
  },

  // ───────────────────────────────────────────────────────────
  // BRIDE & GROOM SECTION
  // ───────────────────────────────────────────────────────────

  brideAndGroom: {
    eyebrow: "Two Hearts, One Sacred Journey",

    title: "Meet the",

    subtitle: "BRIDE & GROOM",

    brideLabel: "The Bride",

    groomLabel: "The Groom",

    wheelCenterLabel: "Almost time to celebrate",
  },

  // ───────────────────────────────────────────────────────────
  // VENUE SECTION
  // ───────────────────────────────────────────────────────────

  venueSection: {
    heading: "Looking forward to see you",

    venue: mainVenue,

    directionsNote:
      "Located minutes from the sacred Saryu Ghat and Ram Janmabhoomi corridor, with dedicated valet reception at the main sandstone gate.",

    mapLabel: "Open in Google Maps",

    gettingThereLabel: "Arrival & Directions",

    notes: [
      "20 minutes from Maharishi Valmiki International Airport, Ayodhya",
      "12 minutes from Ayodhya Dham Junction Railway Station",
      "Complimentary shuttle cars running between partner hotels and the Mandap",
    ],
  },

  // ───────────────────────────────────────────────────────────
  // RSVP
  // ───────────────────────────────────────────────────────────

  rsvp: {
    heading: "Kindly Confirm Your Presence",

    subtitle: "Your blessings and warmth mean everything to our families.",

    deadline: "2027-02-01T23:59:00+05:30",

    email: "blessings@akashwedsdrashti.example",

    nameLabel: "Full Name",

    emailLabel: "Email Address",

    guestsLabel: "Number of Guests",

    attendanceLabel: "Will you join the celebration?",

    acceptLabel: "Joyfully Attending",

    declineLabel: "Sending Blessings from Afar",

    noteLabel: "Blessings or Dietary Notes",

    notePlaceholder:
      "Share a warm blessing or any special travel/dietary note...",

    submitLabel: "Send RSVP & Blessings",

    confirmedMessage:
      "Thank you — your email app is opening with your RSVP details for the family.",
  },

  // ───────────────────────────────────────────────────────────
  // THINGS TO KNOW
  // ───────────────────────────────────────────────────────────

  thingsToKnow: {
    heading: "Things to know",

    items: [
      {
        id: "weather",
        icon: "weather",
        title: "Weather",
        detail:
          "Pleasant February days (22°C) with crisp, cool evenings (11°C). Bring a light shawl for the outdoor mandap.",
      },

      {
        id: "attire",
        icon: "attire",
        title: "Attire",
        detail:
          "Traditional Indian festive wear — sarees, lehengas, kurtas, and bandhgalas in warm saffron, marigold, and crimson tones.",
      },

      {
        id: "stay",
        icon: "stay",
        title: "Stay",
        detail:
          "Guest hospitality suites are reserved near Naya Ghat and Ram Katha Park; concierge will share room keys upon arrival.",
      },

      {
        id: "travel",
        icon: "travel",
        title: "Parking & Travel",
        detail:
          "Valet parking is available at Saryu Heritage Pavilion, with private shuttle pickups from Ayodhya Airport & Railway Station.",
      },
    ],
  },

  // ───────────────────────────────────────────────────────────
  // COUNTDOWN
  // ───────────────────────────────────────────────────────────

  countdown: {
    title: "Countdown to our big day",

    subtitle:
      "Our celebrations are just around the corner, and we cannot wait to share these sacred moments with you.",

    units: {
      days: "Days",
      hours: "Hours",
      minutes: "Minutes",
      seconds: "Seconds",
    },

    doneLabel: "Shubh Vivah Day",
  },

  // ───────────────────────────────────────────────────────────
  // CLOSING
  // ───────────────────────────────────────────────────────────

  closing: {
    eyebrow: "With devotion, love & gratitude",

    title: "Thank You",

    message:
      "May Lord Ram bless this sacred union and every home gathered with us.",

    backToTopLabel: "Return to Top",
  },

  // ───────────────────────────────────────────────────────────
  // ASSET CREDITS
  // ───────────────────────────────────────────────────────────

  credits: [
    {
      what: "Theme Inspiration",
      title: "Ram Mandir Sacred Heritage Invitation",
      author: "Custom Template 3",
      license: "Project Asset",
      url: "https://ayodhya.nic.in",
    },
  ],
};
