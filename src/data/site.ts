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
  title: "Ad agency",
  description:
    "Aathryx Atelier is an ad agency. Commercials, live events, photography and campaigns people actually look at.",
  phone: "+91 79785 49278",
  email: "aathryxatelier@gmail.com",
  instagram: "https://www.instagram.com/aathryxatelier/",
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

export const categories = [
  { label: "Commercial", href: "/commercial" },
  { label: "Concert", href: "/concert" },
  { label: "Model", href: "/model" },
  { label: "Moments", href: "/moments" },
] as const;

