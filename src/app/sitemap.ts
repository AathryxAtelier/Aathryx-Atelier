import type { MetadataRoute } from "next";
import { filmPoster, films, filmSrc, filmsPublished } from "@/data/films";
import { concertCollections, modelCollections, momentPhotos, type Photo, portraits, wallPhotos } from "@/data/photos";
import { absolute } from "@/lib/seo";

const pictures = (photos: Photo[]) => photos.map(({ src }) => absolute(src.src));

/** Every page, with the photographs and films on it. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absolute("/"), images: [absolute(portraits.founder.src), absolute(portraits.nippon.src), ...pictures(wallPhotos)] },
    {
      url: absolute("/commercial"),
      videos: films.map((film) => ({
        title: film.title,
        description: film.description,
        thumbnail_loc: absolute(filmPoster(film)),
        content_loc: absolute(filmSrc(film)),
        duration: film.seconds,
        publication_date: filmsPublished,
      })),
    },
    { url: absolute("/concert"), images: pictures(concertCollections.flatMap(({ photos }) => photos)) },
    { url: absolute("/model"), images: pictures(modelCollections.flatMap(({ photos }) => photos)) },
    { url: absolute("/moments"), images: pictures(momentPhotos) },
  ];
}
