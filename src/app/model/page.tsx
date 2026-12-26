import { Brief } from "@/components/brief";
import { Footer } from "@/components/footer";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { PhotoCollections } from "@/components/photo-collections";
import { modelCollections } from "@/data/photos";
import { photosPage, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/model");

export default function ModelPage() {
  return (
    <>
      <JsonLd data={photosPage("/model", modelCollections.flatMap(({ photos }) => photos))} />
      <main>
        <PageHeader title="Model">
          Portraits, editorial and talent. Four people, four kinds of light.
        </PageHeader>
        <PhotoCollections collections={modelCollections} />
        <Brief />
      </main>
      <Footer />
    </>
  );
}
