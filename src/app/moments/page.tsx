import { Brief } from "@/components/brief";
import { Footer } from "@/components/footer";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { PhotoGrid } from "@/components/photo-grid";
import { momentPhotos } from "@/data/photos";
import { photosPage, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/moments");

export default function MomentsPage() {
  return (
    <>
      <JsonLd data={photosPage("/moments", momentPhotos)} />
      <main>
        <PageHeader title="Moments">
          Not every moment is meant to be planned. Some are simply noticed.
        </PageHeader>
        <PhotoGrid photos={momentPhotos} label="Moments" eager />
        <Brief />
      </main>
      <Footer />
    </>
  );
}
