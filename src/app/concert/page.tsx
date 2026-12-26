import { Brief } from "@/components/brief";
import { Footer } from "@/components/footer";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { PhotoGrid } from "@/components/photo-grid";
import { concertPhotos } from "@/data/photos";
import { photosPage, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/concert");

export default function ConcertPage() {
  return (
    <>
      <JsonLd data={photosPage("/concert", concertPhotos)} />
      <main>
        <PageHeader title="Concert">
          Live, loud, unfiltered. The crowd, the lights, the one second nobody
          can ask for again.
        </PageHeader>
        <PhotoGrid photos={concertPhotos} label="Concert photographs" eager />
        <Brief />
      </main>
      <Footer />
    </>
  );
}
