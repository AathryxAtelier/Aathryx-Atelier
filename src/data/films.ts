export interface Film {
  slug: string;
  title: string;
  kind: string;
  shape: "wide" | "tall";
  /** The colour this film throws on the room around it. */
  light: string;
}

/** Campaign films, in the order they run through the wave on the home page. */
export const films: Film[] = [
  { slug: "walker-world", title: "Walker World", kind: "Festival film", shape: "wide", light: "#5b7cff" },
  { slug: "night-ride", title: "Night Ride", kind: "Motorcycle film", shape: "tall", light: "#c9dcff" },
  { slug: "lipstick", title: "Lipstick", kind: "Product teaser for Cook My Content", shape: "wide", light: "#ff4a4a" },
  { slug: "enigma-floor", title: "Enigma: The Floor", kind: "Nightlife", shape: "tall", light: "#ff7a2f" },
  { slug: "shradha", title: "Shradha Live", kind: "Concert film", shape: "wide", light: "#b79bff" },
  { slug: "house-of-desire", title: "House of Desire", kind: "Real estate film for Cook My Content", shape: "wide", light: "#ffb35c" },
  { slug: "enigma-kitchen", title: "Enigma: The Kitchen", kind: "Food and hospitality", shape: "tall", light: "#ffd166" },
  { slug: "mirrors", title: "Mirrors", kind: "Salon and beauty", shape: "tall", light: "#7fe3d4" },
  { slug: "commander", title: "Commander", kind: "Comedy event", shape: "wide", light: "#ff8f7a" },
  { slug: "spectraseek", title: "SpectraSeek", kind: "Product launch", shape: "wide", light: "#a56bff" },
];

export const filmSrc = (film: Film) => `/films/${film.slug}.mp4`;
export const filmLoop = (film: Film) => `/films/${film.slug}-loop.mp4`;
export const filmPoster = (film: Film) => `/films/${film.slug}.jpg`;
export const filmSize = (film: Film) =>
  film.shape === "wide" ? { width: 1280, height: 720 } : { width: 720, height: 1280 };
