import { Brief } from "@/components/brief";
import { Footer } from "@/components/footer";
import { JsonLd } from "@/components/json-ld";
import { ScreeningRoom } from "@/components/showcase/screening-room";
import { filmsPage, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/commercial");

export default function CommercialPage() {
  return (
    <>
      <JsonLd data={filmsPage()} />
      <main>
        <ScreeningRoom title="Commercial">
          Films for brands, venues, products and shows. Pick one and turn the sound on.
        </ScreeningRoom>
        <Brief />
      </main>
      <Footer />
    </>
  );
}
