import { Brief } from "@/components/brief";
import { Footer } from "@/components/footer";
import { JsonLd } from "@/components/json-ld";
import { Casting } from "@/components/showcase/casting";
import { modelCollections } from "@/data/photos";
import { photosPage, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/model");

export default function ModelPage() {
  return (
    <>
      <JsonLd data={photosPage("/model", modelCollections.flatMap(({ photos }) => photos))} />
      <main>
        <Casting title="Model" cast={modelCollections}>
          Portraits, editorial and talent. Four people, four kinds of light.
        </Casting>
        <Brief />
      </main>
      <Footer />
    </>
  );
}
