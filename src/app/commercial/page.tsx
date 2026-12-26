import { Brief } from "@/components/brief";
import { FilmGrid } from "@/components/film-grid";
import { Footer } from "@/components/footer";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { filmsPage, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/commercial");

export default function CommercialPage() {
  return (
    <>
      <JsonLd data={filmsPage()} />
      <main>
        <PageHeader title="Commercial">
          Films for brands, venues, products and shows. Pick one and turn the sound on.
        </PageHeader>
        <FilmGrid />
        <Brief />
      </main>
      <Footer />
    </>
  );
}
