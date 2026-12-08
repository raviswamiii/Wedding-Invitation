import type { WeddingData } from "@/types/wedding";

const couple = {
  partnerOne: {
    firstName: "Suraj",
    lastName: "Pathak",
    parents: "Shri Rajmani Pathak & Smt. Ambika Pathak",
  },
  partnerTwo: {
    firstName: "Roshni",
    lastName: "Verma",
    parents: "Shri Devendra Verma & Smt. Kavita Verma",
  },
};

const weddingDate = "2027-02-18T19:00:00+05:30";
const location = "Ayodhya, Uttar Pradesh";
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

const coupleNames = `${couple.partnerTwo.firstName} & ${couple.partnerOne.firstName}`;

const formattedWeddingDate = new Intl.DateTimeFormat(weddingLocale, {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: weddingTimeZone,
}).format(new Date(weddingDate));

const venue = {
  name: "Saryu Heritage Pavilion",
  address: "Ram Katha Park Marg, Naya Ghat, Ayodhya, Uttar Pradesh 224123",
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
 *  • Opening artwork: images.opening
 *  • Countdown: countdown
 *  • Wedding ceremonies: events.items
 *  • Venue: venueSection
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
    title: `${couple.partnerTwo.firstName} weds ${couple.partnerOne.firstName} — Wedding Invitation`,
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
  },

  weddingDate,
  // ───────────────────────────────────────────────────────────
  // IMAGE ASSETS
  // ───────────────────────────────────────────────────────────

  images: {
    opening: {
      mistyMountains: {
        src: "/images/opening/misty-mountains.webp",
        alt: "Soft ivory watercolor sky",
      },

      shikharaSmall: {
        src: "/images/opening/template3-wedding-invitation.webp",
        alt: "Ornate carved sandstone temple shikhara and pillared mandapas",
        width: 1672,
        height: 941,
      },

      brassBell: {
        src: "/images/opening/brass-bell.webp",
        alt: "",
        width: 568,
        height: 1336,
      },
    },
  },

  // ───────────────────────────────────────────────────────────
  // CINEMATIC OPENING / HERO
  // ───────────────────────────────────────────────────────────

  hero: {
    preface: "|| श्री गणेशाय नमः ||",
    connectorWord: "weds",
  },

  // ───────────────────────────────────────────────────────────
  // INVITATION BACKGROUND & SCROLL CONTENT SETTINGS
  // ───────────────────────────────────────────────────────────

  invitationContent: {
    backgroundAspectRatio: "568 / 2048",

    contentWidth: "74%",

    contentTop: "34%",

    sectionSpacing: "4rem",

  },

  // ───────────────────────────────────────────────────────────
  // WEDDING EVENTS
  // ───────────────────────────────────────────────────────────

  events: {
    items: [
      {
        id: "tilak-mehndi",
        name: "Mehndi",
        start: eventDateTime("13:00", -1),
      },

      {
        id: "haldi",
        name: "Haldi",
        start: eventDateTime("10:00"),
      },

      {
        id: "sangeet",
        name: "Sangeet",
        start: eventDateTime("19:30", -1),
      },

      {
        id: "baraat-pheras",
        name: "Wedding",
        start: weddingDate,
      },

      {
        id: "reception",
        name: "Reception",
        start: eventDateTime("21:30"),
      },
    ],
  },

  // ───────────────────────────────────────────────────────────
  // VENUE SECTION
  // ───────────────────────────────────────────────────────────

  venueSection: {
    venue,

    mapLabel: "View Map",
  },

  // ───────────────────────────────────────────────────────────
  // COUNTDOWN
  // ───────────────────────────────────────────────────────────

  countdown: {
    title: "Countdown to our big day",

    units: {
      days: "Days",
      hours: "Hours",
      minutes: "Minutes",
      seconds: "Seconds",
    },

    doneLabel: "Shubh Vivah Day",
  },

};
