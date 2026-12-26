import type { Metadata } from "next";
import { Brief } from "@/components/brief";
import { FilmGrid } from "@/components/film-grid";
import { Footer } from "@/components/footer";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = {
  title: "Commercial",
  description: "Campaign films by Aathryx Atelier: launches, venues, products and live events.",
  alternates: { canonical: "/commercial" },
};

export default function CommercialPage() {
  return (
    <>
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
