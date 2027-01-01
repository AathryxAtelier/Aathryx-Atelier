import { Brief } from "@/components/brief";
import { Footer } from "@/components/footer";
import { JsonLd } from "@/components/json-ld";
import { LineUp } from "@/components/showcase/line-up";
import { concertCollections } from "@/data/photos";
import { photosPage, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/concert");

export default function ConcertPage() {
  return (
    <>
      <JsonLd data={photosPage("/concert", concertCollections.flatMap(({ photos }) => photos))} />
      <main>
        <LineUp title="Concert" acts={concertCollections}>
          Live, loud, unfiltered. The crowd, the lights, the one second nobody
          can ask for again.
        </LineUp>
        <Brief />
      </main>
      <Footer />
    </>
  );
}
