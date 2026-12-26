import type { Metadata } from "next";
import { faq } from "@/data/faq";
import { type Film, filmPoster, films, filmSize, filmSrc, filmsPublished } from "@/data/films";
import type { Photo } from "@/data/photos";
import { categories, site, siteUrl } from "@/data/site";

type Href = (typeof categories)[number]["href"];

const page = (href: Href) => categories.find((category) => category.href === href)!;

export const absolute = (path: string) => `${siteUrl}${path}`;

export function pageMetadata(href: Href): Metadata {
  const { title, description } = page(href);
  return { title, description, alternates: { canonical: href } };
}

/* Structured data. Every page repeats the agency under one id, so search
   engines join the pages up instead of finding five different companies. */

const ids = {
  agency: absolute("/#agency"),
  website: absolute("/#website"),
  photographer: absolute("/#photographer"),
};

const agency = {
  "@type": "Organization",
  "@id": ids.agency,
  name: site.name,
  description: site.about.join(" "),
  slogan: "People skip ads. We make the other kind.",
  url: absolute("/"),
  logo: absolute("/apple-icon.png"),
  image: absolute("/opengraph-image.jpg"),
  email: site.email,
  telephone: site.phone,
  founder: { "@type": "Person", name: site.founder, jobTitle: "Founder" },
  knowsAbout: site.services,
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    telephone: site.phone,
    email: site.email,
  },
  sameAs: [site.instagram],
};

const website = {
  "@type": "WebSite",
  "@id": ids.website,
  url: absolute("/"),
  name: site.name,
  inLanguage: "en",
  publisher: { "@id": ids.agency },
};

const photographer = {
  "@type": "Person",
  "@id": ids.photographer,
  name: site.photographer.name,
  jobTitle: "Photographer and filmmaker",
  sameAs: site.photographer.links.map(({ href }) => href),
};

const graph = (...nodes: object[]) => ({
  "@context": "https://schema.org",
  "@graph": [agency, website, photographer, ...nodes],
});

export function homePage() {
  return graph({
    "@type": "FAQPage",
    "@id": absolute("/#faq"),
    url: absolute("/"),
    isPartOf: { "@id": ids.website },
    about: { "@id": ids.agency },
    mainEntity: faq.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  });
}

function workPage(href: Href, type: string, content: object) {
  const { label, title, description } = page(href);
  const url = absolute(href);
  return graph(
    {
      "@type": type,
      "@id": url,
      url,
      name: title,
      description,
      inLanguage: "en",
      isPartOf: { "@id": ids.website },
      publisher: { "@id": ids.agency },
      ...content,
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: site.name, item: absolute("/") },
        { "@type": "ListItem", position: 2, name: label, item: url },
      ],
    },
  );
}

const video = (film: Film) => ({
  "@type": "VideoObject",
  name: film.title,
  description: film.description,
  genre: film.kind,
  thumbnailUrl: absolute(filmPoster(film)),
  contentUrl: absolute(filmSrc(film)),
  duration: `PT${film.seconds}S`,
  uploadDate: filmsPublished,
  ...filmSize(film),
  creator: { "@id": ids.agency },
});

export const filmsPage = () =>
  workPage("/commercial", "CollectionPage", {
    mainEntity: {
      "@type": "ItemList",
      itemListElement: films.map((film, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: video(film),
      })),
    },
  });

export const photosPage = (href: Href, photos: Photo[]) =>
  workPage(href, "ImageGallery", {
    image: photos.map(({ src, alt }) => ({
      "@type": "ImageObject",
      contentUrl: absolute(src.src),
      description: alt,
      width: src.width,
      height: src.height,
      creator: { "@id": ids.photographer },
      creditText: `${site.photographer.name} / ${site.name}`,
    })),
  });
