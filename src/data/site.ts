/**
 * The public address, for search engines and link previews. Set
 * NEXT_PUBLIC_SITE_URL to the domain; Vercel fills in its own until then.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  "http://localhost:3000"
).replace(/\/$/, "");

export const site = {
  name: "Aathryx Atelier",
  title: "Ad agency for commercials, events and campaigns",
  description:
    "Aathryx Atelier is an ad agency. Commercials, live events, photography and campaigns people actually look at.",
  /** The About section. The first sentence is set large. */
  about: [
    "Aathryx Atelier is a creative advertising agency specialising in cinematic ad filmmaking.",
    "We turn brand stories into visually compelling, emotionally engaging experiences. From concept development to production, we bring ideas to life through powerful storytelling. We blend cinematic visuals, creative direction, and strategic thinking to make brands stand out.",
  ],
  services: ["Commercials", "Launch films", "Event coverage", "Photo campaigns", "Reels for social"],
  phone: "+91 79785 49278",
  email: "aathryxatelier@gmail.com",
  instagram: "https://www.instagram.com/aathryxatelier/",
  founder: "Kasis Sahoo",
  photographer: {
    name: "Nippon Nitya",
    links: [
      { label: "Instagram", href: "https://instagram.com/nipponnitya" },
      { label: "Behance", href: "https://www.behance.net/nipponnitya" },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/nippon-nitya-298549316",
      },
    ],
  },
} as const;

/** Opens a WhatsApp chat with the agency, with an optional first message. */
export function whatsappLink(message?: string) {
  const number = site.phone.replace(/\D/g, "");
  return `https://wa.me/${number}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
}

/** The work pages. `title` and `description` are what search results show. */
export const categories = [
  {
    label: "Commercial",
    href: "/commercial",
    title: "Commercials and campaign films",
    description:
      "Watch nine campaign films by Aathryx Atelier: products, real estate, nightlife, food, beauty, concerts and festivals.",
  },
  {
    label: "Concert",
    href: "/concert",
    title: "Concert and live event photography",
    description:
      "Concert photography by Aathryx Atelier, shot from the pit: Amaal Mallik, Kailash Kher, Javed Ali, Chaar Diwaari, Mohammed Irfan and Shradha Mishra.",
  },
  {
    label: "Model",
    href: "/model",
    title: "Portrait, editorial and talent photography",
    description:
      "Portraits, editorial and talent campaigns by Aathryx Atelier, with Urfi Javed, Arpita, Nikita Yadav and Laqshay Kapoor.",
  },
  {
    label: "Moments",
    href: "/moments",
    title: "Candid photography between the takes",
    description:
      "Candid photographs by Aathryx Atelier: soundchecks, crowds, couples and quiet moments nobody planned.",
  },
] as const;

