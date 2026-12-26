# Aathryx Atelier

The website of Aathryx Atelier, an ad agency. Built with Next.js, React, Tailwind CSS, OGL (WebGL), GSAP and Lenis.

## Run it

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
```

Before you publish a change:

```bash
npm run lint
npm run build
npm start        # serves the real build
```

## Publish it

1. Import the repository on a host that runs Next.js, or run `npm run build` and `npm start` on your own server.
2. Set `NEXT_PUBLIC_SITE_URL` to the domain, for example `https://example.com`. It is read during the build, so build again after changing it.
3. Set `filmsPublished` in `src/data/films.ts` to the launch date. Google needs it to list the films as videos.
4. Open `/sitemap.xml` on the live site, check that it shows the right domain, and submit it in Google Search Console and Bing Webmaster Tools.

Every page is static. There is no database, no login and no tracking.

## Change things

| What | Where |
| --- | --- |
| Phone, email, social links, description | `src/data/site.ts` |
| Page titles and descriptions in search results | `src/data/site.ts` |
| About text | `src/data/site.ts` |
| Portraits of the founders | `src/assets/photos/featured/` |
| Questions and answers on the home page | `src/data/faq.ts` |
| Films: titles, client credits, descriptions, order | `src/data/films.ts` |
| Photos and their descriptions | `src/data/photos.ts` |
| Colours, fonts, shared motion | `src/app/globals.css` |
| Link preview picture | `src/app/opengraph-image.jpg` |
| Security and caching headers | `next.config.ts` |

Each film needs three files in `public/films`: `<slug>.mp4` (full, with sound), `<slug>-loop.mp4` (a silent five-second preview) and `<slug>.jpg` (the poster). Give a replaced film a new slug, because browsers keep films for a day.

Anything loaded from another domain, such as analytics or a video host, has to be allowed in the Content-Security-Policy in `next.config.ts`.

The sitemap, the structured data and `/llms.txt` are built from these same files, so they stay in step with the pages.

`brand/` holds the original logo artwork. The site draws its logo from `src/data/brand.ts`.
