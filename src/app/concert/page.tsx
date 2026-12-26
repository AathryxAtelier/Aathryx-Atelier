import { Brief } from "@/components/brief";
import { Footer } from "@/components/footer";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { PhotoCollections } from "@/components/photo-collections";
import { concertCollections } from "@/data/photos";
import { photosPage, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/concert");

export default function ConcertPage() {
  return (
    <>
      <JsonLd data={photosPage("/concert", concertCollections.flatMap(({ photos }) => photos))} />
      <main>
        <PageHeader title="Concert">
          Live, loud, unfiltered. The crowd, the lights, the one second nobody
          can ask for again.
        </PageHeader>
        <PhotoCollections collections={concertCollections} />
        <Brief />
      </main>
      <Footer />
    </>
  );
}
