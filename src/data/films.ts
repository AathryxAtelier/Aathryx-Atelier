export interface Film {
  slug: string;
  title: string;
  kind: string;
  /** What happens in it, in one sentence. Search engines read this too. */
  description: string;
  /** Length of the full film, in seconds. */
  seconds: number;
  shape: "wide" | "tall";
  /** The colour this film throws on the room around it. */
  light: string;
}

/**
 * The day the films first went live on this site, such as "2027-01-15T10:00:00+05:30".
 * Google needs it before it shows a film as a video result. Fill it in at launch.
 */
export const filmsPublished: string | undefined = undefined;

/** Campaign films, in the order they run through the wave on the home page. */
export const films: Film[] = [
  {
    slug: "walker-world",
    title: "Walker World",
    kind: "Festival film",
    description: "Walker World festival in Bhubaneswar: the stage going up by day, then lights, fire and the crowd at night.",
    seconds: 74,
    shape: "wide",
    light: "#5b7cff",
  },
  {
    slug: "night-ride",
    title: "Night Ride",
    kind: "Motorcycle film",
    description: "A rider and a sports bike on empty city roads after dark, lit mostly by their own headlights.",
    seconds: 48,
    shape: "tall",
    light: "#c9dcff",
  },
  {
    slug: "lipstick",
    title: "Lipstick",
    kind: "Product teaser for Cook My Content",
    description: "A row of lipsticks, one red shade, and the woman wearing it in the back of a car.",
    seconds: 20,
    shape: "wide",
    light: "#ff4a4a",
  },
  {
    slug: "enigma-floor",
    title: "Enigma: The Floor",
    kind: "Nightlife",
    description: "A night at Enigma: flaming cocktails at the bar and a dance floor under violet light.",
    seconds: 17,
    shape: "tall",
    light: "#ff7a2f",
  },
  {
    slug: "shradha",
    title: "Shradha Live",
    kind: "Concert film",
    description: "Shradha live, from the empty ground and the rigging to a full crowd with its phones up.",
    seconds: 68,
    shape: "wide",
    light: "#b79bff",
  },
  {
    slug: "house-of-desire",
    title: "House of Desire",
    kind: "Real estate film for Cook My Content",
    description: "An evening inside a hillside villa, from the bedroom to the pool, with the city lights below.",
    seconds: 45,
    shape: "wide",
    light: "#ffb35c",
  },
  {
    slug: "enigma-kitchen",
    title: "Enigma: The Kitchen",
    kind: "Food and hospitality",
    description: "Inside the kitchen at Enigma: open flame, a hot pan and the chefs plating up.",
    seconds: 26,
    shape: "tall",
    light: "#ffd166",
  },
  {
    slug: "mirrors",
    title: "Mirrors",
    kind: "Salon and beauty",
    description: "A visit to the salon chair, from the wash and the colour to the finished hair.",
    seconds: 58,
    shape: "tall",
    light: "#7fe3d4",
  },
  {
    slug: "commander",
    title: "Commander",
    kind: "Comedy event",
    description: "A stand-up comic in a red turban arrives at an office and takes over the room.",
    seconds: 40,
    shape: "wide",
    light: "#ff8f7a",
  },
  {
    slug: "spectraseek",
    title: "SpectraSeek",
    kind: "Product launch",
    description: "The launch film for SpectraSeek, a hiring platform that matches skills to jobs.",
    seconds: 34,
    shape: "wide",
    light: "#a56bff",
  },
];

export const filmSrc = (film: Film) => `/films/${film.slug}.mp4`;
export const filmLoop = (film: Film) => `/films/${film.slug}-loop.mp4`;
export const filmPoster = (film: Film) => `/films/${film.slug}.jpg`;
export const filmSize = (film: Film) =>
  film.shape === "wide" ? { width: 1280, height: 720 } : { width: 720, height: 1280 };
